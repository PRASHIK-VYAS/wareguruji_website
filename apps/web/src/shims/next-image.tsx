import type { ImgHTMLAttributes } from 'react';

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string | { src: string };
  alt?: string;
  fill?: boolean;
  priority?: boolean;
};

export default function Image({ src, alt = '', fill, className, style, ...rest }: Props) {
  const url = typeof src === 'string' ? src : src?.src;
  return (
    <img
      src={url}
      alt={alt}
      className={className}
      style={
        fill
          ? {
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'left center',
              ...style,
            }
          : style
      }
      {...rest}
    />
  );
}
