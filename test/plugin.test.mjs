import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const readJson = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const pkg = readJson('package.json')

test('every plugin manifest carries the package version', () => {
  for (const app of ['claude', 'codex', 'cursor']) {
    assert.equal(readJson(`plugin/.${app}-plugin/plugin.json`).version, pkg.version, app)
  }
})

test('the plugin runs this exact version of the server', () => {
  // Anthropic's plugin directory blocks a package launched without an exact version
  assert.deepEqual(readJson('plugin/.mcp.json').mcpServers.inssist.args, ['-y', `${pkg.name}@${pkg.version}`])
})
