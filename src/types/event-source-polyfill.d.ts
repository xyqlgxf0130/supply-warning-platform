declare module 'event-source-polyfill' {
    export interface EventSourcePolyfillInit extends EventSourceInit {
        headers?: Record<string, string>
    }

    export class EventSourcePolyfill extends EventSource {
        constructor(url: string, eventSourceInitDict?: EventSourcePolyfillInit)
    }

    export const NativeEventSource: typeof EventSource | undefined
}

