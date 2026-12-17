export class NoRulesFoundInPluginError extends Error {

  static {
    Object.defineProperty(this.prototype, 'name', {
      configurable: true,
      value: 'NoRulesFoundInPluginError',
      writable: true,
    })
  }

  public constructor(message: string, options?: ErrorOptions) {
    super(message, options)
  }

}
