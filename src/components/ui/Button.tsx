import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  ariaLabel?: string;
  full?: boolean;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  href,
  type = 'button',
  onClick,
  ariaLabel,
  full = false,
  disabled = false,
}) => {
  // Base styles that apply to all buttons
  const baseClasses = 'inline-block text-center font-maison-extended transition-all duration-300 uppercase tracking-wide';

  // Width styles based on the full prop
  const widthClasses = full ? 'w-full' : '';

  // Variant-specific styles
  const variantClasses = {
    primary: 'bg-[#963d33] text-white hover:bg-[#963d33]/90 shadow-sm hover:shadow',
    secondary: 'border border-[#678e9e] text-[#678e9e] hover:bg-[#678e9e]/5 shadow-sm hover:shadow',
  };

  // Disabled styles
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  // Combine all classes
  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${widthClasses} ${disabledClasses} ${className}`;

  // Handle external links
  if (href && !disabled) {
    if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
      return (
        <a
          href={href}
          className={buttonClasses}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
        >
          <span className="relative">{children}</span>
        </a>
      );
    }

    // For internal navigation
    return (
      <Link
        to={href}
        className={buttonClasses}
        aria-label={ariaLabel}
      >
        <span className="relative">{children}</span>
      </Link>
    );
  }

  // Regular button
  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      <span className="relative">{children}</span>
    </button>
  );
};

export default Button;
