/**
 * websocket
 */
const wsUrl = "ws://127.0.0.1:18080/abc-trans/yinQi/websocket/1"; // websocket 默认连接地址
let websocket: any; // 用于存储实例化后websocket
let isConnect = false; // 连接标识 避免重复连接
let rec: any; // 断线重连后，延迟5秒重新创建WebSocket连接  rec用来存储延迟请求的代码
let timeoutObj: any = null
let serverTimeoutObj: any = null

let messageCallback:any = null
let errorCallback:any = null


export function sendWebsocket(agentData:any, successCallback:any, errCallback:any){
    initWebSocket()
    messageCallback = successCallback
    errorCallback = errCallback
    websocketSend(agentData)
}

function websocketSend(agentData:any) {
    // 加延迟是为了尽量让ws连接状态变为OPEN   
    setTimeout(() => {
        if (websocket.readyState === websocket.OPEN) {
            console.log('agentData',agentData)
            websocket.send(JSON.stringify(agentData))
        }
        if (websocket.readyState === websocket.CLOSED) {
            errorCallback()
        }
    }, 500)
}


// 创建websocket
export function creatWebSocket() {
    try {
        websocket = new WebSocket(wsUrl);
        initWebSocket(); // 初始化websocket连接
    } catch (e) {
        console.log("尝试创建连接失败");
        reConnect(); // 如果无法连接上 webSocket 那么重新连接！可能会因为服务器重新部署，或者短暂断网等导致无法创建连接
    }
}

// 初始化websocket
function initWebSocket() {
    websocket = new WebSocket(wsUrl);

    websocket.onopen = function (e: any) {
        heartCheck()
    };

    // 接收
    websocket.onmessage = function (e: any) {
        websocketonmessage(e);
        heartCheck();
    };

    // 连接发生错误
    websocket.onerror = function () {
        console.log("WebSocket连接发生错误");
        isConnect = false; // 连接断开修改标识
        reConnect(); // 连接错误 需要重连
        errorCallback()
    };

    websocket.onclose = function (e: any) {
        websocketclose(e);
        reConnect()
    };
}

// 定义重连函数
let reConnect = () => {
    console.log("尝试重新连接");
    if (isConnect) return; // 如果已经连上就不在重连了
    rec && clearTimeout(rec);
    rec = setTimeout(function () {
        // 延迟5秒重连  避免过多次过频繁请求重连
        creatWebSocket();
    }, 5000);
};

function heartCheck() {
    let timeout = 20000;
    timeoutObj && clearTimeout(timeoutObj);
    serverTimeoutObj && clearTimeout(serverTimeoutObj);
    //console.log("===ws heartCheck===============>")
    timeoutObj = setTimeout(function () {
        //这里发送一个心跳，后端收到后，返回一个心跳消息，
        console.log('心跳监测发送');
        websocket.send('ping');
        serverTimeoutObj = setTimeout(function () {
            websocket.close();
        }, timeout);
    }, timeout);
}

// 创建连接
function websocketOpen(e: any) {
    console.log("连接成功");
}
// 数据接收
export function websocketonmessage(e: any) {
    let {
        data
    } = e;
    messageCallback(data)
}
// 关闭
function websocketclose(e: any) {
    isConnect = false; // 断开后修改标识
    errorCallback()
}