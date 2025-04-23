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
  // Updated based on style guide:
  // - Font: Maison Neue Extended Demi, 14px, UPPERCASE, Letter Spacing: 10%
  // - Border Radius: 2px or 5px (using 2px as specified in style guide)
  // - Padding consistent with style guide (16-24px horizontal, 10-16px vertical)
  const baseClasses = 'inline-block text-center font-heading text-button-text uppercase tracking-button py-3 px-6 rounded-radius-sm transition-all duration-300';

  // Width styles based on the full prop
  const widthClasses = full ? 'w-full' : '';

  // Updated variant-specific styles based on style guide:
  // Primary Button:
  // - Background: #5F8A9F (blue)
  // - Text: #F0ECE0 (light-tan)
  // - Hover: Background #9E3D30 (red), Text #F0ECE0 (light-tan)
  // Secondary Button:
  // - Background: #F0ECE0 (light-tan)
  // - Text: #5F8A9F (blue)
  // - Hover: Background #302926 (dark), Text #F0ECE0 (light-tan)
  const variantClasses = {
    primary: 'bg-blue text-light-tan hover:bg-red',
    secondary: 'bg-light-tan text-blue hover:bg-dark hover:text-light-tan',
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
