// src/services/parchmentGeneratorService.ts
// Gerador de Pergaminhos Sagrados em Arte Digital Antiga (100% Offline via HTML5 Canvas)

export type ParchmentThemeId = 'pergaminho_classico' | 'rolo_dourado' | 'noite_santuario';

export interface ParchmentTheme {
  id: ParchmentThemeId;
  name: string;
  icon: string;
  bgTop: string;
  bgBottom: string;
  borderOuter: string;
  borderInner: string;
  titleColor: string;
  subtitleColor: string;
  textColor: string;
  accentColor: string;
  sealBg: string;
  sealText: string;
  isDark: boolean;
}

export const PARCHMENT_THEMES: ParchmentTheme[] = [
  {
    id: 'pergaminho_classico',
    name: 'Pergaminho Antigo',
    icon: '📜',
    bgTop: '#F7ECD5',
    bgBottom: '#E6D0A3',
    borderOuter: '#8B6524',
    borderInner: '#B8893A',
    titleColor: '#3B230E',
    subtitleColor: '#6E4B23',
    textColor: '#2A1809',
    accentColor: '#9C6F21',
    sealBg: '#7A1C1C',
    sealText: '#F7E7C4',
    isDark: false
  },
  {
    id: 'rolo_dourado',
    name: 'Rolo Real Dourado',
    icon: '👑',
    bgTop: '#FFFDF7',
    bgBottom: '#F3E5C2',
    borderOuter: '#C6972C',
    borderInner: '#1E3E62',
    titleColor: '#0B192C',
    subtitleColor: '#1E3E62',
    textColor: '#1B2432',
    accentColor: '#B5831D',
    sealBg: '#1E3E62',
    sealText: '#F5D882',
    isDark: false
  },
  {
    id: 'noite_santuario',
    name: 'Noite no Santuário',
    icon: '🌙',
    bgTop: '#0B192C',
    bgBottom: '#162F4F',
    borderOuter: '#D4AF37',
    borderInner: '#8F7021',
    titleColor: '#F3D778',
    subtitleColor: '#CBD5E1',
    textColor: '#F8F5EC',
    accentColor: '#D4AF37',
    sealBg: '#D4AF37',
    sealText: '#0B192C',
    isDark: true
  }
];

export interface ParchmentOptions {
  personaName: string;
  personaTitle: string;
  avatarSymbol: string;
  rawText: string;
  scriptures?: string[];
  themeId: ParchmentThemeId;
  includeModernQuestion?: boolean;
}

/**
 * Limpa marcações Markdown e, opcionalmente, separa a pergunta reflexiva final
 * para que o pergaminho destaque o ensinamento bíblico principal.
 */
export function cleanTextForParchment(rawText: string, includeModernQuestion: boolean = false): string {
  let text = rawText.replace(/\*\*/g, '').trim();

  if (!includeModernQuestion) {
    const markerIdx = text.indexOf('💬');
    if (markerIdx > 40) {
      text = text.slice(0, markerIdx).trim();
    }
  }

  // Normaliza múltiplas quebras de linha
  text = text.replace(/\n{3,}/g, '\n\n').trim();

  // Limite seguro para manter a leitura elegante no cartão
  if (text.length > 680) {
    const cut = text.slice(0, 675);
    const lastPeriod = Math.max(cut.lastIndexOf('.'), cut.lastIndexOf('!'), cut.lastIndexOf('?'));
    text = lastPeriod > 200 ? cut.slice(0, lastPeriod + 1) : `${cut.trim()}...`;
  }

  return text;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split(/\n+/);
  const lines: string[] = [];

  paragraphs.forEach((paragraph, pIdx) => {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    }
    if (currentLine) lines.push(currentLine);

    if (pIdx < paragraphs.length - 1) {
      lines.push('');
    }
  });

  return lines;
}

function drawCornerFlourish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scaleX: number,
  scaleY: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scaleX, scaleY);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.lineTo(0, 0);
  ctx.lineTo(34, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(10, 10, 4, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.restore();
}

/**
 * Renderiza o Pergaminho Sagrado num Canvas de alta definição (1080x1350)
 * e devolve o Data URL (PNG) pronto para pré-visualização, download ou partilha.
 */
export function renderSacredParchmentDataUrl(options: ParchmentOptions): string {
  const theme = PARCHMENT_THEMES.find(t => t.id === options.themeId) || PARCHMENT_THEMES[0];

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // 1. Fundo em gradiente de pergaminho ou noite sagrada
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, theme.bgTop);
  bgGrad.addColorStop(1, theme.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Textura orgânica subtil de papel antigo
  ctx.save();
  for (let i = 0; i < 420; i++) {
    const px = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const py = (Math.sin(i * 78.233) * 23421.631) % 1;
    const x = Math.abs(px) * width;
    const y = Math.abs(py) * height;
    ctx.fillStyle = theme.isDark ? 'rgba(212, 175, 55, 0.035)' : 'rgba(120, 82, 30, 0.035)';
    ctx.fillRect(x, y, 3, 3);
  }
  ctx.restore();

  // Vinheta suave nas bordas
  const vignette = ctx.createRadialGradient(
    width / 2,
    height / 2,
    width * 0.25,
    width / 2,
    height / 2,
    width * 0.78
  );
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, theme.isDark ? 'rgba(0,0,0,0.38)' : 'rgba(110,70,20,0.16)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // 3. Moldura dupla ornamental
  ctx.strokeStyle = theme.borderOuter;
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  ctx.strokeStyle = theme.borderInner;
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 58, width - 116, height - 116);

  // Ornamentos nos 4 cantos
  drawCornerFlourish(ctx, 68, 68, 1, 1, theme.borderOuter);
  drawCornerFlourish(ctx, width - 68, 68, -1, 1, theme.borderOuter);
  drawCornerFlourish(ctx, 68, height - 68, 1, -1, theme.borderOuter);
  drawCornerFlourish(ctx, width - 68, height - 68, -1, -1, theme.borderOuter);

  // 4. Cabeçalho com Emblema da Personagem
  ctx.textAlign = 'center';

  // Círculo do Avatar
  ctx.save();
  ctx.beginPath();
  ctx.arc(width / 2, 160, 52, 0, Math.PI * 2);
  ctx.fillStyle = theme.isDark ? 'rgba(212, 175, 55, 0.14)' : 'rgba(182, 137, 52, 0.16)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.accentColor;
  ctx.stroke();
  ctx.restore();

  ctx.font = '50px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
  ctx.fillStyle = theme.titleColor;
  ctx.fillText(options.avatarSymbol || '📜', width / 2, 177);

  // Nome da Personagem
  ctx.font = 'bold 42px Georgia, "Times New Roman", serif';
  ctx.fillStyle = theme.titleColor;
  ctx.fillText(options.personaName.toUpperCase(), width / 2, 260);

  // Título da Personagem
  ctx.font = 'italic 24px Georgia, "Times New Roman", serif';
  ctx.fillStyle = theme.subtitleColor;
  const truncatedTitle =
    options.personaTitle.length > 62 ? `${options.personaTitle.slice(0, 59)}...` : options.personaTitle;
  ctx.fillText(truncatedTitle, width / 2, 298);

  // Linha divisória ornamental superior
  ctx.strokeStyle = theme.accentColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(220, 330);
  ctx.lineTo(width - 220, 330);
  ctx.stroke();

  ctx.fillStyle = theme.accentColor;
  ctx.beginPath();
  ctx.arc(width / 2, 330, 5, 0, Math.PI * 2);
  ctx.fill();

  // 5. Aspas Decorativas e Texto Principal
  const bodyText = cleanTextForParchment(options.rawText, options.includeModernQuestion);
  const maxTextWidth = width - 200;

  // Ajuste dinâmico de tamanho da fonte conforme o comprimento do texto
  let fontSize = 34;
  let lineHeight = 52;
  if (bodyText.length > 480) {
    fontSize = 27;
    lineHeight = 41;
  } else if (bodyText.length > 320) {
    fontSize = 30;
    lineHeight = 46;
  }

  ctx.font = `${fontSize}px Georgia, "Times New Roman", serif`;
  let lines = wrapTextLines(ctx, `“${bodyText}”`, maxTextWidth);

  // Garante que não ultrapassa a área central
  const maxAllowedLines = 15;
  if (lines.length > maxAllowedLines) {
    lines = lines.slice(0, maxAllowedLines);
    const last = lines[lines.length - 1];
    lines[lines.length - 1] = `${last.replace(/[.”"]+$/, '')}...”`;
  }

  const totalTextHeight = lines.length * lineHeight;
  const textAreaTop = 385;
  const textAreaBottom = 1090;
  let currentY = textAreaTop + Math.max(20, (textAreaBottom - textAreaTop - totalTextHeight) / 2);

  ctx.fillStyle = theme.textColor;
  ctx.textAlign = 'center';

  for (const line of lines) {
    if (line === '') {
      currentY += lineHeight * 0.55;
      continue;
    }
    ctx.fillText(line, width / 2, currentY);
    currentY += lineHeight;
  }

  // 6. Rodapé com Referências Bíblicas e Selo de Cera
  ctx.strokeStyle = theme.accentColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(160, 1125);
  ctx.lineTo(width - 160, 1125);
  ctx.stroke();

  if (options.scriptures && options.scriptures.length > 0) {
    const refs = options.scriptures.slice(0, 4).join('  •  ');
    ctx.font = 'bold 22px Georgia, "Times New Roman", serif';
    ctx.fillStyle = theme.accentColor;
    ctx.fillText(`📖 ${refs}`, width / 2, 1170);
  }

  // Selo de Cera / Carimbo Oficial BIBLIA ON
  ctx.save();
  ctx.fillStyle = theme.sealBg;
  const badgeW = 380;
  const badgeH = 48;
  const badgeX = (width - badgeW) / 2;
  const badgeY = 1205;
  ctx.beginPath();
  ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 24);
  ctx.fill();

  ctx.font = 'bold 19px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = theme.sealText;
  ctx.fillText('BIBLIA ON  •  biblia-on.vercel.app', width / 2, badgeY + 31);
  ctx.restore();

  return canvas.toDataURL('image/png');
}

export async function dataUrlToPngFile(dataUrl: string, fileName: string): Promise<File | null> {
  try {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return new File([blob], fileName, { type: 'image/png' });
  } catch {
    return null;
  }
}
