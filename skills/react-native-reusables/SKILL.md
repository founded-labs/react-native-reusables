---
name: react-native-reusables
description: Build and customize React Native screens with React Native Reusables components. Use when setting up React Native Reusables, adding components through its CLI, or working on its Nativewind or Uniwind components, themes, and portals.
---

# React Native Reusables

React Native Reusables provides component source code that is copied into the
consumer's project. Import components from that project's configured aliases,
not from an assumed `react-native-reusables` runtime package. The components use
React Native primitives and, where needed, `@rn-primitives/*` for behavior.

## Inspect the project first

- Check `package.json`, `components.json`, path aliases, and existing UI files.
  Follow the project's package manager and component locations; `@/components/ui`
  is a common alias, not a required path.
- Determine whether the app uses Nativewind or Uniwind. Keep its existing styling
  library and use the matching component implementation; their interop and theme
  configuration differ.
- Read the installed component source before assuming its props or exports match
  shadcn/ui. React Native Reusables shares its design approach, not every web API.

## Set up and add components

For a new Expo app, the CLI can scaffold a project:

```sh
npx @react-native-reusables/cli@latest init
```

For an existing app, follow the [installation guide](https://reactnativereusables.com/docs/installation)
and its manual setup instructions instead of scaffolding over the app. Inspect
its styling configuration, global CSS, aliases, and `components.json` first.

Add only the components needed for the task:

```sh
npx @react-native-reusables/cli@latest add button input
```

Use the equivalent runner for the project's package manager, such as `pnpm dlx`
or `bunx --bun`. The CLI detects the styling library; if detection is ambiguous,
`add --styling-library nativewind` or `add --styling-library uniwind` selects it
explicitly. Review existing local customizations before using `--overwrite`.

To diagnose setup problems:

```sh
npx @react-native-reusables/cli@latest doctor
```

See the [CLI reference](https://reactnativereusables.com/docs/cli) for options.

## Compose native components

Use React Native `View` for layout, `onPress` for press actions, and
`onChangeText` for text input. Avoid introducing DOM elements or browser-only
event handlers into shared native screens.

Use the local Reusables `Text` inside buttons and other components that provide
`TextClassContext`. React Native does not inherit text styles from a parent view;
the Reusables `Text` consumes that context for variant colors and typography.

```tsx
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export function SaveButton({ onSave }: { onSave: () => void }) {
  return (
    <Button variant="outline" onPress={onSave}>
      <Text>Save changes</Text>
    </Button>
  );
}
```

Use the local `Icon` wrapper for Lucide icons when applying utility classes. It
handles styling-library interop and text context; do not assume every third-party
native component accepts `className` directly.

For compound components such as Dialog or Select, follow the component's
documented composition and exports. Use `asChild` only on components that support
it, such as `DialogTrigger`, to compose a trigger with a local Button. Preserve
the primitive's accessibility props and event handlers.

## Theme and overlay behavior

- Use semantic classes such as `bg-background`, `text-foreground`,
  `bg-primary`, and `text-primary-foreground`, keeping foreground/background
  token pairs together. Reuse the project's `cn` helper for class merging.
- Follow the project's existing light/dark theme setup and styling library.
  Consult the [customization guide](https://reactnativereusables.com/docs/customization)
  before changing CSS variables or navigation theme values.
- Portal-based overlays need a `PortalHost` from `@rn-primitives/portal` in the
  root layout, inside the relevant providers and after the app content. Check
  for an existing host before adding one. For missing overlay content, inspect
  host placement and any named portal configuration.
- Preserve platform-specific branches in copied components. Web focus and hover
  behavior do not automatically translate to native platforms.

## Find authoritative examples

Use the [component documentation](https://reactnativereusables.com/docs) for
installation dependencies, composition, and examples rather than guessing from
the similarly named shadcn/ui component.

When working in the React Native Reusables repository itself, component sources
are under `packages/registry/src/nativewind/components/ui` and
`packages/registry/src/uniwind/components/ui`. Shared examples are under
`packages/registry/src/examples`, and documentation is under
`apps/docs/content/docs`. Check both styling implementations when changing shared
behavior, and keep examples and component documentation aligned with API changes.
