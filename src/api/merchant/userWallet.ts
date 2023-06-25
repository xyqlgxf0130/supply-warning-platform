import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function userWalletInfoList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "userWalletInfo/query",
			method: "post",
			data,
			params,
		}
	)
}

export function userWalletTotalList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "userWalletTotal/query",
			method: "post",
			data,
			params,
		}
	)
}


// 导出
export function walletDownload(url: string, params: any, saveFile: string) {
	return file.export(url, params, saveFile)
}


export function walletQuerySalary<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "userAccount/querySalary",
			method: "post",
			data,
			params,
		}
	)
}
