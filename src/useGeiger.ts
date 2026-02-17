import { useCallback, useEffect, useRef } from 'react';
import { initAudio, playClick, calculateClickParams } from './audio';
import type { GeigerConfig, SlowRenderInfo } from './types';

/**
 * Hook for manual render tracking when you can't use the <Geiger> wrapper.
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { trackRender } = useGeiger({ renderTimeThreshold: 8 });
 *   
 *   useEffect(() => {
 *     const start = performance.now();
 *     // ... expensive operation
 *     trackRender('MyComponent', 'update', performance.now() - start);
 *   }, [deps]);
 * 
 *   return <View>...</View>;
 * }
 * ```
 */
export function useGeiger(config: GeigerConfig = {}) {
  const {
    renderTimeThreshold = 16,
    phaseOption = 'both',
    enabled = __DEV__,
    volume = 0.5,
    customSound,
    onSlowRender,
  } = config;

  const isInitialized = useRef(false);
  const lastClickTime = useRef(0);

  useEffect(() => {
    if (enabled && !isInitialized.current) {
      isInitialized.current = true;
      initAudio();
    }
  }, [enabled]);

  const trackRender = useCallback(
    (
      id: string,
      phase: 'mount' | 'update',
      actualDuration: number,
      baseDuration?: number,
      startTime?: number,
      commitTime?: number
    ) => {
      if (!enabled) return;

      const shouldTrigger = phase === phaseOption || phaseOption === 'both';
      if (!shouldTrigger || actualDuration <= renderTimeThreshold) {
        return;
      }

      // Throttle
      const now = Date.now();
      if (now - lastClickTime.current < 100) {
        return;
      }
      lastClickTime.current = now;

      const { volume: clickVolume } = calculateClickParams(
        actualDuration,
        renderTimeThreshold
      );

      playClick(clickVolume * volume, customSound);

      if (onSlowRender) {
        const info: SlowRenderInfo = {
          id,
          phase,
          actualDuration,
          baseDuration: baseDuration ?? actualDuration,
          startTime: startTime ?? Date.now(),
          commitTime: commitTime ?? Date.now(),
        };
        onSlowRender(info);
      }
    },
    [enabled, phaseOption, renderTimeThreshold, volume, customSound, onSlowRender]
  );

  /**
   * Quick click for manual debugging
   */
  const click = useCallback(
    (intensity: number = 0.5) => {
      if (enabled) {
        playClick(intensity * volume, customSound);
      }
    },
    [enabled, volume, customSound]
  );

  return {
    trackRender,
    click,
    enabled,
  };
}
