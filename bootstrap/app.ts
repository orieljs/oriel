import { dirname } from 'node:path'
import { Application } from '@orieljs/framework'
import providers from './providers'

const app = await Application.configure({ basePath: dirname(import.meta.dirname) })
  .withProviders(providers)
  .create()

export default app
