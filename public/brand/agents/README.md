# Homepage agent loop

`innflow-agent-seamless-loop.riv` is the supplied Rive export. Its artboard is
`Innflow Agent Seamless Loop`, its timeline is `Agent Seamless Loop`, and its
state machine is `Agent Loop Controller` (no inputs).

The JPEG from the original MP4 stays visible behind the canvas while loading,
on load failure, and for reduced motion.

The WASM files are copied from `@rive-app/webgl2` 2.44.0, used by the pinned
`@rive-app/react-webgl2` 4.36.0 dependency. When upgrading the runtime, replace
both WASM files with the versions from the installed package and update the
URLs in `agent-loop-rive.tsx`. These binaries use the accompanying MIT license.

# Pricing agent icons

`pricing/` holds the six agent characters shown around the Innflow icon above
the pricing heading (`src/components/pricing-agent-icons.tsx`).

- `<name>-agent.riv`: each agent's signed build from the Rive agent-family
  project (artboard `<Name> Agent`, state machine `Agent States`, view model
  colors `faceColor` and `rimColor`). Rebuild with `rive <folder> --publish`
  and copy from its `build/` folder when an agent changes.
- `<name>-tile.webp`: the colored tile behind each agent, exported from the
  Agent_icons Figma components without the character.
- `<name>-still.webp`: the Rive agent at rest on its tile, shown before the
  Rive file loads and for reduced motion.
- `innflow-icon.webp`: the Innflow icon from the pricing Figma proposal.

The public WebGL2 runtime does not draw the agents' feathered layers (soft
rounded edge, highlight, contact shadow), so the site shows them without those.
