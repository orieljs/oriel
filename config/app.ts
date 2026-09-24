import { env } from '@orieljs/framework'

export default {
  name: env('APP_NAME', 'Oriel'),
  env: env('APP_ENV', 'production'),
  debug: env('APP_DEBUG', false),
  url: env('APP_URL', 'http://localhost'),
  timezone: 'UTC',
  key: env('APP_KEY'),
}
