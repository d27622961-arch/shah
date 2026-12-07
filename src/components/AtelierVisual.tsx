import React, { useState } from 'react';

interface AtelierVisualProps {
  image: string;
  alt: string;
  imageFocus?: 'top' | 'center';
  className?: string;
  aspectClass?: string;
}

export const AtelierVisual: React.FC<AtelierVisualProps> = ({
  image,
  alt,
  imageFocus = 'center',
  className = '',
  aspectClass = 'aspect-[3/4]',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#F3ECE4] ${aspectClass} ${className}`}>
      {!imgFailed ? (
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover ${
            imageFocus === 'top' ? 'object-top' : 'object-center'
          } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
        />
      ) : (
        <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FAF7F2] via-[#F3ECE4] to-[#F7E8EA]">
          <span className="font-display text-xl tracking-[0.16em] uppercase text-[#0E0D0D] mb-1">
            Manty Queen
          </span>
          <span className="text-xs text-[#6A5F5E] line-clamp-2">{alt}</span>
        </div>
      )}
    </div>
  );
};
