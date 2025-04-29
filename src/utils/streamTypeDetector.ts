// utils/streamTypeDetector.js
export async function detectStreamType(url) {
    const parsedUrl = new URL(url);

    // 特征优先级判断
    const whepKeywords = ['whep', 'webrtc', 'rtc/v1', '_ice', 'sdp'];
    const flvKeywords = ['flv', '.flv', 'liveFlv', 'http-flv'];

    // 协议特征判断
    const protocolFlags = {
        isWebRTC: parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:',
        isFLV: parsedUrl.protocol === 'rtmp:' || parsedUrl.pathname.includes('.flv')
    };

    // 路径深度分析
    const pathSegments = parsedUrl.pathname.split('/').filter(Boolean);
    const lastSegment = pathSegments[pathSegments.length - 1] || '';

    // WHEP 特征检查
    const whepIndicators = {
        hasWhepPath: pathSegments.some(seg => seg.toLowerCase() === 'whep'),
        hasWebRTCParam: parsedUrl.searchParams.has('webrtc') || parsedUrl.searchParams.has('whep'),
        sdpExtension: lastSegment.endsWith('.sdp')
    };

    // FLV 特征检查
    const flvIndicators = {
        explicitFlvParam: parsedUrl.searchParams.has('flv'),
        flvExtension: lastSegment.endsWith('.flv'),
        rtmpProtocol: parsedUrl.protocol === 'rtmp:'
    };

    // 综合评分机制
    let whepScore = 0;
    let flvScore = 0;

    // WHEP 评分
    whepScore += whepIndicators.hasWhepPath ? 2 : 0;
    whepScore += whepIndicators.hasWebRTCParam ? 1 : 0;
    whepScore += whepIndicators.sdpExtension ? 3 : 0;
    whepScore += protocolFlags.isWebRTC ? 1 : 0;

    // FLV 评分
    flvScore += flvIndicators.explicitFlvParam ? 2 : 0;
    flvScore += flvIndicators.flvExtension ? 3 : 0;
    flvScore += flvIndicators.rtmpProtocol ? 2 : 0;

    // 决策逻辑
    if (whepScore >= 5 || flvScore >= 5) {
        return whepScore > flvScore ? 'whep' : 'flv';
    }

    // 备用检查：MIME 类型探测（需要发起 HEAD 请求）
    const mimeType = await detectMimeType(url); // 需要实现
    if (mimeType.includes('sdp')) return 'whep';
    if (mimeType.includes('flv')) return 'flv';

    // 最终回退策略
    return whepScore > flvScore ? 'whep' : 'flv';
}

async function detectMimeType(url) {
    try {
        const response = await fetch(url, { method: 'HEAD' });
        return response.headers.get('Content-Type') || '';
    } catch {
        return '';
    }
}
