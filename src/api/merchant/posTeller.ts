import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getPosTellerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"posTeller/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addPosTeller(data:object) {
	return request(
		{
			url:"posTeller",
			method: "post",
			data,
		}
	)
}

export function editPosTeller(data:object) {
	return request(
		{
			url:"posTeller/1522101967475310593",
			method: "put",
			data,
		}
	)
}

export function deletePosTeller(data:object) {
	return request(
		{
			url:"posTeller/1522101967475310593",
			method: "delete",
			data,
		}
	)
}




