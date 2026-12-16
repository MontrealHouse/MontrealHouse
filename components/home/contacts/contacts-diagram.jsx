import { cn } from '@/lib/cn';

import styles from './contacts.module.css';

function ContactsDiagram({ labels }) {
  return (
    <svg
      aria-label={labels.diagramLabel}
      className={cn('block size-full', styles.diagram)}
      role="img"
      viewBox="120 150 340 260"
      width="340"
      height="260"
    >
      <g fill="none" className="stroke-brown/25">
        <path d="M90 0L222 520M400 0L532 520M30 0L162 520M494 0L600 417" />
        <path d="M0 120L600 -32M0 250L600 98M0 390L600 238M0 520L600 368M0 650L600 498M0 760L600 608" />
        <path
          d="M184 0L316 520M306 0L438 520"
          className="stroke-brown/40"
          strokeWidth="1.4"
        />
      </g>
      <circle
        cx="260"
        cy="300"
        r="150"
        fill="none"
        strokeDasharray="2 5"
        className="stroke-brown/25"
      />
      <g className="fill-mauve uppercase">
        <text transform="translate(212 170) rotate(75.75)">
          {labels.antonovychaStreet}
        </text>
        <text transform="translate(338 170) rotate(75.75)">
          {labels.velykaVasylkivskaStreet}
        </text>
      </g>
      <g transform="translate(260 300) rotate(-14)">
        <rect x="-13" y="-13" width="26" height="26" className="fill-primary" />
        <path
          d="M-7 7V-6.5H-1.8V5H1.8V-6.5H7V7"
          fill="none"
          strokeWidth="1.6"
          className="stroke-on-primary"
        />
      </g>
      <text x="282" y="318" className="fill-brown font-medium">
        {labels.buildingName}
      </text>
    </svg>
  );
}

export { ContactsDiagram };
