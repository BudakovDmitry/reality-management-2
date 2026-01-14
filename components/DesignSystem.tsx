import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({ children, className = '' }) => (
  <div className={`max-w-4xl mx-auto px-4 sm:px-6 ${className}`}>
    {children}
  </div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-mono text-sm tracking-wide uppercase transition-all duration-200 border sharp-corners h-12 px-8 group relative overflow-hidden";
  
  const variants = {
    primary: "bg-white text-black border-white hover:bg-neutral-200 hover:border-neutral-200",
    outline: "bg-transparent text-white border-neutral-700 hover:border-white hover:text-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </button>
  );
};

export const Link: React.FC<ButtonProps> = ({
                                                  children,
    link = '',
                                                  variant = 'primary',
                                                  fullWidth = false,
                                                  className = '',
                                                  ...props
                                              }) => {
    const baseStyles = "inline-flex items-center justify-center font-mono text-sm tracking-wide uppercase transition-all duration-200 border sharp-corners h-12 px-8 group relative overflow-hidden";

    const variants = {
        primary: "bg-white text-black border-white hover:bg-neutral-200 hover:border-neutral-200",
        outline: "bg-transparent text-white border-neutral-700 hover:border-white hover:text-white"
    };

    return (
        <a
            href={link}
            className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
            {...props}
        >
      <span className="relative z-10 flex items-center gap-2">
        {children}
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
        </a>
    );
};


export const SectionLabel: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center gap-2 mb-6">
    <div className="w-2 h-2 bg-white" />
    <span className="font-mono text-xs text-neutral-400 uppercase tracking-[0.2em]">{text}</span>
  </div>
);

export const GridCross: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg 
    className={`absolute w-3 h-3 text-neutral-700 ${className}`} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2"
  >
    <path d="M12 0V24" />
    <path d="M0 12H24" />
  </svg>
);

export const ArchitecturalBorder: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  return (
    <div className={`relative border border-neutral-800 bg-neutral-925/50 ${className}`}>
      {/* Corner Accents */}
      <div className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t border-l border-white/40" />
      <div className="absolute -top-[1px] -right-[1px] w-2 h-2 border-t border-r border-white/40" />
      <div className="absolute -bottom-[1px] -left-[1px] w-2 h-2 border-b border-l border-white/40" />
      <div className="absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b border-r border-white/40" />
      {children}
    </div>
  );
};
