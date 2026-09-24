import { ClosureKernel, config, ServiceProvider } from '@orieljs/framework'
import { HttpKernel } from '@orieljs/framework/contracts'

export class AppServiceProvider extends ServiceProvider {
  override register(): void {
    // Until the router lands (Wave 1), the home page is served by a closure kernel.
    this.app.singleton(HttpKernel, () => new ClosureKernel().on('GET', '/', () => `Welcome to ${config('app.name')}`))
  }

  override boot(): void {}
}
