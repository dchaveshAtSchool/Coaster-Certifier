import { describe, test, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const SRC = resolve(import.meta.dirname, "../src");
const SOURCE_FILE = /\.(svelte|ts|js|css)$/;

/** Todos los archivos de código de `src/`, recorriendo las carpetas. */
function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const full = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return SOURCE_FILE.test(entry.name) ? [full] : [];
  });
}

describe("Estilo del código fuente (pulido)", () => {
  test("ningún archivo de src/ tiene dos líneas en blanco seguidas", () => {
    const offenders = sourceFiles(SRC)
      .filter(file => /\n[ \t]*\n[ \t]*\n/.test(readFileSync(file, "utf8")))
      .map(file => relative(SRC, file));

    expect(offenders).toEqual([]);
  });
});
