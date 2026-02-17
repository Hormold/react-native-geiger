# react-native-geiger ☢️

Audiolize React Native performance. Hear your re-renders as Geiger counter clicks — slow renders = louder clicks.

Inspired by [react-geiger](https://github.com/kristiandupont/react-geiger) for web.

## Why?

Visual profiling tools require active attention. Geiger clicks let you *hear* performance issues while using your app normally. When the clicking gets intense, you know something's wrong.

## Installation

```bash
npm install react-native-geiger expo-av
# or
yarn add react-native-geiger expo-av
# or
pnpm add react-native-geiger expo-av
```

### Expo
Already set up — `expo-av` is an Expo module.

### Bare React Native 0.76+
```bash
npx expo install expo-av
npx pod-install # iOS only
```

## Usage

### Basic — Wrap Your App

```tsx
import { Geiger } from 'react-native-geiger';

export default function App() {
  return (
    <Geiger>
      <YourApp />
    </Geiger>
  );
}
```

### Track Specific Components

```tsx
<Geiger renderTimeThreshold={8}>
  <ExpensiveList />
</Geiger>
```

### With Callbacks

```tsx
<Geiger 
  onSlowRender={(info) => {
    console.log(`Slow render in ${info.id}: ${info.actualDuration}ms`);
    analytics.track('slow_render', info);
  }}
>
  <App />
</Geiger>
```

### Using the Hook

For manual tracking when you can't use the wrapper:

```tsx
import { useGeiger } from 'react-native-geiger';

function MyComponent() {
  const { trackRender, click } = useGeiger({ renderTimeThreshold: 8 });
  
  // Manual tracking
  useEffect(() => {
    const start = performance.now();
    expensiveOperation();
    trackRender('MyComponent', 'update', performance.now() - start);
  }, [dependency]);
  
  // Manual click for debugging
  const handlePress = () => {
    click(0.8); // Play click at 80% intensity
  };

  return <View>...</View>;
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `profilerId` | `string` | `'geiger'` | ID passed to React.Profiler |
| `renderTimeThreshold` | `number` | `16` | Threshold in ms (16 = one frame at 60fps) |
| `phaseOption` | `'mount' \| 'update' \| 'both'` | `'both'` | Which phases to track |
| `enabled` | `boolean` | `__DEV__` | Enable/disable (auto-disabled in production) |
| `volume` | `number` | `0.5` | Click volume (0-1) |
| `customSound` | `AVPlaybackSource` | built-in click | Custom sound file |
| `onSlowRender` | `(info) => void` | - | Callback on each slow render |
| `haptic` | `boolean \| 'light' \| 'medium' \| 'heavy'` | `false` | Enable haptic feedback (requires expo-haptics) |

## Custom Sounds

```tsx
// Local asset
<Geiger customSound={require('./assets/click.mp3')}>

// Remote URL
<Geiger customSound={{ uri: 'https://example.com/click.wav' }}>
```

## Haptic Feedback

Add physical feedback alongside audio:

```bash
npm install expo-haptics
```

```tsx
// Auto-scale intensity based on render time
<Geiger haptic>
  <App />
</Geiger>

// Fixed intensity
<Geiger haptic="heavy">
  <App />
</Geiger>

// Haptic only (no sound)
<Geiger haptic volume={0}>
  <App />
</Geiger>
```

Haptic intensity scales with render slowness:
- `light` — 1-2x threshold
- `medium` — 2-4x threshold  
- `heavy` — 4x+ threshold

## Performance Tips

The component uses React.Profiler which is **disabled in production builds** by default. Set `enabled={false}` explicitly if you want to ensure no profiling overhead.

Clicks are throttled to max 10 per second to prevent audio overload during rapid re-renders.

## Recommendations

| Threshold | Use Case |
|-----------|----------|
| `8ms` | High-performance apps (120fps displays) |
| `16ms` | Standard 60fps apps |
| `32ms` | Lenient — only catch really slow renders |
| `50ms` | Very lenient |

Start with default `16ms` and adjust based on your app's needs.

## Development Mode Only

By default, Geiger only runs in `__DEV__` mode. In production builds:
1. React.Profiler is disabled by React itself
2. The `enabled` prop defaults to `false`

No performance impact in production.

## Credits

- [kristiandupont/react-geiger](https://github.com/kristiandupont/react-geiger) — original web implementation
- Inspired by the [Chernobyl series](https://en.wikipedia.org/wiki/Chernobyl_(miniseries)) line: "Not great, not terrible"

## License

MIT
