import { ESLint } from 'eslint'
import { describe, expect, it } from 'vitest'

// The lint rule against HTML sinks in src/ (#144).
const lint = async (code: string) => {
  const [result] = await new ESLint().lintText(code, { filePath: 'src/ui/example.ts' })
  return result.messages.filter((m) => m.ruleId === 'no-restricted-properties').length
}

describe('HTML sinks in src/', () => {
  it.each([
    ['innerHTML', 'const el = document.createElement("div")\nel.innerHTML = "<b>x</b>"\n'],
    ['outerHTML', 'const el = document.createElement("div")\nel.outerHTML = "<b>x</b>"\n'],
    ['insertAdjacentHTML', 'const el = document.createElement("div")\nel.insertAdjacentHTML("beforeend", "<b>x</b>")\n'],
    ['document.write', 'document.write("<b>x</b>")\n'],
    ['document.writeln', 'document.writeln("<b>x</b>")\n'],
    ['a computed innerHTML', 'const el = document.createElement("div")\nel["innerHTML"] = "<b>x</b>"\n'],
  ])('%s is a lint error', async (_, code) => {
    expect(await lint(code)).toBe(1)
  }, 30_000)

  it('textContent is allowed', async () => {
    expect(await lint('const el = document.createElement("div")\nel.textContent = "<b>x</b>"\n')).toBe(0)
  }, 30_000)
})
