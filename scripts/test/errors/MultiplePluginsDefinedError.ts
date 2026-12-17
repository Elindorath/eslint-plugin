export class MultiplePluginsDefinedError extends Error {

  static {
    Object.defineProperty(this.prototype, 'name', {
      configurable: true,
      value: 'MultiplePluginsDefinedError',
      writable: true,
    })
  }

  public constructor(message: string, options?: ErrorOptions) {
    super(message, options)
  }

}
