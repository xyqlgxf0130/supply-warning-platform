import { ElLoading } from "element-plus";

const defWidth = 1920 //设计图宽度
export function pxToRef(size: number) {
    const clientWidth =
        window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
    if (!clientWidth) {
        return
    }
    let fontSize = clientWidth / defWidth
    return size * fontSize
}

function getCoordinates(startArc: any, endArc: any) {
    const posi = [Math.sin(startArc), -Math.cos(startArc), Math.sin(endArc), -Math.cos(endArc)]
    const dx = posi[2] - posi[0]
    const dy = posi[3] - posi[1]

    return getLocation(dx, dy)
}

function getLocation(dx: any, dy: any) {
    const tanV = dx / dy
    const directSign = Math.abs(tanV) < 1
    const t = directSign ? tanV : 1 / tanV

    const sign1 = t > 0 ? 1 : -1
    const sign2 = dx > 0 ? 1 : -1
    const sign = directSign ? sign1 * sign2 : sign2

    const group1 = [0.5 - (sign * t) / 2, 0.5 + (sign * t) / 2]
    const group2 = sign > 0 ? [0, 1] : [1, 0]
    const group = [...group1, ...group2]
    const keys = directSign ? ['x', 'x2', 'y', 'y2'] : ['y', 'y2', 'x', 'x2']

    let res = {} as any
    keys.forEach((k, idx) => {
        res[k] = group[idx]
    })
    return res
}

export function setGradientColorInItemSyle(datas: any, colorlist: any, startAlpha: any, endAlpha: any) {
    for (let i = 0; i < datas.length; i++) {
        const color = colorlist[i]
        const startArc = datas[i]._startArc
        const endArc = datas[i]._endArc
        // 这里计算了 线性渐变的起止方向
        const coordinates = getCoordinates(startArc, endArc)
        datas[i].itemStyle = {
            color: {
                ...coordinates,
                type: 'linear',
                global: false,
                // 这里给了 线性渐变的起止颜色
                colorStops: [
                    {
                        offset: 0,
                        color: `rgba(${color.r}, ${color.g}, ${color.b}, ${startAlpha})`,
                    },
                    {
                        offset: 1,
                        color: `rgba(${color.r}, ${color.g}, ${color.b}, ${endAlpha})`,
                    },
                ],
            },
        }
    }
    return datas
}

export function iframeBlank(path: string) {
    window.open(path, 'newwindow', 'height=600,width=800,top=60,left=60,toolbar=no,menubar=no,location=no, status=no')
    // const link = document.createElement('a');
    // link.href = path;
    // link.target = '_blank';
    // link.style.display = 'none';
    // document.body.appendChild(link);
    // link.click();
    // document.body.removeChild(link);
}

export function throttle(fn, wait = 2000) {
    let inThrottle = false
    return function (...args) {
        if (inThrottle) return
        inThrottle = true
        fn.apply(this, args)
        setTimeout(() => { inThrottle = false }, wait)
    }
}