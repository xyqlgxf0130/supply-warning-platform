import request from "@/utils/net/request"
import { respFace} from "@/interface/indexFace"

//营销活动查询
export function getMktActList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mktAct/query",
			method: "post",
			data,
      params,
		}
	)
}

//营销活动新增
export function addMktAct<T>(data:object) {
	return request<T>(
		{
			url:"mktAct/add",
			method: "post",
			data,
		}
	)
}

//营销活动修改
export function editMktAct(data:object) {
	return request(
		{
			url:"mktAct/edit",
			method: "post",
			data,
		}
	)
}


//营销活动详细查询
export function getMktActDetailList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mktActDetail/query",
			method: "post",
			data,
      params,
		}
	)
}
//营销活动详细新增 
export function addMktActDetail(data:object) {
	return request(
		{
			url:"mktActDetail/add",
			method: "post",
			data,
		}
	)
}
//营销活动详细修改
export function editMktActDetail(data:object) {
	return request(
		{
			url:"mktActDetail/edit",
			method: "post",
			data,
		}
	)
}


//营销活动周期查询
export function getMktActCycleList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mktActCycle/query",
			method: "post",
			data,
      params,
		}
	)
}
//营销活动周期新增 
export function addMktActCycle(data:object) {
	return request(
		{
			url:"mktActCycle/add",
			method: "post",
			data,
		}
	)
}
//营销活动周期修改
export function editMktActCycle(data:object) {
	return request(
		{
			url:"mktActCycle/edit",
			method: "post",
			data,
		}
	)
}

//营销发券
export function addMktActCoupon<T>(data:object) {
	return request<T>(
		{
			url:"mktAct/batchCoupon",
			method: "post",
			data
		}
	)
}


//营销模式查询
export function getMartekType<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"actOther/query",
			method: "post",
			data
		}
	)
}

