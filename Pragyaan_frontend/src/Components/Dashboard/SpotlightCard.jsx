import { useRef } from 'react';

const SpotlightCard = ({ children, className = '', spotlightColor = 'rgba(255, 255, 255, 0.25)' }) => {
  const divRef = useRef(null);

  const handleMouseMove = e => {
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    divRef.current.style.setProperty('--mouse-x', `${x}px`);
    divRef.current.style.setProperty('--mouse-y', `${y}px`);
    divRef.current.style.setProperty('--spotlight-color', spotlightColor);
  };

  return (
    <div 
      ref={divRef} 
      onMouseMove={handleMouseMove} 
      className={`relative rounded-lg overflow-hidden w-80 h-50 before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(circle_200px_at_var(--mouse-x)_var(--mouse-y),var(--spotlight-color),transparent)] before:opacity-0 before:transition-opacity before:duration-300 before:pointer-events-none before:z-10 hover:before:opacity-100 ${className}`}
      style={{
        '--mouse-x': '50%',
        '--mouse-y': '50%',
        '--spotlight-color': spotlightColor,
      }}
    >
      <div className="relative z-20">
        {children}
      </div>
    </div>
  );
};

export default SpotlightCard;
