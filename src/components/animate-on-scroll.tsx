'use client';

import { useRef, useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type AnimateOnScrollProps = {
  children: ReactNode;
  className?: string;
  animation?: 'fade-in' | 'fade-in-up';
  delay?: string;
  duration?: string;
  once?: boolean;
};

export function AnimateOnScroll({
  children,
  className,
  animation = 'fade-in-up',
  delay = '0ms',
  duration = '500ms',
  once = true,
}: AnimateOnScrollProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip observer for server-side rendering
    if (typeof window === 'undefined' || !window.IntersectionObserver) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && ref.current) {
            observer.unobserve(ref.current);
          }
        } else {
          if (!once) {
            setIsVisible(false);
          }
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [once]);

  const getAnimationClass = () => {
    switch (animation) {
      case 'fade-in':
        return 'animate-in fade-in';
      case 'fade-in-up':
        return 'animate-in fade-in slide-in-from-bottom-4';
      default:
        return '';
    }
  };

  return (
    <div
      ref={ref}
      className={cn(
        'transition-opacity',
        isVisible ? getAnimationClass() : 'opacity-0',
        className
      )}
      style={
        isVisible
          ? {
              animationDuration: duration,
              animationDelay: delay,
            }
          : {}
      }
    >
      {children}
    </div>
  );
}
