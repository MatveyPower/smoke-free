import { cp, rm, copyFile } from 'node:fs/promises'
// GitHub Pages serves the root of main. Only replace generated files.
await rm('pages-assets', { recursive: true, force: true })
await cp('dist/pages-assets', 'pages-assets', { recursive: true })
await copyFile('dist/index.html', 'index.html')
