# Personal CV portal room

The homepage and `/home` now open Caide's four-path mirror carousel. The existing PrismPaper background and theme tokens remain the visual foundation. Design reference: https://www.figma.com/design/QmlcAIQMuQ9AjgKcUfLmXi (frame `1:257`).

## Routes

| Path | Destination |
| --- | --- |
| Waitering | `/experience/waitering` |
| Management | `/experience/management` |
| Programming | `/projects` |
| More About Caide | `/about` |
| Selfware introduction | `/selfware` |
| Existing Selfware application hub | `/character-portal` |
| Printable CV | `/cv` |
| Public contact links | `/contact` |

The existing `/waitering` operational application remains separate from the public CV page. Contact currently links to GitHub; no private email or phone number is published. Experience copy is qualitative, with no invented results or proficiency scores. Review the CV and interests before merging.

## Implementation

`PortalRoom` uses native CSS perspective and a continuous circular orbit. Mirrors have layered reflective-looking gradients; they do not render real-time scene reflections. Right-button drag and horizontal touch gestures are scoped to `InteractionLayer/OrbitSurface`. Arrow controls, keyboard navigation and Simple view provide alternative navigation. Reduced-motion preferences disable interpolation and default to Simple view. Selection and view preference persist for the browser session.

Entering the selected mirror plays a short transition before routing to its content page. Escape cancels that transition. These destination pages are the first content implementation; elaborate nested rooms and free movement are future work.

Shared navigation remains in `ShellControls` and `PageShell`. Public pages do not mount account controls. The existing Selfware application retains its auth and internal hub. The chamber-floor SVG is stored locally under `public/portal`.

## Validation

```sh
npm ci
npm run test:portal
npm run lint
npm run build
npm run dev
```

Use the existing project's Supabase environment configuration for a complete application build/run. Automated checks cover orbit wrapping, selection restoration, right drag, pointer cancellation, horizontal versus vertical touch gestures, accidental-click suppression, keyboard controls, Escape, route entry/failure, Simple view and reduced motion. DOM tests do not verify CSS rendering or real device gesture behavior.

Production build and lint passed in the implementation environment. Build used dummy Supabase configuration, so authenticated/backend behavior was not exercised. Browser visual review was blocked by unavailable local browser binaries and inaccessible local preview networking.

## Before merging: browser review

- Compare the room against the Figma frame at desktop size; check the original pastel background, mirror framing and clipping.
- Rotate in both directions with right-button drag; click adjacent mirrors and enter each path.
- Navigate entirely by keyboard and check visible focus; test Escape during entry.
- Test mobile horizontal swipes and vertical scrolling on a real touch device.
- Enable reduced motion and verify Simple view and immediate entry.
- Print the CV and inspect page breaks and legibility.
- Check the existing Selfware hub and operational routes using the normal backend configuration.

No domain purchase is needed for local development or reviewing this branch.
