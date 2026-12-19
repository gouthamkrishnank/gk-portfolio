import { PORTFOLIO_PROFILE, PROJECTS, TIMELINE_ITEMS } from '../data/portfolio';

function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a real, standards-compliant single-page PDF resume directly in the
 * browser using built-in Helvetica fonts so the "Download CV" button works
 * immediately without needing external servers or static binary files.
 */
export function downloadPortfolioCv(): void {
  const cmds: string[] = [];
  let y = 760;

  const pushText = (
    text: string,
    x: number,
    size: number,
    font: 'F1' | 'F2' = 'F1',
    color: [number, number, number] = [0.14, 0.14, 0.18],
  ) => {
    const safe = escapePdfText(text);
    cmds.push(
      `BT /${font} ${size} Tf ${color[0].toFixed(2)} ${color[1].toFixed(2)} ${color[2].toFixed(2)} rg 1 0 0 1 ${x} ${y} Tm (${safe}) Tj ET`,
    );
  };

  const pushRule = (yPos: number, rgb: [number, number, number] = [0.39, 0.4, 0.95]) => {
    cmds.push(
      `${rgb[0].toFixed(2)} ${rgb[1].toFixed(2)} ${rgb[2].toFixed(2)} RG 0.8 w 54 ${yPos} m 558 ${yPos} l S`,
    );
  };

  const pushSectionTitle = (title: string) => {
    y -= 16;
    pushText(title, 54, 11, 'F2', [0.24, 0.25, 0.65]);
    y -= 5;
    pushRule(y, [0.8, 0.82, 0.9]);
    y -= 14;
  };

  // Header
  pushText(PORTFOLIO_PROFILE.fullName, 54, 22, 'F2', [0.06, 0.06, 0.09]);
  y -= 17;
  pushText(
    `${PORTFOLIO_PROFILE.degree}  |  ${PORTFOLIO_PROFILE.institution}`,
    54,
    10.5,
    'F1',
    [0.3, 0.32, 0.38],
  );
  y -= 14;
  pushText(
    `${PORTFOLIO_PROFILE.email}  |  ${PORTFOLIO_PROFILE.location}`,
    54,
    9.5,
    'F1',
    [0.38, 0.4, 0.46],
  );
  y -= 8;
  pushRule(y, [0.31, 0.36, 0.9]);
  y -= 10;

  // Profile
  pushSectionTitle('PROFILE');
  for (const line of wrapText(PORTFOLIO_PROFILE.cvSummary.objective, 92)) {
    pushText(line, 54, 9.5);
    y -= 13;
  }

  // Education
  pushSectionTitle('EDUCATION');
  pushText(PORTFOLIO_PROFILE.cvSummary.educationLine, 54, 10, 'F2');
  y -= 13;
  pushText(
    `${PORTFOLIO_PROFILE.cvSummary.educationPeriod}  |  ${PORTFOLIO_PROFILE.location}`,
    54,
    9,
    'F1',
    [0.38, 0.4, 0.46],
  );
  y -= 13;

  // Technical Skills
  pushSectionTitle('TECHNICAL & PERSONAL SKILLS');
  for (const item of PORTFOLIO_PROFILE.cvSummary.skillsSummary) {
    for (const line of wrapText(`- ${item}`, 94)) {
      pushText(line, 54, 9.3);
      y -= 12.5;
    }
  }

  // Projects
  pushSectionTitle('PROJECTS');
  for (const project of PROJECTS) {
    pushText(`${project.title} (${project.year})`, 54, 9.8, 'F2');
    y -= 12;
    pushText(`Tech: ${project.technologies.join(', ')}`, 62, 8.6, 'F1', [0.32, 0.35, 0.5]);
    y -= 11.5;
    for (const line of wrapText(project.summary, 90)) {
      pushText(line, 62, 8.9);
      y -= 11.5;
    }
    y -= 4;
  }

  // Experience & Certifications
  pushSectionTitle('EXPERIENCE, INTERNSHIP & MILESTONES');
  for (const entry of TIMELINE_ITEMS.slice(1)) {
    pushText(`${entry.title}  --  ${entry.organization}`, 54, 9.5, 'F2');
    y -= 11.5;
    pushText(`${entry.type}  |  ${entry.period}`, 62, 8.5, 'F1', [0.38, 0.4, 0.46]);
    y -= 11.5;
    for (const line of wrapText(entry.description, 90)) {
      pushText(line, 62, 8.8);
      y -= 11.2;
    }
    y -= 4;
  }

  const streamContent = cmds.join('\n');
  const objects: string[] = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj\n',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n',
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n',
    `6 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Goutham_Krishnan_K_CV.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
