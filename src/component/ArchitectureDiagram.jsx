import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const ArchitectureDiagram = ({ project }) => {
  const { lang, isRTL } = useLanguage();
  const nodes = project.archNodes || [];

  return (
    <div
      className="w-full aspect-[16/10] rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark p-4 sm:p-6 flex flex-col justify-between overflow-hidden"
      role="img"
      aria-label={`${project[lang].title} system architecture diagram`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-theme-muted-light dark:text-theme-muted-dark">
        <span>SYSTEM ARCHITECTURE</span>
        <span className="text-theme-accent-light dark:text-theme-accent-dark">{project.index} / SPEC</span>
      </div>

      {/* Responsive SVG + crisp architectural flow */}
      <div className="my-auto py-2">
        <svg
          viewBox="0 0 660 190"
          className="w-full h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Subtle grid backdrop */}
          <rect
            x="1"
            y="1"
            width="658"
            height="188"
            rx="12"
            className="stroke-theme-border-light dark:stroke-theme-border-dark"
            strokeDasharray="4 4"
          />

          {nodes.map((node, i) => {
            const boxX = isRTL ? 444 - i * 212 : 20 + i * 212;
            const arrowStartX = isRTL ? boxX : boxX + 196;
            const arrowEndX = isRTL ? boxX - 16 : boxX + 212;

            return (
              <g key={node.label}>
                <rect
                  x={boxX}
                  y="38"
                  width="196"
                  height="114"
                  rx="10"
                  className="fill-theme-surface-light dark:fill-theme-surface-dark stroke-theme-border-light dark:stroke-theme-border-dark"
                  strokeWidth="1.5"
                />
                <rect
                  x={boxX + 14}
                  y="52"
                  width="24"
                  height="4"
                  rx="2"
                  className={
                    i === nodes.length - 1
                      ? 'fill-theme-shipped-light dark:fill-theme-shipped-dark'
                      : 'fill-theme-accent-light dark:fill-theme-accent-dark'
                  }
                />
                <text
                  x={boxX + 14}
                  y="78"
                  className="fill-theme-ink-light dark:fill-theme-ink-dark"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={boxX + 14}
                  y="102"
                  className="fill-theme-muted-light dark:fill-theme-muted-dark"
                  fontSize="10.5"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {node.sub}
                </text>
                <text
                  x={boxX + 14}
                  y="136"
                  className="fill-theme-muted-light dark:fill-theme-muted-dark"
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {`0${i + 1}`}
                </text>

                {i < nodes.length - 1 && (
                  <g>
                    <line
                      x1={arrowStartX}
                      y1="95"
                      x2={arrowEndX}
                      y2="95"
                      className="stroke-theme-accent-light dark:stroke-theme-accent-dark"
                      strokeWidth="1.75"
                    />
                    <circle
                      cx={(arrowStartX + arrowEndX) / 2}
                      cy="95"
                      r="3"
                      className="fill-theme-accent-light dark:fill-theme-accent-dark"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {project.stack.slice(0, 5).map((item) => (
          <span
            key={item}
            className="px-2 py-0.5 rounded border border-theme-border-light dark:border-theme-border-dark text-[11px] font-mono text-theme-muted-light dark:text-theme-muted-dark"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
