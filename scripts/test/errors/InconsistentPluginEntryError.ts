export class InconsistentPluginEntryError extends Error {

  static {
    Object.defineProperty(this.prototype, 'name', {
      configurable: true,
      value: 'InconsistentPluginEntryError',
      writable: true,
    })
  }

  public constructor(message: string, options: { cause: Error; }) {
    super(message, options)
  }

}
