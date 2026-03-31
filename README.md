# VoltFlow Atelier

VoltFlow Atelier is the premium redesign fork of the original VoltFlow mobile concept. It keeps the same seeded EV-charging product logic, but upgrades the visual system, hierarchy, navigation, and screen composition to feel more like a flagship mobility app than a functional prototype.

## Folder

`C:\Projects\EVChargingMobileApp\voltflow-mobile-luxe`

## Local preview

Live Expo web preview:

```bash
npm run web:local
```

Static exported preview on port 8090:

```bash
npm run export:web
npm run preview:web
```

Open:

- `http://localhost:8090`
- `http://127.0.0.1:8090`

## What changed

- New premium design system with warmer surfaces, stronger type hierarchy, and more dimensional cards
- Floating bottom navigation with a more polished native feel
- Reworked Discover, Trips, Session, Support, Profile, Payments, and completion flows
- Separate local persistence key so this build does not share app state with the first cut

## Best usage

- Keep the original `voltflow-mobile` folder as the first baseline
- Use this `voltflow-mobile-luxe` folder as the premium direction
- If this is the direction you prefer, we can continue iterating here and treat it as the main product version
