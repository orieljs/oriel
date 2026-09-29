import { expect, test } from 'vitest'
import { TestCase } from '../TestCase'

const t = TestCase.boot()

test('the home page shows the welcome view', async () => {
  const response = await t.get('/')
  response.assertOk().assertViewIs('welcome').assertSee('Oriel').assertSee('Documentation')
  const html = String(response.getContent())
  expect(html).toContain('<meta name="viewport"')
  expect(html).not.toMatch(/box-shadow|@import|fonts\.googleapis/)
})
