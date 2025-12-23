import { EventSourcePolyfill } from 'event-source-polyfill'

const eventSourceUrl: string = 'https://chtest.woyeepay.com/aiStreetSse/sse/sseEvent'
type EventSourceClient = EventSource | EventSourcePolyfill

class AsyncEventSource {
  public setCallback: (data: { type: string; msg: any }) => void
  public eventSource: null | EventSourceClient
  private isReconnecting: boolean = false

  constructor(setCallback: (data: { type: string; msg: any }) => void) {
    this.setCallback = setCallback
    this.eventSource = null
    this.isReconnecting = false
    this.initEventSource()
  }

  initEventSource() {
    let _this = this
    if ('EventSource' in window) {
      const token = sessionStorage.getItem('token') || ''
      const headers: Record<string, string> = {}
      if (token) headers.Authorization = token

      // 使用 polyfill 以便附带自定义请求头传递 token
      this.eventSource = new EventSourcePolyfill(eventSourceUrl, {
        headers,
        // 增加心跳超时时间，默认是 45000ms (45秒)
        // 设置为 120000ms (2分钟)，避免频繁重连
        heartbeatTimeout: 3600000,
        // 可选：配置连接超时
        // connectionTimeout: 5000,
      })
      console.log('EventSource', this.eventSource)

      //EventSource打开
      this.eventSource.onopen = function () {
        console.log('EventSource连接成功', eventSourceUrl)
        _this.isReconnecting = false
      }

      //EventSource接收到新消息
      this.eventSource.onmessage = function (event) {
        console.log('EventSource的event', event)
        try {
          if (event.data && typeof event.data === 'string') {
            console.log('EventSource的data', JSON.parse(event.data))
            let data = JSON.parse(event.data)
            //业务逻辑回调
            if (typeof _this.setCallback === 'function') {
              _this.setCallback(data)
            }
          }
        } catch (error) {
          console.log('EventSource初始化异常', error)
        }
      }

      //EventSource错误
      this.eventSource.onerror = function (error) {
        // 监听错误
        // 注意：event-source-polyfill 会在连接空闲时自动重连
        // "No activity within 45000 milliseconds" 是正常的重连提示，不需要关闭连接
        const readyState = _this.eventSource?.readyState
        if (readyState === EventSource.CLOSED && !_this.isReconnecting) {
          // 连接已关闭，尝试重新初始化
          console.log('EventSource连接已关闭，尝试重新连接', error)
          _this.isReconnecting = true
          setTimeout(() => {
            if (_this.eventSource?.readyState === EventSource.CLOSED && _this.isReconnecting) {
              _this.eventSource = null
              _this.initEventSource()
              _this.isReconnecting = false
            }
          }, 3000)
        } else if (readyState === EventSource.OPEN) {
          // 连接已恢复
          _this.isReconnecting = false
          console.log('EventSource连接已恢复')
        } else {
          // 连接中或正在重连，只记录日志
          console.log('EventSource连接状态变化', { readyState, error })
        }
      }
    } else {
      throw new Error('当前浏览器不支持EventSource对象')
    }
  }

  //关闭eventSource
  close() {
    console.log('EventSource连接断开', eventSourceUrl)
    this.eventSource?.close()
    this.eventSource = null
    this.setCallback = () => { }
  }
}

export default AsyncEventSource
