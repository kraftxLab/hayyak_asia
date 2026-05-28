'use client';

import { clsx } from 'clsx';
import Image from 'next/image';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon' | 'text';
  className?: string;
  textColor?: 'default' | 'white';
  showSubtitle?: boolean;
}

export function Logo({
  size = 'md',
  variant = 'full',
  className,
  textColor = 'default',
  showSubtitle = false
}: LogoProps) {
  const sizes = {
    sm: { icon: 36, text: 'text-lg', subtitle: 'text-[8px]' },
    md: { icon: 48, text: 'text-xl', subtitle: 'text-[9px]' },
    lg: { icon: 64, text: 'text-2xl', subtitle: 'text-[10px]' },
    xl: { icon: 80, text: 'text-3xl', subtitle: 'text-xs' },
  };

  const { icon: iconSize, text: textSize, subtitle: subtitleSize } = sizes[size];

  const LogoIcon = () => (
    <div className="flex-shrink-0" style={{ width: iconSize, height: iconSize * 0.8 }}>
      <Image
        src="/images/doha-2030-logo.svg"
        alt="Doha 2030"
        width={iconSize}
        height={iconSize * 0.8}
        className="object-contain"
        priority
      />
    </div>
  );

  const LogoText = () => (
    <div className="flex flex-col leading-tight">
      <div className={clsx('font-light tracking-[0.2em]', textSize)}>
        <span className={textColor === 'white' ? 'text-white' : 'text-gray-800'}>
          DOHA
        </span>
        <span className={clsx(
          'ms-1',
          textColor === 'white' ? 'text-white' : 'text-gray-800'
        )}>
          2030
        </span>
      </div>
      {showSubtitle && (
        <div className={clsx(
          'tracking-[0.15em] uppercase',
          subtitleSize,
          textColor === 'white' ? 'text-white/80' : 'text-gray-600'
        )}>
          21<sup>ST</sup> ASIAN GAMES
        </div>
      )}
    </div>
  );

  if (variant === 'icon') {
    return <LogoIcon />;
  }

  if (variant === 'text') {
    return <LogoText />;
  }

  return (
    <div className={clsx('flex items-center gap-3', className)}>
      <LogoIcon />
      <LogoText />
    </div>
  );
}

// Animated version for splash/loading screens
export function AnimatedLogo({ className }: { className?: string }) {
  return (
    <div className={clsx('flex flex-col items-center gap-6', className)}>
      <div className="relative">
        {/* Pulsing ring */}
        <div className="absolute inset-0 animate-ping opacity-30">
          <div className="w-full h-full rounded-full border-2 border-doha-maroon" />
        </div>

        {/* Main logo */}
        <Image
          src="/images/doha-2030-logo.svg"
          alt="Doha 2030"
          width={120}
          height={96}
          className="object-contain"
          priority
        />
      </div>

      <div className="text-center">
        <h1 className="text-4xl font-light tracking-[0.3em] text-gray-800">
          DOHA 2030
        </h1>
        <p className="text-gray-600 mt-2 text-sm tracking-[0.2em] uppercase">
          21<sup>ST</sup> ASIAN GAMES
        </p>
        <p className="text-gray-500 mt-1 text-xs tracking-[0.15em] uppercase">
          CANDIDATE CITY
        </p>
      </div>

      {/* Sun emblem */}
      <Image
        src="/images/doha-sun.svg"
        alt=""
        width={32}
        height={32}
        className="mt-2"
      />
    </div>
  );
}
