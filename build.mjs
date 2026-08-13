import { mkdir, rm } from 'node:fs/promises'
import { FRAME_COUNT } from './src/progression.js'

const pluginId = 'dsh-huadong-bianzuqi'
const outDir = new URL('./lib/', import.meta.url)

process.env.NODE_ENV = 'production'

async function webpDataUrl(path) {
  const bytes = await Bun.file(path).arrayBuffer()
  return `data:image/webp;base64,${Buffer.from(bytes).toString('base64')}`
}

const frames = await Promise.all(Array.from({ length: FRAME_COUNT }, (_, index) =>
  webpDataUrl(`./frames/frame-${String(index).padStart(3, '0')}.webp`)))

await rm(outDir, { recursive: true, force: true })
await mkdir(outDir, { recursive: true })

const host = await Bun.build({
  entrypoints: ['./src/index.js'],
  outdir: './lib',
  target: 'node',
  format: 'esm',
  minify: true,
})

if (!host.success) {
  for (const log of host.logs) console.error(log)
  process.exitCode = 1
} else {
  const client = await Bun.build({
    entrypoints: ['./src/client.jsx'],
    target: 'browser',
    format: 'cjs',
    external: ['react'],
    jsx: {
      runtime: 'classic',
      factory: 'React.createElement',
      fragment: 'React.Fragment',
    },
    define: {
      __HBZ_FRAMES__: JSON.stringify(frames),
    },
    minify: true,
    write: false,
  })

  if (!client.success || client.outputs.length !== 1) {
    for (const log of client.logs) console.error(log)
    process.exitCode = 1
  } else {
    const code = await client.outputs[0].text()
    const externalModules = [...code.matchAll(/\brequire\("([^"]+)"\)/g)]
      .map(match => match[1])
    const unsupported = externalModules.filter(id => id !== 'react')
    if (unsupported.length > 0) {
      throw new Error(`Unsupported Harness client modules: ${[...new Set(unsupported)].join(', ')}`)
    }
    const embeddedFrameCount = code.match(/data:image\/webp;base64,/g)?.length ?? 0
    if (embeddedFrameCount !== FRAME_COUNT) {
      throw new Error(`Expected ${FRAME_COUNT} embedded portrait frames, found ${embeddedFrameCount}`)
    }
    const wrapped = [
      `window.__ModuleLoader__.load({ id: ${JSON.stringify(pluginId)}, factory: (require) => {`,
      'var module = { exports: {} }; var exports = module.exports;',
      code,
      'return module.exports; } });',
      '',
    ].join('\n')
    await Bun.write(new URL('./client.js', outDir), wrapped)
  }
}
