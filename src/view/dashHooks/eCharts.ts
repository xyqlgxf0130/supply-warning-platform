import {
    canteenQuery, mchPayQuery, shopQuery
} from '@/api/base/dash'
import { EChartsOption, number } from 'echarts'
import {
    eChartsFace,
    canteenLogFace
} from './interface/EChartsFace'
import dayjs from 'dayjs'

export function canteenLogData(dayNum = '7'): Promise<EChartsOption> {
    return new Promise(async (resolve) => {
        const canteenData: any = await canteenQuery({ dayNum })
        // 获取所有不重复的日期
        var uniqueDates = Array.from(new Set(canteenData.map((item: any) => item.transDate)));

        // 将数据按照不同的店铺分组
        var shopData = {} as any;
        canteenData.forEach(function (item: any) {
            if (!shopData[item.shopName]) {
                shopData[item.shopName] = [];
            }
            shopData[item.shopName].push({
                date: item.transDate,
                amount: item.transAmt,
                count: item.transCnt
            });
        });

        const options: any = {
            tooltip: {
                trigger: 'axis',
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: uniqueDates,
                boundaryGap: false,
            },
            yAxis: [
                {
                    type: 'value',
                    name: '(元)',
                    nameTextStyle: {
                        color: '#333333'
                    },
                    axisTick: {
                        show: false
                    },
                    axisLabel: {
                        color: '#333333'
                    }
                }
            ],
            legend: {
                data: Object.keys(shopData)
            },
            series: []
        }

        Object.keys(shopData).forEach(function (shopName) {
            options.series.push({
                name: shopName,
                type: 'line',
                data: shopData[shopName].map(function (item: any) {
                    return item.amount;
                })
            });
        });
        resolve(options)
    })
}

export function mchPayLogData(dayNum = '7'): Promise<EChartsOption> {
    return new Promise(async (resolve) => {
        const mchPayData: any = await mchPayQuery({ dayNum })

        // 获取所有不重复的日期
        var uniqueDates = Array.from(new Set(mchPayData.map((item: any) => item.transDate)));

        // 将数据按照不同的店铺分组
        var shopData = {} as any;
        mchPayData.forEach(function (item: any) {
            if (!shopData[item.merName]) {
                shopData[item.merName] = [];
            }
            shopData[item.merName].push({
                date: item.transDate,
                amount: item.transAmt,
                count: item.transCnt
            });
        });

        const options: any = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: uniqueDates,
                axisTick: {
                    alignWithLabel: true
                }
            },
            yAxis: [
                {
                    type: 'value',
                    name: '(元)',
                    nameTextStyle: {
                        color: '#333333'
                    },
                    axisTick: {
                        show: false
                    },
                    axisLabel: {
                        color: '#333333'
                    }
                }
            ],
            legend: {
                data: Object.keys(shopData)
            },
            series: []
        }

        Object.keys(shopData).forEach(function (merName) {
            options.series.push({
                name: merName,
                type: 'bar',
                data: shopData[merName].map(function (item: any) {
                    return item.amount;
                })
            });
        });
        resolve(options)
    })
}

export function stationLogData(dayNum = '7'): Promise<EChartsOption> {
    return new Promise(async (resolve) => {
        const stationData: any = await shopQuery({ dayNum })
        console.log('stationData', stationData);

        var shopData = {} as any;
        stationData.forEach(function (item: any) {
            if (!shopData[item.shopName]) {
                shopData[item.shopName] = [];
            }
            shopData[item.shopName].push({
                amount: item.transAmt,
                count: item.transCnt
            });
        });

        const options: any = {
            tooltip: {
                trigger: 'item'
            },
            legend: {
                orient: 'vertical',
                left: 'left'
            },
            series: []
        }

        Object.keys(shopData).forEach(function (shopName) {
            options.series.push({
                name: shopName,
                type: 'pie',
                radius: '50%',
                data: shopData[shopName].map(function (item: any) {
                    return {
                        name: shopName,
                        value: item.amount,
                    };
                }),
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                }
            });
        });
        resolve(options)
    })
}