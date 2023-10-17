import request from "@/utils/net/request"

export function canteenQuery(data:object) {
	return request(
		{
			url:"dash/canteenQuery",
			method: "post",
			data,
		}
	)
}

export function mchPayQuery(data:object) {
	return request(
		{
			url:"dash/mchPayQuery",
			method: "post",
			data,
		}
	)
}

export function shopQuery(data:object) {
	return request(
		{
			url:"dash/shopQuery",
			method: "post",
			data,
		}
	)
}

export function shopTop(data:object) {
	return request(
		{
			url:"dash/shopTop",
			method: "post",
			data,
		}
	)
}

export function vipCount(data:object) {
	return request(
		{
			url:"dash/vipCount",
			method: "post",
			data,
		}
	)
}


export function shopMap(data:object) {
	return request(
		{
			url:"dash/shopMap",
			method: "post",
			data,
		}
	)
}