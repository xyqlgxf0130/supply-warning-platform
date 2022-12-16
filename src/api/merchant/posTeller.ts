import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function posTellerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"tPosTeller/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addPosTeller(data: object) {
	return request(
		{
			url: "tPosTeller/",
			method: "post",
			data,
		}
	)
}

export function editPosTeller(id: string, data: object) {
	return request(
		{
			url: "tPosTeller/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delPosTeller(id: string) {
	return request(
		{
			url: "tPosTeller/" + id,
			method: "DELETE",
		}
	)
}