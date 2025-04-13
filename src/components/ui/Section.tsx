import type { ReactNode } from 'react';

interface SectionProps {
  title: string;
  children: ReactNode;
  image?: string;
  imageAlt?: string;
  reverse?: boolean;
  className?: string;
  titleClassName?: string;
  imageClassName?: string;
  contentClassName?: string;
}

const Section: React.FC<SectionProps> = ({
  title,
  children,
  image,
  imageAlt = '',
  reverse = false,
  className = '',
  titleClassName = '',
  imageClassName = '',
  contentClassName = '',
}) => {
  return (
    <section className={`py-20 md:py-24 ${className}`}>
      <div className="container mx-auto px-6">
        <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 md:gap-14 lg:gap-16 items-center`}>
          {image && (
            <div className="lg:w-1/2">
              <div className="overflow-hidden rounded-sm shadow-md">
                <img
                  src={image}
                  alt={imageAlt || title}
                  className={`w-full h-auto object-cover ${imageClassName}`}
                />
              </div>
            </div>
          )}

          <div className={`lg:w-1/2 ${!image ? 'mx-auto text-center max-w-2xl' : ''} ${contentClassName}`}>
            <h2 className={`text-2xl md:text-3xl lg:text-4xl font-maison-extended mb-6 uppercase tracking-wide ${titleClassName}`}>
              {title}
            </h2>
            <div className="prose prose-lg max-w-none font-maison-neue leading-relaxed text-[#5A7D89]">
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section;
