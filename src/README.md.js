import { describe, it, before } from 'node:test'
import assert from 'node:assert/strict'
import { DocsParser } from '@nan0web/test'
import '@nan0web/test/jsdom'
import DBFS from '@nan0web/db-fs'

import { toSvg, toElement } from './index.js'
import { BsBank2, BsStar } from './sets/bs.js'
import { IbLogo } from './sets/ib.js'
import { iconChar } from './adapters/cli.js'

describe('@nan0web/icons', () => {
	it('How to render SVG string?', () => {
		const svg = toSvg(BsBank2)
		assert.ok(svg.startsWith('<svg'))
		assert.ok(svg.includes('viewBox="0 0 16 16"'))
	})

	it('How to render SVG element?', () => {
		const el = toElement(BsStar)
		assert.equal(el.localName, 'svg')
		assert.equal(el.getAttribute('viewBox'), '0 0 16 16')
	})

	it('How to use with custom sets?', () => {
		const svg = toSvg(IbLogo, { size: 32 })
		assert.ok(svg.includes('width="32"'))
		assert.ok(svg.includes('height="32"'))
	})

	it('How to use in CLI?', () => {
		// BsBank2 now has _name: "BsBank2" after fix
		assert.equal(iconChar(BsBank2), '🏦')
		assert.equal(iconChar({ tag: 'svg' }, '●'), '●')
	})

	it('How to use with DBFS?', async () => {
		const fs = new DBFS({ root: '.temp' })
		// Use loadTXT/saveTXT for simple strings if loaders are not configured for .md in mock
		// Or just rely on default behavior of save/load
		await fs.saveDocument('test.txt', 'icon: 🏦')
		const content = await fs.loadDocument('test.txt')
		assert.ok(content.includes('🏦'))
	})
})

export const markdown = new DocsParser().decode(describe)
