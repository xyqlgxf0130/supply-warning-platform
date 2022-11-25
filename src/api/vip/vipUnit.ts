import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipUnitList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"vipUnit/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addVipUnit(data:object) {
	return request(
		{
			url:"vipUnit",
			method: "post",
			data,
		}
	)
}

export function editVipUnit(data:object) {
	return request(
		{
			url:"vipUnit/1518529305821429762",
			method: "put",
			data,
		}
	)
}