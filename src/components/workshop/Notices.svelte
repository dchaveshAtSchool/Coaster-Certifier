<script lang="ts">
  import type { Snippet } from "svelte";

  /**
   * Región única de avisos del taller, al costado como las notificaciones:
   * arriba a la derecha del lienzo, debajo de «Vista» y alineada con él, cerca
   * del botón del dictamen y lejos de la reproducción y la cámara (abajo). El
   * panel lateral es otra columna: no la tapa. En el teléfono va en la fila de
   * «Vista» (la franja que el encuadre deja sin pista), de borde a borde hasta
   * ese botón, y los avisos se apilan en el mismo lugar: el último queda arriba.
   * Con el medidor de fuerza g a la vista (también debajo de «Vista»), en el
   * escritorio los avisos van debajo de él. En un lienzo bajo, la región
   * termina antes de la fila de abajo (el zoom, o la reproducción cuando va de
   * borde a borde) y lo que no entra se desplaza; pero siempre cabe un aviso
   * entero, aunque pise esa fila.
   */
  let { children, belowGauge = false }: { children: Snippet; belowGauge?: boolean } = $props();
</script>

<div class="notices" class:below-gauge={belowGauge} role="region" aria-label="Avisos">
  {@render children()}
</div>

<style>
  .notices {
    /* Lo que ocupa el botón «Vista» (arriba a la derecha) con su margen: debajo, o al lado en el teléfono. */
    --side: calc(var(--space-3) + var(--canvas-control) + var(--space-2));
    /* Dónde empiezan los avisos: debajo de «Vista» (o del medidor). */
    --top: var(--side);
    /* Lo que ocupa abajo la fila del zoom con su margen (lo mismo que «Vista» arriba). */
    --bottom: var(--side);
    /* Aire alrededor de los avisos para sus sombras y su entrada, que el desplazamiento recortaría. */
    --air: var(--space-2);
    /* Lo mínimo: un aviso con su acción (unos 88 px) entero. */
    --floor: calc(96px + 2 * var(--air));

    position: absolute;
    top: var(--top);
    right: var(--space-3);
    z-index: 60;
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    width: calc(min(340px, 100% - 2 * var(--space-3)) + 2 * var(--air));
    max-height: max(var(--floor), calc(100% - var(--top) - var(--bottom) + var(--air)));
    margin: calc(-1 * var(--air));
    padding: var(--air);
    overflow: hidden auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    pointer-events: none;
  }

  /* Con avisos, la región es del puntero: su barra de desplazamiento se puede agarrar. */
  .notices:has(> :global(*)) {
    pointer-events: auto;
  }

  .notices > :global(*) {
    /* Con poco alto, la región se desplaza: los avisos no se aprietan (se cortarían sus botones). */
    flex-shrink: 0;
    pointer-events: auto;
  }

  /* Debajo del panel del medidor (`gaugePanel` en ui/renderer/hud.js: de 64 a 164 px). */
  .below-gauge {
    --top: calc(164px + var(--space-2));
  }

  /* Lienzo angosto: la reproducción va de borde a borde a 60 px del borde, con 48 de alto (`StageControls`). */
  @container stage (max-width: 700px) {
    .notices {
      --bottom: calc(60px + 48px + var(--space-2));
    }
  }

  @media (max-width: 700px) {
    .notices {
      display: grid;
      top: var(--space-3);
      left: var(--space-3);
      right: var(--side);
      width: auto;
      max-height: none;
      margin: 0;
      padding: 0;
      overflow: visible;
    }

    .notices > :global(*) {
      grid-area: 1 / 1;
    }
  }
</style>
