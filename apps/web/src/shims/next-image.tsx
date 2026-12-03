import type { CSSProperties, ImgHTMLAttributes } from 'react';

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string | { src: string };
  alt?: string;
  fill?: boolean;
  priority?: boolean;
};

export default function Image({ src, alt = '', fill, className, style, ...rest }: Props) {
  const url = typeof src === 'string' ? src : src?.src;
  const classes = className || '';
  const contain = classes.includes('object-contain');
  const left = classes.includes('object-left');

  const fillStyle: CSSProperties | undefined = fill
    ? {
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: contain ? 'contain' : 'cover',
        objectPosition: left ? 'left center' : 'center',
        ...style,
      }
    : style;

  return <img src={url} alt={alt} className={className} style={fillStyle} {...rest} />;
}
