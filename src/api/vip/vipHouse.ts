import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipHouseList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"vipHouse/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addVipHouse(data:object) {
	return request(
		{
			url:"vipHouse",
			method: "post",
			data,
		}
	)
}

export function editVipHouse(data:object) {
	return request(
		{
			url:"vipHouse/1518529305821429762",
			method: "put",
			data,
		}
	)
}