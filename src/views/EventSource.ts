const eventSourceUrl: string = 'https://chtest.woyeepay.com/estateSse/sse/sseEvent/meilin'
class AsyncEventSource {
  public setCallback: (data: { type: string; msg: any }) => void
  public eventSource: null | EventSource

  constructor(setCallback: (data: { type: string; msg: any }) => void) {
    this.setCallback = setCallback
    this.eventSource = null
    this.initEventSource()
  }

  initEventSource() {
    let _this = this
    if ('EventSource' in window) {
      //实例化EventSource
      this.eventSource = new EventSource(eventSourceUrl)
      console.log('EventSource', this.eventSource)

      //EventSource打开
      this.eventSource.onopen = function () {
        console.log('EventSource连接成功', eventSourceUrl)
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

      //EventSource关闭
      this.eventSource.close = function () {
        console.log('EventSource连接断开', eventSourceUrl)
      }

      //EventSource错误
      this.eventSource.onerror = function (error) {
        // 监听错误
        console.log('EventSource连接错误', error)
        this.close()
      }
    } else {
      throw new Error('当前浏览器不支持EventSource对象')
    }
  }

  //关闭eventSource
  close() {
    this.eventSource?.close()
    this.eventSource = null
    this.setCallback = () => { }
  }
}

export default AsyncEventSource
