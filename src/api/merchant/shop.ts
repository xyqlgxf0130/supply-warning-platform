import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getShopList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"shop/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addShop(data:object) {
	return request(
		{
			url:"shop",
			method: "post",
			data,
		}
	)
}

export function editShop(data:object) {
	return request(
		{
			url:"shop/1522124981571104769",
			method: "put",
			data,
		}
	)
}

export function deleteShop(data:object) {
	return request(
		{
			url:"shop/1522124981571104769",
			method: "delete",
			data,
		}
	)
}




