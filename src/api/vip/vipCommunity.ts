import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipCommunityList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"vipCommunity/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addVipCommunity(data:object) {
	return request(
		{
			url:"vipCommunity",
			method: "post",
			data,
		}
	)
}

export function editVipCommunity(data:object) {
	return request(
		{
			url:"vipCommunity/1518526787301261314",
			method: "put",
			data,
		}
	)
}




