import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface HeadingProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * Heading Extra Large (HXL)
 * Font: Maison Neue Extended Demi, 58px, UPPERCASE
 * Line Height: 68px
 * Letter Spacing: 0%
 */
export const HeadingXL: React.FC<HeadingProps> = ({ children, className = '', id }) => {
  return (
    <h1 
      id={id}
      className={twMerge('font-heading text-hxl uppercase', className)}
    >
      {children}
    </h1>
  );
};

/**
 * H1 Heading
 * Font: Maison Neue Extended Demi, 48px (desktop), 30px (mobile), UPPERCASE
 * Line Height: 48px (desktop), 35px (mobile)
 * Letter Spacing: 0%
 */
export const Heading1: React.FC<HeadingProps> = ({ children, className = '', id }) => {
  return (
    <h1 
      id={id}
      className={twMerge('font-heading text-h1 uppercase sm:text-h1-mobile', className)}
    >
      {children}
    </h1>
  );
};

/**
 * H2 Heading
 * Font: Maison Neue Extended Demi, 32px (desktop), 24px (mobile), UPPERCASE
 * Line Height: 32px (desktop), 30px (mobile)
 * Letter Spacing: 0%
 */
export const Heading2: React.FC<HeadingProps> = ({ children, className = '', id }) => {
  return (
    <h2 
      id={id}
      className={twMerge('font-heading text-h2 uppercase sm:text-h2-mobile', className)}
    >
      {children}
    </h2>
  );
};

/**
 * H3 Heading
 * Font: Maison Neue Extended Demi, 26px, UPPERCASE
 * Line Height: 26px
 * Letter Spacing: -2%
 */
export const Heading3: React.FC<HeadingProps> = ({ children, className = '', id }) => {
  return (
    <h3 
      id={id}
      className={twMerge('font-heading text-h3 uppercase tracking-h3', className)}
    >
      {children}
    </h3>
  );
};

/**
 * Large Body Text
 * Font: Maison Neue Book, 18px
 * Line Height: 24px
 * Letter Spacing: 0%
 */
export const BodyLarge: React.FC<HeadingProps> = ({ children, className = '', id }) => {
  return (
    <p 
      id={id}
      className={twMerge('font-sans text-body-lg', className)}
    >
      {children}
    </p>
  );
};

/**
 * Body Text
 * Font: Maison Neue Book, 16px (desktop), 14px (mobile)
 * Line Height: 24px (desktop), 19px (mobile)
 * Letter Spacing: 0%
 */
export const Body: React.FC<HeadingProps> = ({ children, className = '', id }) => {
  return (
    <p 
      id={id}
      className={twMerge('font-sans text-body sm:text-body-mobile', className)}
    >
      {children}
    </p>
  );
};

/**
 * Fine Print Text
 * Font: Maison Neue Book, 14px (desktop), 12px (mobile)
 * Line Height: 17px (desktop), auto (mobile)
 * Letter Spacing: 0%
 */
export const FinePrint: React.FC<HeadingProps> = ({ children, className = '', id }) => {
  return (
    <p 
      id={id}
      className={twMerge('font-sans text-fine-print sm:text-fine-print-mobile', className)}
    >
      {children}
    </p>
  );
};

/**
 * Footer Link Text
 * Font: Maison Neue Extended Demi, 12px
 * Line Height: 12px
 * Letter Spacing: 10%
 * Colors: #F0ECE0 (default), #9E3D30 (hover)
 */
export const FooterLink: React.FC<HeadingProps & { href?: string }> = ({ 
  children, 
  className = '', 
  id,
  href 
}) => {
  const classes = twMerge('font-heading text-footer-link uppercase tracking-footer-link text-light-tan hover:text-red', className);
  
  if (href) {
    return (
      <a 
        id={id}
        href={href}
        className={classes}
      >
        {children}
      </a>
    );
  }
  
  return (
    <span 
      id={id}
      className={classes}
    >
      {children}
    </span>
  );
};

/**
 * Footer Legal Text
 * Font: Maison Neue Book, 10px
 * Line Height: 11px
 * Letter Spacing: 0%
 */
export const FooterLegal: React.FC<HeadingProps> = ({ children, className = '', id }) => {
  return (
    <p 
      id={id}
      className={twMerge('font-sans text-footer-legal text-light-tan sm:text-footer-legal-mobile', className)}
    >
      {children}
    </p>
  );
};

/**
 * Button Text
 * Font: Maison Neue Extended Demi, 14px, UPPERCASE
 * Letter Spacing: 10%
 */
export const ButtonText: React.FC<HeadingProps> = ({ children, className = '', id }) => {
  return (
    <span 
      id={id}
      className={twMerge('font-heading text-button-text uppercase tracking-button', className)}
    >
      {children}
    </span>
  );
}; 