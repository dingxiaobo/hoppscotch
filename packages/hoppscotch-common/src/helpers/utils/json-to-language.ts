import type { InterfaceLanguage } from "./interfaceLanguages"

async function jsonToLanguage(
  targetLanguage: InterfaceLanguage,
  jsonString: string
) {
  // quicktype-core is large; load it only when the user actually requests a
  // generated interface/schema.
  const { quicktype, InputData, jsonInputForTargetLanguage } = await import(
    "quicktype-core"
  )

  const jsonInput = jsonInputForTargetLanguage(targetLanguage)

  await jsonInput.addSource({
    name: "JSONSchema",
    samples: [jsonString],
  })

  const inputData = new InputData()
  inputData.addInput(jsonInput)

  return await quicktype({
    inputData,
    lang: targetLanguage,
    rendererOptions: {
      "just-types": true,
    },
  })
}

export default jsonToLanguage
