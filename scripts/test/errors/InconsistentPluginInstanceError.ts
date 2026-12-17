export class InconsistentPluginInstanceError extends Error {

  static {
    Object.defineProperty(this.prototype, 'name', {
      configurable: true,
      value: 'InconsistentPluginInstanceError',
      writable: true,
    })
  }

  public constructor(message: string, options?: ErrorOptions) {
    super(message, options)
  }

}
