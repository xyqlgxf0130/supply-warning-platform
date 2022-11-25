import request from "@/utils/net/request"

export function getOrgTree<T>(params:object) {
	return request<T>(
		{
			url:"baseOrg/orgTree",
			method: "get",
            params,
		}
	)
}

export function addOrg(data:object) {
	return request(
		{
			url:"baseOrg/addOrg",
			method: "post",
            data,
		}
	)
}

export function editOrg(data:object) {
	return request(
		{
			url:"/baseOrg/updateOrg",
			method: "post",
            data,
		}
	)
}

export function delOrg(params:object) {
	return request(
		{
			url:"/baseOrg/delOrg",
			method: "get",
            params,
		}
	)
}

