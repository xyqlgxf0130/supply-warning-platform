import {file}  from  '../fileApi'
import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import exp from 'constants';

export function queryExpFile<T>(data:object,params:object){
    return request<respFace<T>>(
		{
			url:"downloadXlsx/query",
			method: "post",
			data,
            params,
		}
	)
}

export function upload(file:any,query:any) {
	return request({
	  url: '/uploadFile',
	  method: 'post',
	  data: file,
	  params:query
	});
  }

let downUrl = '/xls/download?fileName='
export function downloadFile(reqFile:string, saveName:string){
    //console.log("file.download(====>", reqFile)
    file.download(downUrl+reqFile, saveName)
}

export function exportOrder(query:any ){
    file.export('xls/order', query, '订单记录' )
}

export function exportReimburse(query:any ){
    file.export('xls/exportDetail', query, '居民报销记录' )
}

export function downloadTemp(fileName:any, saveName:string){
	file.download('/xls/downloadTemp?fileName='+fileName, saveName )
}