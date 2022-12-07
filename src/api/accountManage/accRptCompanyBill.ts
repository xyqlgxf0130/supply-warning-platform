import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accRptCompanyBillList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accRptCompanyBill/query",
			method: "post",
			data,
      		params,
		}
	)
}