import React from 'react';

export const STARTUP_PORTUGAL_STATUTE_URL =
  'https://startupportugal.com/pt/estatuto-startup/';
export const STARTUP_PORTUGAL_REGISTRY_URL =
  'https://datastudio.google.com/s/mCN17FVDdNY#cd-b2rag3skhd';

interface StartupBadgeProps {
  variant?: 'banner' | 'footer' | 'inline';
  className?: string;
}

/**
 * Official Startup Portugal Vector Logo (Monochrome / Fill-Current)
 * Source: Official Brand Identity Guidelines (LOGO-Startup-Portugal)
 */
export const StartupPortugalLogo = ({
  className = 'h-4 w-auto',
}: {
  className?: string;
}) => (
  <svg
    viewBox="0 0 849.56 244.88"
    className={`fill-current ${className}`}
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Startup Portugal"
  >
    <g>
      <path d="M.78,96.61l7.38-13.04c1.26-2.04,4.24-1.73,5.34-.94,.63,.31,11.94,8.64,22.31,8.64,6.28,0,10.84-3.93,10.84-9.42,0-6.6-5.5-11.63-16.18-15.87C16.97,60.64,0,50.11,0,31.26,0,15.71,12.1,0,36.29,0c16.34,0,28.91,8.33,33.62,11.78,1.89,1.1,1.57,3.93,.94,5.03l-8.01,12.1c-1.1,1.73-3.93,3.14-5.34,2.04-1.41-.78-12.88-9.42-22.46-9.42-5.66,0-9.9,3.77-9.9,8.01,0,5.81,4.71,10.21,17.12,15.24,12.25,4.87,31.73,14.45,31.73,35.82,0,16.18-13.98,32.52-37.07,32.52-20.42,0-31.73-8.48-35.34-12.1-1.57-1.57-2.04-2.2-.79-4.4Z" />
      <path d="M107.3,24.66h-22.46c-1.73,0-2.99-1.41-2.99-2.98V4.56c0-1.57,1.26-2.98,2.99-2.98h69.75c1.73,0,2.99,1.41,2.99,2.98V21.68c0,1.57-1.26,2.98-2.99,2.98h-22.46V108.55c0,1.57-1.41,2.99-2.98,2.99h-18.85c-1.57,0-2.99-1.41-2.99-2.99V24.66Z" />
      <path d="M256.07,111.53h-17.44c-2.82,0-4.08-.94-5.49-3.92l-5.66-12.41h-42.73l-5.65,12.56c-.79,1.89-2.52,3.77-5.66,3.77h-17.28c-2.36,0-3.61-2.04-2.67-4.08L202.66,1.72c.47-.94,1.57-1.72,2.67-1.72h1.57c1.1,0,2.2,.78,2.67,1.72l49.17,105.73c.94,2.04-.31,4.08-2.67,4.08Z" />
      <path d="M354.1,179.24c1.1,2.04,0,4.56-2.67,4.56h-20.89c-1.26,0-2.2-.79-2.52-1.42l-20.89-41.63h-10.84v40.06c0,1.57-1.41,2.99-2.98,2.99h-18.7c-1.73,0-2.98-1.42-2.98-2.99V76.81c0-1.57,1.25-2.98,2.98-2.98h46.97c18.85,0,34.25,15.24,34.25,33.93,0,14.45-9.58,26.08-23.25,31.58l21.52,39.9Z" />
      <path d="M391.02,47.76h-22.46c-1.73,0-2.99-1.41-2.99-2.98V27.65c0-1.57,1.26-2.98,2.99-2.98h69.75c1.73,0,2.99,1.41,2.99,2.98v17.12c0,1.57-1.26,2.98-2.99,2.98h-22.46v83.89c0,1.57-1.41,2.99-2.98,2.99h-18.85c-1.57,0-2.99-1.41-2.99-2.99V47.76Z" />
      <path d="M455.43,76.82c0-1.57,1.41-2.98,2.98-2.98h19.32c1.73,0,2.98,1.41,2.98,2.98v63.62c0,11,8.17,19.79,19.32,19.79s19.64-8.8,19.64-19.79v-63.62c0-1.57,1.26-2.98,2.99-2.98h19.32c1.57,0,2.98,1.41,2.98,2.98v64.88c0,23.88-20.11,43.67-44.93,43.67s-44.61-19.79-44.61-43.67V76.82Z" />
      <path d="M646.3,36.29c0,19.47-15.86,35.34-35.03,35.34h-16.49v36.92c0,1.57-1.42,2.98-2.99,2.98h-18.53c-1.73,0-2.99-1.41-2.99-2.98V4.55c0-1.57,1.26-2.98,2.99-2.98h37.86c19.32,0,35.18,15.71,35.18,34.72Z" />
      <path d="M131.15,168.06c0,19.48-15.87,35.35-35.03,35.35h-16.5v36.91c0,1.57-1.41,2.99-2.98,2.99h-18.54c-1.73,0-2.98-1.42-2.98-2.99v-103.99c0-1.57,1.25-2.99,2.98-2.99h37.86c19.32,0,35.19,15.71,35.19,34.72Z" />
      <path d="M252.59,188.48c0,31.42-25.14,56.4-56.56,56.4s-56.39-24.98-56.39-56.4,24.97-56.71,56.39-56.71,56.56,25.29,56.56,56.71Z" />
      <path d="M618.78,131.93c13.2,0,27.65,5.5,38.33,14.77,1.41,1.1,1.57,2.98,.31,4.24l-12.41,13.2c-1.26,1.1-2.99,1.1-4.24,.16-5.97-5.5-12.88-7.54-20.58-7.54-17.12,0-30.95,14.45-30.95,31.73s13.98,31.26,31.1,31.26c4.56,0,9.27-.63,13.98-2.51v-9.11h-9.9c-1.73,0-2.99-1.26-2.99-2.83v-15.55c0-1.73,1.26-2.99,2.99-2.99h31.58c1.57,0,2.83,1.41,2.83,2.99l.16,42.26c0,.78-.63,2.04-1.26,2.51,0,0-16.18,10.21-38.96,10.21-31.26,0-56.4-24.82-56.4-56.24s25.13-56.55,56.4-56.55Z" />
      <path d="M768.97,243.31h-17.44c-2.83,0-4.08-.94-5.5-3.93l-5.65-12.41h-42.73l-5.66,12.57c-.78,1.88-2.51,3.77-5.65,3.77h-17.28c-2.36,0-3.62-2.04-2.67-4.09l49.17-105.72c.47-.94,1.57-1.73,2.67-1.73h1.57c1.1,0,2.2,.79,2.67,1.73l49.17,105.72c.94,2.05-.31,4.09-2.67,4.09Z" />
      <path d="M784.52,136.33c0-1.57,1.26-2.98,2.99-2.98h18.69c1.57,0,2.99,1.41,2.99,2.98v83.89h37.39c1.73,0,2.99,1.41,2.99,2.99v17.12c0,1.57-1.26,2.99-2.99,2.99h-59.07c-1.73,0-2.99-1.41-2.99-2.99v-104Z" />
    </g>
  </svg>
);

/**
 * Official Startup Portugal Yellow Badge Logo
 * Source: Official Brand Identity Guidelines (CAIXA_AMARELO)
 */
export const StartupPortugalYellowLogo = ({
  className = 'h-6 w-auto',
}: {
  className?: string;
}) => (
  <svg
    viewBox="0 0 425.08 174.35"
    className={`inline-block shrink-0 ${className}`}
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Startup Portugal"
  >
    <path
      fill="#FFE100"
      stroke="#18181B"
      strokeMiterlimit={10}
      strokeWidth="2.57"
      d="m20.65,173.06c-11.21,0-19.37-9.17-19.37-19.36V20.64C1.29,10.45,9.44,1.29,20.65,1.29h383.78c11.21,0,19.37,9.16,19.37,19.36v133.06c0,10.18-8.15,19.36-19.37,19.36H20.65Z"
    />
    <g fill="#000000">
      <path d="m35.97,76.3l3.11-5.49c.53-.86,1.79-.73,2.25-.4.26.13,5.03,3.64,9.39,3.64,2.64,0,4.56-1.65,4.56-3.97,0-2.78-2.31-4.89-6.81-6.68-5.69-2.25-12.83-6.68-12.83-14.61,0-6.55,5.09-13.16,15.27-13.16,6.88,0,12.17,3.5,14.15,4.96.79.46.66,1.65.4,2.12l-3.37,5.09c-.46.73-1.65,1.32-2.25.86-.6-.33-5.42-3.97-9.45-3.97-2.38,0-4.17,1.59-4.17,3.37,0,2.45,1.98,4.3,7.21,6.41,5.16,2.05,13.36,6.08,13.36,15.07,0,6.81-5.88,13.69-15.6,13.69-8.59,0-13.35-3.57-14.88-5.09-.66-.66-.86-.93-.33-1.85Z" />
      <path d="m80.8,46.02h-9.45c-.73,0-1.26-.6-1.26-1.26v-7.21c0-.66.53-1.26,1.26-1.26h29.36c.73,0,1.26.59,1.26,1.26v7.21c0,.66-.53,1.26-1.26,1.26h-9.45v35.31c0,.66-.6,1.26-1.26,1.26h-7.93c-.66,0-1.26-.6-1.26-1.26v-35.31Z" />
      <path d="m143.41,82.58h-7.34c-1.19,0-1.72-.4-2.31-1.65l-2.38-5.22h-17.98l-2.38,5.29c-.33.8-1.06,1.59-2.38,1.59h-7.27c-.99,0-1.52-.86-1.12-1.72l20.69-44.5c.2-.4.66-.72,1.12-.72h.66c.46,0,.93.33,1.12.72l20.69,44.5c.4.86-.13,1.72-1.12,1.72Z" />
      <path d="m184.67,111.08c.46.86,0,1.92-1.12,1.92h-8.79c-.53,0-.93-.33-1.06-.6l-8.79-17.52h-4.56v16.86c0,.66-.59,1.26-1.25,1.26h-7.87c-.73,0-1.25-.6-1.25-1.26v-43.77c0-.66.53-1.25,1.25-1.25h19.77c7.93,0,14.41,6.41,14.41,14.28,0,6.08-4.03,10.98-9.79,13.29l9.06,16.79Z" />
      <path d="m200.21,55.74h-9.45c-.73,0-1.26-.6-1.26-1.26v-7.21c0-.66.53-1.26,1.26-1.26h29.36c.73,0,1.26.59,1.26,1.26v7.21c0,.66-.53,1.26-1.26,1.26h-9.45v35.31c0,.66-.6,1.26-1.26,1.26h-7.93c-.66,0-1.26-.6-1.26-1.26v-35.31Z" />
      <path d="m227.32,67.97c0-.66.59-1.26,1.26-1.26h8.13c.73,0,1.26.59,1.26,1.26v26.78c0,4.63,3.44,8.33,8.13,8.33s8.26-3.7,8.26-8.33v-26.78c0-.66.53-1.26,1.26-1.26h8.13c.66,0,1.26.59,1.26,1.26v27.31c0,10.05-8.46,18.38-18.91,18.38s-18.78-8.33-18.78-18.38v-27.31Z" />
      <path d="m307.65,50.92c0,8.19-6.67,14.87-14.74,14.87h-6.94v15.54c0,.66-.6,1.25-1.26,1.25h-7.8c-.73,0-1.26-.59-1.26-1.25v-43.77c0-.66.53-1.25,1.26-1.25h15.93c8.13,0,14.81,6.61,14.81,14.61Z" />
      <path d="m90.84,106.37c0,8.2-6.68,14.88-14.74,14.88h-6.94v15.53c0,.66-.59,1.26-1.25,1.26h-7.8c-.73,0-1.25-.6-1.25-1.26v-43.77c0-.66.53-1.26,1.25-1.26h15.93c8.13,0,14.81,6.61,14.81,14.61Z" />
      <path d="m141.95,114.97c0,13.22-10.58,23.74-23.8,23.74s-23.73-10.51-23.73-23.74,10.51-23.87,23.73-23.87,23.8,10.64,23.8,23.87Z" />
      <path d="m296.07,91.17c5.55,0,11.64,2.31,16.13,6.21.6.46.66,1.26.13,1.79l-5.22,5.55c-.53.46-1.26.46-1.79.07-2.51-2.31-5.42-3.17-8.66-3.17-7.21,0-13.03,6.08-13.03,13.36s5.88,13.16,13.09,13.16c1.92,0,3.9-.26,5.88-1.06v-3.83h-4.17c-.73,0-1.26-.53-1.26-1.19v-6.55c0-.73.53-1.26,1.26-1.26h13.29c.66,0,1.19.6,1.19,1.26l.07,17.78c0,.33-.26.86-.53,1.06,0,0-6.81,4.3-16.4,4.3-13.16,0-23.74-10.45-23.74-23.67s10.58-23.8,23.74-23.8Z" />
      <path d="m359.27,138.04h-7.34c-1.19,0-1.72-.4-2.31-1.65l-2.38-5.22h-17.98l-2.38,5.29c-.33.79-1.06,1.59-2.38,1.59h-7.27c-.99,0-1.52-.86-1.12-1.72l20.69-44.49c.2-.4.66-.73,1.12-.73h.66c.46,0,.93.33,1.12.73l20.69,44.49c.4.86-.13,1.72-1.12,1.72Z" />
      <path d="m365.82,93.02c0-.66.53-1.26,1.26-1.26h7.87c.66,0,1.26.59,1.26,1.26v35.31h15.74c.73,0,1.26.6,1.26,1.26v7.21c0,.66-.53,1.26-1.26,1.26h-24.86c-.73,0-1.26-.6-1.26-1.26v-43.77Z" />
    </g>
  </svg>
);

const StartupBadge: React.FC<StartupBadgeProps> = ({
  variant = 'footer',
  className = '',
}) => {
  // Banner variant - Refined editorial accreditation block (for About page)
  if (variant === 'banner') {
    return (
      <div
        className={`border-t border-b border-gray-200/70 dark:border-white/10 py-6 sm:py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left ${className}`}
      >
        <div className="flex items-start sm:items-center gap-4">
          <a
            href={STARTUP_PORTUGAL_STATUTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Startup Portugal — Estatuto Startup"
            className="shrink-0 text-gray-900 dark:text-white opacity-85 hover:opacity-100 hover:text-primary dark:hover:text-primary transition-all p-1"
          >
            <StartupPortugalLogo className="h-6 w-auto" />
          </a>
          <div className="border-l border-gray-200 dark:border-gray-800 pl-4">
            <div className="flex items-center gap-2">
              <a
                href={STARTUP_PORTUGAL_STATUTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-gray-900 dark:text-white hover:text-primary dark:hover:text-primary tracking-tight transition-colors"
              >
                Certified by Startup Portugal
              </a>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Status: Certified
              </span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 leading-relaxed max-w-xl">
              Recognized under{' '}
              <a
                href={STARTUP_PORTUGAL_STATUTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-900 dark:text-white font-medium hover:underline"
              >
                Decree-Law n.º 21/2023
              </a>{' '}
              as an innovative technology enterprise.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-stretch sm:self-auto justify-end">
          <a
            href={STARTUP_PORTUGAL_STATUTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Learn about the Startup Statute"
            className="text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white px-3 py-1.5 transition-colors"
          >
            Statute Info &rarr;
          </a>
          <a
            href={STARTUP_PORTUGAL_REGISTRY_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Verify in the official Startup Portugal public registry"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-900 dark:text-white hover:text-primary dark:hover:text-primary px-3.5 py-1.5 rounded-full border border-gray-200 dark:border-white/10 hover:border-primary/40 dark:hover:border-primary/40 bg-gray-50/80 dark:bg-white/[0.04] backdrop-blur-sm transition-all shadow-sm"
          >
            <span>Verify in Registry</span>
            <svg
              className="w-3.5 h-3.5 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    );
  }

  // Inline variant
  if (variant === 'inline') {
    return (
      <span
        className={`inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 ${className}`}
      >
        <a
          href={STARTUP_PORTUGAL_STATUTE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
        >
          <StartupPortugalLogo className="h-3.5 w-auto text-gray-900 dark:text-white" />
          <span>Certified Startup (Law n.º 21/2023)</span>
        </a>
        <span>&bull;</span>
        <a
          href={STARTUP_PORTUGAL_REGISTRY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-primary transition-colors"
        >
          Registry
        </a>
      </span>
    );
  }

  // Footer variant - Standalone official Yellow Startup Portugal Badge without text
  return (
    <a
      href={STARTUP_PORTUGAL_STATUTE_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="Certified Startup by Startup Portugal (Law n.º 21/2023)"
      aria-label="Startup Portugal Certified Startup"
      className={`inline-flex items-center transition-transform hover:scale-105 active:scale-95 rounded focus:outline-none ${className}`}
    >
      <StartupPortugalYellowLogo className="h-9 w-auto drop-shadow-sm" />
    </a>
  );
};

export default StartupBadge;
