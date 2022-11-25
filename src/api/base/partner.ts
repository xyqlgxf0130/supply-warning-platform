import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getPartnerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"partner/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addPartner(data:object) {
	return request(
		{
			url:"partner",
			method: "post",
			data,
		}
	)
}

export function editPartner(data:object) {
	return request(
		{
			url:"partner/1518470468523376641",
			method: "put",
			data,
		}
	)
}

export function delPartner(id:string) {
	return request(
		{
			// url:"partner/delPartner",
			url:"partner/"+ id,
			method: "delete",
			// params,
		}
	)
}




