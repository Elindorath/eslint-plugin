/**
 * TODO: fix it when this plugin expose typings
 */
// @ts-expect-error: TS7016 because this plugin doesn't expose typings
import listenersPlugin from 'eslint-plugin-listeners'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const listenersReactNativeConfig: FixedLinterConfig = {
  plugins: {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- Caused by the absence of types.
    listeners: listenersPlugin,
  },

  // OFF as React Native's `addEventListener` returns a subscription, removed by its `remove()` method
  rules: {
    'listeners/matching-remove-event-listener': [OFF],
    'listeners/no-inline-function-event-listener': [OFF],
    'listeners/no-missing-remove-event-listener': [OFF],
  },
}
