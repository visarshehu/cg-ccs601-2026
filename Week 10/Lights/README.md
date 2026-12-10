# Week 10 — Lights

Four self-contained Three.js demos, one per light type. Every demo uses the
same scene (a ground plane plus a sphere, cube and torus knot) so you can
compare how each light behaves, and a `lil-gui` panel to tweak the light live.
Use the mouse to orbit (OrbitControls).

| Folder        | Light                  | What to notice                                                        |
|---------------|------------------------|-----------------------------------------------------------------------|
| `Ambient`     | `AmbientLight`         | Flat, even fill from all directions. No position, no shadows.         |
| `Directional` | `DirectionalLight`     | Parallel "sun" rays from one angle; sharp scene-wide shadows.         |
| `Point`       | `PointLight`           | Radiates from a point; brightness falls off with distance/decay.      |
| `Spotlight`   | `SpotLight`            | A cone aimed at a target; `angle` and `penumbra` shape the edge.      |

## Running a demo

```bash
cd Ambient        # or Directional / Point / Spotlight
npm install
npm start          # opens a Vite dev server
```
