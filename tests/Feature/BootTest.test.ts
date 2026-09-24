import { expect, test } from 'vitest'
import { createApplication } from '../TestCase'

test('the application boots and serves the home page', async () => {
  const app = await createApplication()
  const response = await app.handle(new Request('http://localhost/'))
  expect(response.status).toBe(200)
  expect(await response.text()).toBe('Welcome to Oriel')
  expect(app.environment()).toBe('testing')
})

test('unknown pages are 404', async () => {
  const app = await createApplication()
  expect((await app.handle(new Request('http://localhost/missing'))).status).toBe(404)
})
