import type * as MonacoTypes from "monaco-editor"
import { loader } from "@guolao/vue-monaco-editor"
import * as monacoApi from "monaco-editor/esm/vs/editor/editor.api"
import "monaco-editor/esm/vs/editor/editor.all.js"
import * as monacoTypescript from "monaco-editor/esm/vs/language/typescript/monaco.contribution"
import "monaco-editor/esm/vs/basic-languages/typescript/typescript.contribution"
import editorWorker from "monaco-editor/esm/vs/editor/editor.worker?worker"
import tsWorker from "monaco-editor/esm/vs/language/typescript/ts.worker?worker"

export const monaco = monacoApi as unknown as typeof MonacoTypes

let configured = false

/**
 * Configures Monaco lazily (only when the script editor is actually opened)
 * with just the TypeScript language instead of the full `monaco-editor`
 * bundle (which eagerly pulls in every language, contribution and worker).
 */
export function ensureMonacoConfigured() {
  if (configured) return
  configured = true

  ;(monacoApi.languages as unknown as Record<string, unknown>).typescript =
    monacoTypescript

  self.MonacoEnvironment = {
    getWorker(_, label) {
      if (label === "typescript") {
        return new tsWorker()
      }

      return new editorWorker()
    },
  }

  loader.config({ monaco: monaco as typeof MonacoTypes })
}
