import React, {
  Profiler,
  type ProfilerOnRenderCallback,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import { initAudio, playClick, calculateClickParams, cleanupAudio } from './audio';
import { triggerHaptic, getHapticStyle } from './haptics';
import type { GeigerProps, SlowRenderInfo } from './types';

/**
 * Geiger - Audiolize React Native performance.
 * 
 * Wraps your component tree and plays a click sound when renders exceed
 * the threshold duration. Louder clicks = slower renders.
 * 
 * @example
 * ```tsx
 * // Wrap your entire app
 * <Geiger>
 *   <App />
 * </Geiger>
 * 
 * // Or a specific component tree
 * <Geiger renderTimeThreshold={8} phaseOption="update">
 *   <ExpensiveList />
 * </Geiger>
 * ```
 */
const Geiger: React.FC<GeigerProps> = ({
  profilerId = 'geiger',
  renderTimeThreshold = 16, // One frame at 60fps
  phaseOption = 'both',
  enabled = __DEV__,
  volume = 0.5,
  customSound,
  onSlowRender,
  haptic = false,
  children,
}) => {
  const isInitialized = useRef(false);
  const lastClickTime = useRef(0);

  // Initialize audio on mount
  useEffect(() => {
    if (enabled && !isInitialized.current) {
      isInitialized.current = true;
      initAudio().then(() => {
        if (__DEV__) {
          console.log('[react-native-geiger] Initialized - listening for slow renders');
        }
      });
    }

    return () => {
      // Don't cleanup on unmount - other Geiger instances might be using it
      // cleanupAudio();
    };
  }, [enabled]);

  const handleRender = useCallback<ProfilerOnRenderCallback>(
    (id, phase, actualDuration, baseDuration, startTime, commitTime) => {
      // Normalize phase - treat 'nested-update' as 'update' for filtering
      const normalizedPhase = phase === 'nested-update' ? 'update' : phase;
      
      // Check if this phase should trigger
      const shouldTrigger =
        normalizedPhase === phaseOption ||
        phaseOption === 'both';

      if (!shouldTrigger || actualDuration <= renderTimeThreshold) {
        return;
      }

      // Throttle clicks to prevent audio overload (max 10 per second)
      const now = Date.now();
      if (now - lastClickTime.current < 100) {
        return;
      }
      lastClickTime.current = now;

      // Calculate click intensity based on how slow the render was
      const { volume: clickVolume } = calculateClickParams(
        actualDuration,
        renderTimeThreshold
      );

      // Play the click
      playClick(clickVolume * volume, customSound);

      // Trigger haptic if enabled
      if (haptic) {
        const hapticStyle = haptic === true 
          ? getHapticStyle(actualDuration, renderTimeThreshold)
          : haptic;
        triggerHaptic(hapticStyle);
      }

      // Fire callback if provided
      if (onSlowRender) {
        const info: SlowRenderInfo = {
          id,
          phase: phase as SlowRenderInfo['phase'],
          actualDuration,
          baseDuration,
          startTime,
          commitTime,
        };
        onSlowRender(info);
      }

      if (__DEV__) {
        console.log(
          `[react-native-geiger] Slow ${phase}: ${actualDuration.toFixed(1)}ms (threshold: ${renderTimeThreshold}ms)`
        );
      }
    },
    [phaseOption, renderTimeThreshold, volume, customSound, onSlowRender, haptic]
  );

  // When disabled, just render children without profiling
  if (!enabled) {
    return <>{children}</>;
  }

  return (
    <Profiler id={profilerId} onRender={handleRender}>
      {children}
    </Profiler>
  );
};

export default Geiger;
