import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import globals from 'globals'

/** DOM sinks that parse a string as HTML. The UI builds elements and sets `textContent` instead (#144). */
const htmlSinks = ['innerHTML', 'outerHTML', 'insertAdjacentHTML'].map((property) => ({
  property,
  message: 'Parses a string as HTML. Build elements and set textContent instead.',
}))

export default tseslint.config(
  { ignores: ['node_modules/', '.factory-tmp/', 'coverage/', 'dist/', 'test-results/', 'playwright-report/'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { languageOptions: { globals: { ...globals.node, ...globals.browser } } },
  {
    files: ['src/**'],
    rules: {
      'no-restricted-properties': ['error',
        ...htmlSinks,
        { object: 'document', property: 'write', message: 'Parses a string as HTML. Build elements instead.' },
        { object: 'document', property: 'writeln', message: 'Parses a string as HTML. Build elements instead.' },
      ],
    },
  },
)
