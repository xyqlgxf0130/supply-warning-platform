import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipBuildingList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"vipBuilding/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addVipBuilding(data:object) {
	return request(
		{
			url:"vipBuilding",
			method: "post",
			data,
		}
	)
}

export function editVipBuilding(data:object) {
	return request(
		{
			url:"vipBuilding/1518526787301261314",
			method: "put",
			data,
		}
	)
}