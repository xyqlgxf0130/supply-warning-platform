import dayjs, { Dayjs } from 'dayjs'
import { ref } from 'vue'

export const dateTool = {
    currDate: dayjs(),
    format(date?: Dayjs, fmt: string = "YYYY-MM-DD HH:mm:ss") {
        if (!date) {
            date = this.currDate
        }
        return date.format(fmt)
    },
    dateTimeStr(date?: Dayjs) {
        return this.format(date, "YYYY-MM-DD HH:mm:ss")
    },
    dateTStr(date?: Dayjs) {
        return this.format(date, "YYYY-MM-DD")
    },
    dayStart(day = 'time', num = 0, unit = 'day') {
        let date: any;
        date = dayAdd(dayjs(), num, unit).startOf(unit)
        // console.log('date=dayStart=>', date.format('YYYY-MM-DD'), num)
        if (day == 'day') {
            return date.format('YYYY-MM-DD')
        } else {
            return date.format("YYYY-MM-DD HH:mm:ss")
        }
    },

    dayEnd(day = 'time', num = 0, unit = 'day') {
        let date;
        if (!unit) unit = 'day'
        date = dayAdd(dayjs(), num, unit).endOf(unit)
        // console.log('date=dayEnd=>', date.format('YYYY-MM-DD'), num)
        // 修改默认值显示
        if (day == 'day') {
            return date.format("YYYY-MM-DD")
        } else {
            return date.format("YYYY-MM-DD HH:mm:ss")
        }

    },
    dayRange(num = 0, day = 'time', endNum = 0) {
        let start = this.dayStart(day, num)
        let end = this.dayEnd(day, endNum)
        // console.log('date=dayRange=>', start.format("YYYY-MM-DD HH:mm:ss"),end.format("YYYY-MM-DD HH:mm:ss") )
        return ref([start, end])
    }
}

function dayAdd(day: any, num = 0, unit = 'day') {
    let date = day
    if (num > 0)
        date = date.add(num, unit)
    else
        date = date.subtract(-1 * num, unit)
    return date
}

export default dateTool