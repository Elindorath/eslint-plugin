export class InvalidPluginEntryError extends Error {

  static {
    Object.defineProperty(this.prototype, 'name', {
      configurable: true,
      value: 'InvalidPluginEntryError',
      writable: true,
    })
  }

  public constructor(message: string, options: { cause: Error; }) {
    super(message, options)
  }

}
