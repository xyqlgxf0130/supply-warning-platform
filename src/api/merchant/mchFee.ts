import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getMchFeeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchFee/query",
			method: "post",
			data,
      params,
		}
	)
}
//按id查询
export function getMchFee(data:object) {
	return request(
		{
			url:"mchFee/2",
			method: "get",
			data,
		}
	)
}

//通过机构号OrgCode查询类型
export function getFeeType(data:object) {
	return request(
		{
			url:"mchFee/queryByOrgCode",
			method: "post",
			data,
		}
	)
}

export function addMchFee(data:object) {
	return request(
		{
			url:"mchFee",
			method: "post",
			data,
		}
	)
}

export function editMchFee(data:object) {
	return request(
		{
			url:"mchFee/2",
			method: "put",
			data,
		}
	)
}

export function deleteMchFee(id:number) {
	return request(
		{
			url:"mchFee/"+id,
			method: "delete",
		}
	)
}




