<script lang="ts">
  import { CircleHelp, BookOpen, Route, Keyboard } from "lucide-svelte";
  import ActionMenu from "../ui/ActionMenu.svelte";
  import type { PopoverSide } from "../../lib/ui/popover-place";

  /** El botón (?) del lienzo: toda la ayuda en un solo lugar. */
  interface Props {
    onGuide: () => void;
    onTour: () => void;
    onShortcuts: () => void;
    /** Hacia dónde abre: arriba desde la esquina de abajo; abajo desde la columna del teléfono, bajo «Vista». */
    side?: PopoverSide;
  }

  let { onGuide, onTour, onShortcuts, side = "above" }: Props = $props();

  let items = $derived([
    { id: "guide", label: "Guía", icon: BookOpen, onSelect: onGuide },
    { id: "tour", label: "Recorrido guiado", icon: Route, onSelect: onTour },
    { id: "shortcuts", label: "Atajos de teclado", icon: Keyboard, onSelect: onShortcuts }
  ]);
</script>

<ActionMenu label="Ayuda" icon={CircleHelp} {items} appearance="round" {side} align="end" tour="help" />
