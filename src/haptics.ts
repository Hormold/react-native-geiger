type HapticStyle = 'light' | 'medium' | 'heavy';

let Haptics: typeof import('expo-haptics') | null = null;
let hapticAvailable: boolean | null = null;

/**
 * Try to load expo-haptics. Returns true if available.
 */
async function loadHaptics(): Promise<boolean> {
  if (hapticAvailable !== null) return hapticAvailable;
  
  try {
    Haptics = await import('expo-haptics');
    hapticAvailable = true;
  } catch {
    hapticAvailable = false;
    if (__DEV__) {
      console.log('[react-native-geiger] expo-haptics not available, haptic feedback disabled');
    }
  }
  return hapticAvailable;
}

/**
 * Trigger haptic feedback if available.
 * @param style - Impact style: 'light', 'medium', or 'heavy'
 */
export async function triggerHaptic(style: HapticStyle = 'medium'): Promise<void> {
  const available = await loadHaptics();
  if (!available || !Haptics) return;

  try {
    const impactStyle = {
      light: Haptics.ImpactFeedbackStyle.Light,
      medium: Haptics.ImpactFeedbackStyle.Medium,
      heavy: Haptics.ImpactFeedbackStyle.Heavy,
    }[style];

    await Haptics.impactAsync(impactStyle);
  } catch {
    // Silently fail - haptics might not work on all devices
  }
}

/**
 * Map render slowness to haptic intensity.
 */
export function getHapticStyle(
  actualDuration: number,
  threshold: number
): HapticStyle {
  const ratio = actualDuration / threshold;
  
  if (ratio < 2) return 'light';
  if (ratio < 4) return 'medium';
  return 'heavy';
}
