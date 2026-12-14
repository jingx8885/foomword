import ts from 'typescript'

export function includeExample(content: string, path: string) {
  const javascript = ts.transpileModule(content, {
    compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext },
  }).outputText
  const source = ts.createSourceFile('word.js', javascript, ts.ScriptTarget.ESNext)
  const entry = source.statements.find(ts.isExportAssignment)?.expression
  if (!entry || !ts.isObjectLiteralExpression(entry)) throw new Error(`${path} must export a default word object`)
  const property = entry.properties.find(item => item.name?.getText(source) === 'demo')
  if (!property || !ts.isPropertyAssignment(property) ||
    !(ts.isArrowFunction(property.initializer) || ts.isFunctionExpression(property.initializer))) {
    throw new Error(`${path} needs a self-contained demo function`)
  }
  const implementation = property.initializer.getText(source).replace(/\n    /g, '\n')
  const run = implementation.startsWith('async') ? 'example().then(console.log)' : 'console.log(example())'
  const code = `const example = ${implementation};\n${run};`
  const offset = entry.getStart(source) + 1
  return javascript.slice(0, offset) + `source: ${JSON.stringify(code)},` + javascript.slice(offset)
}
