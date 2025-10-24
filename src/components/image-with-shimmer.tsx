
'use client';
import { cn } from '@/lib/utils';
import { ImgHTMLAttributes } from 'react';

export function ImageWithShimmer(props: ImgHTMLAttributes<HTMLImageElement>) {

  return (
     <div className={cn("relative overflow-hidden", props.className)}>
      <img
        {...props}
        className={cn(
          'transition-opacity duration-500 opacity-100',
          props.className
        )}
      />
     </div>
  );
}
