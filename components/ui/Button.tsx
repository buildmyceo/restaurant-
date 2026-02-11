import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'text';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-8 py-3 uppercase tracking-[0.2em] text-xs font-sans transition-all duration-500 ease-out";
  
  const variants = {
    primary: "bg-gold text-obsidian hover:bg-white hover:text-black",
    outline: "border border-gold text-gold hover:bg-gold hover:text-obsidian",
    text: "text-cream hover:text-gold border-b border-transparent hover:border-gold pb-1"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};