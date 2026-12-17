export class InconsistentPluginPrefixError extends Error {

  static {
    Object.defineProperty(this.prototype, 'name', {
      configurable: true,
      value: 'InconsistentPluginPrefixError',
      writable: true,
    })
  }

  public constructor(message: string, options?: ErrorOptions) {
    super(message, options)
  }

}
