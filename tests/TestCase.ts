import type { Application } from '@orieljs/framework'

/** Like Laravel's CreatesApplication: boots the real app in the testing environment. */
export async function createApplication(): Promise<Application> {
  process.env.APP_ENV ??= 'testing'
  const { default: app } = await import('../bootstrap/app')
  return app
}
