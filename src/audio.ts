import { Audio, AVPlaybackSource } from 'expo-av';

// Auto-generated Geiger click sound (30ms sine burst with exponential decay)
const CLICK_SOUND_BASE64 =
  'data:audio/wav;base64,' +
  'UklGRk4FAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YSoFAAAAAHkkq0RwXdBsOXJ6' +
  'bnZjulP4QYYwBiEuFM0J+ABl+MPuJ+NG1aTFhLW9pmmbjJWylqifTrCTx4/jygGLHzY6ok9VXrFl' +
  '7mUGYHpVEUiPOXQrzB4XFEQL0wP1/MX1fe2l4zLYjsuXvn6yoKhTormgjqQPruu8R9DU5vT+5Rb3' +
  'LK4/7k0UV/la8VmzVEBMu0FGNuEqTiACFyAPgQjBAlv9vPdp8QzqieEG2O3N3cOfugyz960SrN2t' +
  'k7MhvSrKCNrd66X+ThHOIjYyyD4DSKdNu0+BTnJKKERTPKQzvyopIkcaTxNODSkIqAN//1X72/bQ' +
  '8QvshOVU3rfWBc+uxy7BAryfuGi3orhvvMzCj8to1ubigvCl/q8MCxorJpwwAjknP/JCbUTCQzFB' +
  'Dj25N5sxECt0JA8eGRi2EvINyQkkBt8C0P/F/JP5EfYm8sLt5uil4x7egtgJ0/TNhskDxqbDo8Ie' +
  'wzDF3MgVzr3UpdyQ5TjvTfl9A3YN6RaRHzEnmC2nMko2fjhPOdM4LjeJNBcxCS2VKOsjOR+kGkoW' +
  'QhKXDk0LYAjEBWcDNQEX//T8tvpL+KX1u/KL7xjsbuif5MDg7dxF2ejV9tKQ0NLO1M2szWbOC9Ca' +
  '0gvWUtpZ3wXlOevQ8aX4kv9tBhMNYBM1GXQeCCPfJu4pMCylLVIuQy6FLSwsTCr8J1UlbiJfHzwc' +
  'GhkKFhkTUhC9DV0LMgk7B3IF0QNOAuEAfv8a/q38LPuR+df3+fX289Dxie8p7bXqOujB5VfjCuHn' +
  '3v3cWNsF2hDZgthj2LnYhtnN2ovcvd5c4WHkwOdv617vgPPF9x38dwDEBPUI/AzKEFMUjhdyGvcc' +
  'GR/UICgiFSOdI8YjkyMMIzkiISHPH0senxzVGvYYCxcbFS8TTBF4D7cNDgx9CgcJqwdqBkEFLwQw' +
  'A0ECXwGFALH/3f4F/if9QPxM+0r6OPkV+OL2n/VN9O/yhvEW8KPuMe3E62DqDOnL56PmmeWx5O/j' +
  'WOPu4rXisOLg4kXj4uO05L3l+eZm6APqy+u77c7vAPJL9Kv2GfmR+wz+hAD2AlsFrgfrCQ0MEQ7y' +
  'D60RQROrFOgV+hbdF5QYHRl7Ga4ZtxmaGVcZ8xhvGM8XFRdFFmMVcRRyE2oSXBFKEDcPJQ4XDQ8M' +
  'DQsUCiUJQAhnB5kG1gUfBXME0QM5A6oCIgKiAScBsAA8AMv/Wv/o/nT+/f2D/QT9gPz2+2X7z/oy' +
  '+o755fg1+IH3yPYM9k71jvTO8w/zUvKa8ebwOvCW7/zubu7s7XjtE+2/7HzsTOwv7CbsMexR7Ifs' +
  '0ewx7abtL+7M7n3vQfAW8fzx8vL28wb1I/ZJ93j4rfno+if8aP2p/uj/JAFcAo8DugTcBfUGAggD' +
  'CfcJ3Qq0C3sMMg3ZDW4O8g5lD8cPFxBXEIYQpBCzELIQoxCGEFsQJBDiD5QPPQ/dDnUOBg6QDRYN' +
  'lwwUDI8LCQuBCvkJcQnrCGYI4wdjB+YGbQb3BYUFGAWuBEkE6QONAzUD4QKRAkUC/QG4AXYBNwH6' +
  'AL8AhgBOABcA4v+s/3b/P/8I/9D+l/5c/iD+4v2i/WD9G/3V/Iz8Qfzz+6T7U/sA+6v6Vfr++ab5' +
  'Tvn1+Jz4RPjt95f3Q/fw9qD2U/YJ9sP1gfVE9Qv11/Sp9IH0XvRD9C70H/QY9Bj0IPQv9EX0Y/SJ' +
  '9Lb06/Qn9Wr1tfUG9l72vfYi94z3/fdy+O34bPnu+XX6//qM+xv8q/w+/dH9Zf74/oz/HQCuAA==';

let soundObject: Audio.Sound | null = null;
let isLoaded = false;
let loadPromise: Promise<void> | null = null;

/**
 * Initialize the audio system. Called automatically on first use.
 */
export async function initAudio(): Promise<void> {
  if (loadPromise) return loadPromise;
  
  loadPromise = (async () => {
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });
      isLoaded = true;
    } catch (error) {
      console.warn('[react-native-geiger] Failed to initialize audio:', error);
    }
  })();
  
  return loadPromise;
}

/**
 * Play a Geiger click sound.
 * @param volume - Volume level (0-1)
 * @param customSound - Optional custom sound source
 */
export async function playClick(
  volume: number = 0.5,
  customSound?: AVPlaybackSource
): Promise<void> {
  try {
    if (!isLoaded) {
      await initAudio();
    }

    // Create a new sound instance for each click to allow overlapping
    const { sound } = await Audio.Sound.createAsync(
      customSound ?? { uri: CLICK_SOUND_BASE64 },
      {
        volume: Math.min(1, Math.max(0, volume)),
        shouldPlay: true,
      }
    );

    // Clean up after playback
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        sound.unloadAsync().catch(() => {});
      }
    });
  } catch (error) {
    // Silently fail - we don't want audio issues to crash the app
    if (__DEV__) {
      console.warn('[react-native-geiger] Failed to play sound:', error);
    }
  }
}

/**
 * Generate a synthetic click using oscillator-style parameters.
 * Maps amplitude to volume and pitch variation.
 */
export function calculateClickParams(
  actualDuration: number,
  threshold: number
): { volume: number; pitch: number } {
  const amplitude = Math.min(
    1,
    (actualDuration - threshold) / (threshold * 2)
  );
  
  return {
    volume: Math.max(0.3, Math.min(1, 0.5 + amplitude * 0.5)),
    pitch: 1.0 + amplitude * 0.2, // Not used with base64, but available for custom sounds
  };
}

/**
 * Clean up audio resources. Call when unmounting the app.
 */
export async function cleanupAudio(): Promise<void> {
  if (soundObject) {
    try {
      await soundObject.unloadAsync();
    } catch {
      // Ignore cleanup errors
    }
    soundObject = null;
  }
  isLoaded = false;
  loadPromise = null;
}
