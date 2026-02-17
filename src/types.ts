import type { ReactNode } from 'react';

export type PhaseOption = 'mount' | 'update' | 'both';

export interface GeigerConfig {
  /**
   * Render time threshold in ms. Re-renders slower than this will trigger a click.
   * @default 16 (one frame at 60fps)
   */
  renderTimeThreshold?: number;

  /**
   * Which render phases to track.
   * @default 'both'
   */
  phaseOption?: PhaseOption;

  /**
   * Whether Geiger is enabled.
   * @default true in __DEV__, false in production
   */
  enabled?: boolean;

  /**
   * Volume of the click sound (0-1).
   * @default 0.5
   */
  volume?: number;

  /**
   * Custom sound file to use instead of the synthesized click.
   * Can be a require() or { uri: 'https://...' }
   */
  customSound?: number | { uri: string };

  /**
   * Callback fired on each slow render.
   */
  onSlowRender?: (info: SlowRenderInfo) => void;

  /**
   * Enable haptic feedback on slow renders.
   * Uses expo-haptics if available.
   * @default false
   */
  haptic?: boolean | 'light' | 'medium' | 'heavy';
}

export interface SlowRenderInfo {
  /** Profiler id */
  id: string;
  /** 'mount', 'update', or 'nested-update' (React 18+) */
  phase: 'mount' | 'update' | 'nested-update';
  /** Actual render duration in ms */
  actualDuration: number;
  /** Base duration (time without memoization) */
  baseDuration: number;
  /** Timestamp when render started */
  startTime: number;
  /** Timestamp when render committed */
  commitTime: number;
}

export interface GeigerProps extends GeigerConfig {
  /**
   * Profiler ID for React DevTools.
   * @default 'geiger'
   */
  profilerId?: string;

  children: ReactNode;
}
