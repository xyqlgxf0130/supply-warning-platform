/**
 * Created by PanJiaChen on 16/11/18.
 */

/**
 * Parse the time to string
 * @param {(Object|string|number)} time
 * @param {string} cFormat
 * @returns {string | null}
 */
export function parseTime(time, cFormat) {
	if (arguments.length === 0 || !time) {
		return null
	}
	const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
	let date
	if (typeof time === 'object') {
		date = time
	} else {
		if ((typeof time === 'string')) {
			if ((/^[0-9]+$/.test(time))) {
				// support "1548221490638"
				time = parseInt(time)
			} else {
				// support safari
				// https://stackoverflow.com/questions/4310953/invalid-date-in-safari
				time = time.replace(new RegExp(/-/gm), '/')
			}
		}

		if ((typeof time === 'number') && (time.toString().length === 10)) {
			time = time * 1000
		}
		date = new Date(time)
	}
	const formatObj = {
		y: date.getFullYear(),
		m: date.getMonth() + 1,
		d: date.getDate(),
		h: date.getHours(),
		i: date.getMinutes(),
		s: date.getSeconds(),
		a: date.getDay()
	}
	const time_str = format.replace(/{([ymdhisa])+}/g, (result, key) => {
		const value = formatObj[key]
		// Note: getDay() returns 0 on Sunday
		if (key === 'a') {
			return ['日', '一', '二', '三', '四', '五', '六'][value]
		}
		return value.toString().padStart(2, '0')
	})
	return time_str
}

/**
 * @param {number} time
 * @param {string} option
 * @returns {string}
 */
export function formatTime(time, option) {
	if (('' + time).length === 10) {
		time = parseInt(time) * 1000
	} else {
		time = +time
	}
	const d = new Date(time)
	const now = Date.now()

	const diff = (now - d) / 1000

	if (diff < 30) {
		return '刚刚'
	} else if (diff < 3600) {
		// less 1 hour
		return Math.ceil(diff / 60) + '分钟前'
	} else if (diff < 3600 * 24) {
		return Math.ceil(diff / 3600) + '小时前'
	} else if (diff < 3600 * 24 * 2) {
		return '1天前'
	}
	if (option) {
		return parseTime(time, option)
	} else {
		return (
			d.getMonth() +
			1 +
			'月' +
			d.getDate() +
			'日' +
			d.getHours() +
			'时' +
			d.getMinutes() +
			'分'
		)
	}
}

/**
 * @param {string} url
 * @returns {Object}
 */
export function getQueryObject(url) {
	url = url == null ? window.location.href : url
	const search = url.substring(url.lastIndexOf('?') + 1)
	const obj = {}
	const reg = /([^?&=]+)=([^?&=]*)/g
	search.replace(reg, (rs, $1, $2) => {
		const name = decodeURIComponent($1)
		let val = decodeURIComponent($2)
		val = String(val)
		obj[name] = val
		return rs
	})
	return obj
}

/**
 * @param {Array} actual
 * @returns {Array}
 */
export function cleanArray(actual) {
	const newArray = []
	for (let i = 0; i < actual.length; i++) {
		if (actual[i]) {
			newArray.push(actual[i])
		}
	}
	return newArray
}

/**
 * @param {string} type
 * @returns {Date}
 */
export function getTime(type) {
	if (type === 'start') {
		return new Date().getTime() - 3600 * 1000 * 24 * 90
	} else {
		return new Date(new Date().toDateString())
	}
}

/**
 * @param {Array} arr
 * @returns {Array}
 */
export function uniqueArr(arr) {
	return Array.from(new Set(arr))
}

/**
 * @returns {string}
 */
export function createUniqueString() {
	const timestamp = +new Date() + ''
	const randomNum = parseInt((1 + Math.random()) * 65536) + ''
	return (+(randomNum + timestamp)).toString(32)
}

/**
 * @param {callback} 需要防止多次点击的函数
 * @param {wait} 防止多次点击的等待时间
 */
let lock = true
export function syncLock(callback, wait = 1000) {
	if (lock) {
		lock = false
		setTimeout(function() {
			lock = true
		}, wait)
		callback()
	}
}

/**
 * @param {futureTime} 未来时间
 */
export function formatCountDown(futureTime) {
	let countTime = {};
	if (!futureTime) {
		return;
	}
	let finishTime = futureTime;
	let timeNow = new Date().getTime();
	let timestamp = parseInt((finishTime - timeNow) / 1000);
	if (timestamp <= 0) {
		countTime = {
			day: 0,
			hour: 0,
			minute: 0,
			second: 0
		};
	} else {
		let day = parseInt(timestamp / 86400);
		countTime.day = day > 99 ? 99 : day;
		countTime.hour = parseInt((timestamp % 86400) / 3600);
		countTime.minute = parseInt((timestamp % 3600) / 60);
		countTime.second = timestamp % 60;
	}
	return countTime;
}

// 获取当前周一到周日日期 
//调用：weekMonth(new Date().getFullYear()+"-"+(new Date().getMonth()+1)+"-"+new Date().getDate())
export function weekMonth(currentTime) {
	var currentDate = new Date(currentTime)
	var timesStamp = currentDate.getTime();
	var currenDay = currentDate.getDay();
	var dates = [];
	var tabTime = []
	for (var i = 0; i < 7; i++) {
		let date=new Date(timesStamp + 24 * 60 * 60 * 1000 * (i - (currenDay + 6) % 7))
		dates.push(parseTime(date,'{y}-{m}-{d}').replace(
			/\//g, '-'));
	}
	tabTime.push(dates[0])
	tabTime.push(dates[4])
	return dates

}


