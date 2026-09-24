import { ConfigRepository } from '@orieljs/framework/contracts'
import app from '../bootstrap/app'

// Wave 0 smoke check. Wave 1 replaces this with serve(app).
const url = new URL('/', String(app.make(ConfigRepository).get('app.url')))
const response = await app.handle(new Request(url))
console.log(response.status, await response.text())
