import { useId } from 'react';
import { asset, coverAlt } from '../lib/shop.js';

// Разбиваем название на строки не длиннее limit символов
function wrap(text, limit) {
  const lines = [];
  let cur = '';
  text.split(' ').forEach((w) => {
    if (cur && (cur + ' ' + w).length > limit) {
      lines.push(cur);
      cur = w;
    } else cur = cur ? cur + ' ' + w : w;
  });
  if (cur) lines.push(cur);
  return lines;
}

// Узоры нижней части обложки. Всё рисуется в координатах 200×300, цвет — currentColor.
const ORN = {
  frame: (
    <>
      <rect
        x="34"
        y="196"
        width="132"
        height="76"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="42"
        y="204"
        width="116"
        height="60"
        fill="none"
        stroke="currentColor"
        strokeWidth=".8"
      />
    </>
  ),
  moon: (
    <>
      <circle cx="100" cy="236" r="34" fill="currentColor" opacity=".9" />
      <circle cx="114" cy="228" r="30" fill="var(--cover-b)" />
    </>
  ),
  lines: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={i}
          x1="30"
          x2="170"
          y1={200 + i * 13}
          y2={200 + i * 13}
          stroke="currentColor"
          strokeWidth={i % 2 ? 0.8 : 1.6}
        />
      ))}
    </>
  ),
  blossom: (
    <>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="100"
          cy="222"
          rx="9"
          ry="20"
          fill="currentColor"
          opacity=".85"
          transform={`rotate(${a} 100 240)`}
        />
      ))}
      <circle cx="100" cy="240" r="6" fill="var(--cover-b)" />
    </>
  ),
  diamond: (
    <>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M100 ${194 + i * 8} l${40 - i * 10} ${40 - i * 8} l-${40 - i * 10} ${40 - i * 8} l-${40 - i * 10} -${40 - i * 8} z`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      ))}
    </>
  ),
  waves: (
    <>
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M20 ${206 + i * 16} q20 -14 40 0 t40 0 t40 0 t40 0`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity={1 - i * 0.18}
        />
      ))}
    </>
  ),
  rings: (
    <>
      {[14, 28, 42].map((r) => (
        <circle
          key={r}
          cx="100"
          cy="238"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}
      <circle cx="100" cy="238" r="4" fill="currentColor" />
    </>
  ),
  sun: (
    <>
      <circle cx="100" cy="240" r="22" fill="currentColor" />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="100"
          y1="204"
          x2="100"
          y2="196"
          stroke="currentColor"
          strokeWidth="2"
          transform={`rotate(${i * 30} 100 240)`}
        />
      ))}
    </>
  ),
  circuit: (
    <>
      <path
        d="M30 210 h50 v24 h40 v-24 h50 M30 250 h30 v-16 M170 250 h-40 v-16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="80" cy="210" r="4" fill="currentColor" />
      <circle cx="120" cy="234" r="4" fill="currentColor" />
      <circle cx="170" cy="210" r="4" fill="currentColor" />
    </>
  ),
  moor: (
    <>
      <path d="M10 270 L60 215 L95 250 L135 205 L190 270 Z" fill="currentColor" opacity=".55" />
      <circle cx="150" cy="188" r="10" fill="currentColor" />
    </>
  ),
  rails: (
    <>
      {[0, 1].map((i) => (
        <line
          key={i}
          x1="20"
          x2="180"
          y1={218 + i * 24}
          y2={218 + i * 24}
          stroke="currentColor"
          strokeWidth="2"
        />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <line
          key={i}
          x1={30 + i * 17}
          x2={30 + i * 17}
          y1="210"
          y2="250"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity=".7"
        />
      ))}
    </>
  ),
  magnifier: (
    <>
      <circle cx="92" cy="228" r="26" fill="none" stroke="currentColor" strokeWidth="4" />
      <line
        x1="112"
        y1="248"
        x2="140"
        y2="276"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </>
  ),
  stars: (
    <>
      {[
        [40, 210, 2],
        [70, 240, 1.4],
        [100, 205, 2.4],
        [130, 250, 1.6],
        [160, 218, 2],
        [52, 268, 1.2],
        [118, 275, 1.8],
        [150, 262, 1.2],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="currentColor" />
      ))}
      <ellipse
        cx="100"
        cy="240"
        rx="56"
        ry="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        transform="rotate(-18 100 240)"
      />
    </>
  ),
  steps: (
    <>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={36 + i * 30}
          y={262 - (i + 1) * 15}
          width="26"
          height={(i + 1) * 15}
          fill="currentColor"
          opacity={0.45 + i * 0.18}
        />
      ))}
    </>
  ),
  split: (
    <>
      <circle cx="100" cy="238" r="34" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M100 204 a34 34 0 0 1 0 68 z" fill="currentColor" />
    </>
  ),
  planet: (
    <>
      <circle cx="100" cy="240" r="28" fill="currentColor" />
      <path d="M64 262 q36 -22 72 -44" fill="none" stroke="var(--cover-b)" strokeWidth="3" />
      <circle cx="40" cy="206" r="2" fill="currentColor" />
      <circle cx="162" cy="268" r="2" fill="currentColor" />
    </>
  ),
  cards: (
    <>
      {[-14, 0, 14].map((a, i) => (
        <rect
          key={i}
          x="82"
          y="204"
          width="36"
          height="52"
          rx="4"
          fill={i === 1 ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.5"
          transform={`rotate(${a} 100 262)`}
        />
      ))}
    </>
  ),
  honey: (
    <>
      {[
        [100, 220],
        [72, 236],
        [128, 236],
        [100, 252],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y - 16} l14 8 v16 l-14 8 l-14 -8 v-16 z`}
          fill={i === 0 ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.6"
        />
      ))}
    </>
  ),
  river: (
    <>
      <path
        d="M20 276 C60 240 80 262 110 232 S160 214 182 196"
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        opacity=".7"
      />
      <path
        d="M20 292 C60 256 80 278 110 248 S160 230 182 212"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
};

// Обложка книги: фото из public/images/books (с сайта chitai-gorod.ru) или, если файла нет, SVG-рисунок.
export default function BookCover({ book, className = '' }) {
  // useId вызываем до любого return, чтобы порядок хуков не зависел от наличия картинки
  const uid = useId().replace(/:/g, '');
  // Если у книги есть файл обложки — показываем картинку с alt, иначе рисуем обложку из SVG.
  if (book.image) {
    return (
      <img
        className={`book-cover ${className}`}
        src={asset(book.image)}
        alt={coverAlt(book)}
        width={200}
        height={300}
        loading="lazy"
        decoding="async"
      />
    );
  }

  const { a, b, ink, orn } = book.cover;
  const longest = Math.max(...book.name.split(' ').map((w) => w.length));
  const limit = Math.max(longest, book.name.length > 22 ? 11 : 13);
  const lines = wrap(book.name, limit);
  const maxLen = Math.max(...lines.map((l) => l.length));
  const fs = Math.max(13, Math.min(27, 158 / (maxLen * 0.58)));
  const lh = fs * 1.18;
  const startY = 96 - ((lines.length - 1) * lh) / 2;

  return (
    <svg
      className={`book-cover ${className}`}
      viewBox="0 0 200 300"
      role="img"
      aria-label={coverAlt(book)}
      style={{ '--cover-b': b, color: ink }}
    >
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <linearGradient id={`s${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset=".6" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="200" height="300" rx="3" fill={`url(#g${uid})`} />
      <text
        x="100"
        y="34"
        textAnchor="middle"
        fill="currentColor"
        opacity=".85"
        style={{ font: '600 8.5px Georgia, serif', letterSpacing: '1.6px' }}
      >
        {book.author.toUpperCase()}
      </text>
      <line x1="76" x2="124" y1="46" y2="46" stroke="currentColor" strokeWidth=".8" opacity=".6" />
      <text
        textAnchor="middle"
        fill="currentColor"
        style={{ font: `700 ${fs}px Georgia, 'Times New Roman', serif` }}
      >
        {lines.map((l, i) => (
          <tspan key={i} x="100" y={startY + i * lh}>
            {l}
          </tspan>
        ))}
      </text>
      <g color={ink}>{ORN[orn]}</g>
      <rect width="14" height="300" rx="3" fill={`url(#s${uid})`} />
      <rect
        x="0.5"
        y="0.5"
        width="199"
        height="299"
        rx="3"
        fill="none"
        stroke="#000"
        strokeOpacity=".25"
      />
    </svg>
  );
}
