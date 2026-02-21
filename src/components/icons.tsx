import React from 'react';

export function SunIcon({ className = 'w-8 h-8 text-yellow-400' }: { className?: string }) {
  return (
    <svg className={`${className} drop-shadow-sm`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="5" fill="currentColor" className="animate-sun-spin-hover" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="animate-sun-spin-hover">
        <path d="M12 1v3" />
        <path d="M12 20v3" />
        <path d="M4.22 4.22l2.12 2.12" />
        <path d="M17.66 17.66l2.12 2.12" />
        <path d="M1 12h3" />
        <path d="M20 12h3" />
        <path d="M4.22 19.78l2.12-2.12" />
        <path d="M17.66 6.34l2.12-2.12" />
      </g>
    </svg>
  );
}

export function CloudIcon({ className = 'w-8 h-8 text-sky-500' }: { className?: string }) {
  return (
    <svg className={`${className} drop-shadow-sm`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        className="animate-cloud-drift-hover"
        d="M6 18h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.3-1.7A3.5 3.5 0 0 0 6 18Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function RainIcon({ className = 'w-8 h-8 text-sky-600', showLightning = false }: { className?: string, showLightning?: boolean }) {
  return (
    <svg className={`${className} drop-shadow-sm`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 18h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.3-1.7A3.5 3.5 0 0 0 6 18Z" fill="currentColor" className="animate-cloud-drift-hover" />
      
      {/* Rayos si es tormenta */}
      {showLightning && (
        <path 
          d="M13 14l-2 4h3l-2 4" 
          stroke="#FACC15" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="animate-lightning-hover"
        />
      )}

      {/* Gotas de lluvia */}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M8 20l-1 2" className="animate-rain-drop-hover rain-delay-1" />
        <path d="M12 20l-1 2" className="animate-rain-drop-hover rain-delay-2" />
        <path d="M16 20l-1 2" className="animate-rain-drop-hover rain-delay-3" />
      </g>
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zm7.5 0h3.8v2h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.66 4.8 6.11V23h-4v-6.22c0-1.49-.03-3.41-2.08-3.41-2.09 0-2.41 1.63-2.41 3.31V23h-4V8.5z" />
    </svg>
  );
}
