'use client';

import {
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  type FlightGeometry,
  INSTRUMENT_SERIF_I_METRICS,
} from '@/lib/drone-config';

interface UseFlightGeometryOptions {
  heroRef: RefObject<HTMLElement | null>;
  logoRef: RefObject<HTMLElement | null>;
  iGlyphRef: RefObject<HTMLElement | null>;
  onGeometryShift?: () => void;
}

function geometryChangedMaterially(
  prev: FlightGeometry | null,
  next: FlightGeometry
): boolean {
  if (!prev) return false;
  return (
    Math.abs(prev.dock.x - next.dock.x) > 2 ||
    Math.abs(prev.dock.y - next.dock.y) > 2 ||
    Math.abs(prev.targetDot.x - next.targetDot.x) > 2 ||
    Math.abs(prev.targetDot.y - next.targetDot.y) > 2 ||
    Math.abs(prev.fontSize - next.fontSize) > 0.5
  );
}

export function useFlightGeometry({
  heroRef,
  logoRef,
  iGlyphRef,
  onGeometryShift,
}: UseFlightGeometryOptions) {
  const [geometry, setGeometry] = useState<FlightGeometry | null>(null);
  const [fontsReady, setFontsReady] = useState(false);
  const prevGeoRef = useRef<FlightGeometry | null>(null);
  const shiftCbRef = useRef(onGeometryShift);

  useEffect(() => {
    shiftCbRef.current = onGeometryShift;
  }, [onGeometryShift]);

  const measure = useCallback(() => {
    const hero = heroRef.current;
    const logo = logoRef.current;
    const glyph = iGlyphRef.current;
    if (!hero || !logo || !glyph) return;

    const heroRect = hero.getBoundingClientRect();
    const logoRect = logo.getBoundingClientRect();
    const glyphRect = glyph.getBoundingClientRect();

    if (heroRect.width === 0 || logoRect.width === 0 || glyphRect.width === 0) {
      return;
    }

    const computed = window.getComputedStyle(glyph);
    const fontSize = parseFloat(computed.fontSize) || 32;

    const dock = {
      x: logoRect.left - heroRect.left + logoRect.width / 2,
      y: logoRect.top - heroRect.top + logoRect.height / 2,
    };

    // Calibrated against Chromium Instrument Serif rasterization (dotCenterY ~ 0.145 * glyphRect.height)
    const targetDot = {
      x:
        glyphRect.left -
        heroRect.left +
        glyphRect.width * INSTRUMENT_SERIF_I_METRICS.dotCenterXRatio,
      y:
        glyphRect.top -
        heroRect.top +
        glyphRect.height * INSTRUMENT_SERIF_I_METRICS.dotCenterYRatio,
    };

    const dotDiameter = Math.max(
      2.4,
      Number(
        (fontSize * INSTRUMENT_SERIF_I_METRICS.dotDiameterRatio).toFixed(2)
      )
    );

    const next: FlightGeometry = {
      dock,
      targetDot,
      dotDiameter,
      fontSize,
      isCompactViewport: window.innerWidth < 640,
      heroWidth: heroRect.width,
    };

    if (geometryChangedMaterially(prevGeoRef.current, next)) {
      shiftCbRef.current?.();
    }

    prevGeoRef.current = next;
    setGeometry(next);
  }, [heroRef, logoRef, iGlyphRef]);

  useEffect(() => {
    let active = true;

    const markReady = () => {
      if (!active) return;
      setFontsReady(true);
      measure();
    };

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(markReady).catch(markReady);
    } else {
      markReady();
    }

    const hero = heroRef.current;
    let observer: ResizeObserver | null = null;

    if (hero && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        measure();
      });
      observer.observe(hero);
    }

    window.addEventListener('resize', measure, { passive: true });

    return () => {
      active = false;
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [heroRef, measure]);

  return { geometry, fontsReady };
}
