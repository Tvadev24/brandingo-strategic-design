import { useState, type ImgHTMLAttributes } from 'react';
import { srcSet } from '@/data/images';
import { apiUrl } from '@/services/api';
import { cn } from '@/utils/cn';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  priority?: boolean;
  wrapperClassName?: string;
}

/** Lazy, responsive image that fades in once decoded, on a neutral placeholder. */
export function SmartImage({ src, alt, priority, className, wrapperClassName, sizes = '100vw', ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const resolved = src.startsWith('/uploads/') ? apiUrl(src) : src;
  return (
    <div className={cn('relative overflow-hidden bg-lilac', wrapperClassName)}>
      {!failed && (
        <img
          src={resolved}
          srcSet={srcSet(resolved)}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover transition-[opacity,transform,filter] duration-700 ease-[var(--ease-out-expo)]',
            loaded ? 'opacity-100' : 'opacity-0',
            className,
          )}
          {...rest}
        />
      )}
    </div>
  );
}
