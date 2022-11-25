import request from "@/utils/net/request"
import { message, Modal, } from '@/utils/ui'
import dateTool from '@/utils/dateTool'
import VRouter from '@/router';
import { createVNode, nextTick } from "vue"

export const file={
    upload(data:FormData,params:any, url='/file/uploadFile' ){
      // console.log('file.upload file ====>', data.getAll('test') )
       return request({
          url: url,
          method: 'post',
          params:params,
          data:data,    
          headers:{ 'content-type': 'multipart/form-data' }  //'multipart/form-data'
        })
      // .then(
      //   ()=>{
      //       message.success({ content: '上传成功....', key: '', duration: 2 });
      //   })
    },
    uploadImage(data:FormData,params:any, url='/file/uploadImage'){
      return this.upload(data,params, url )
    },
    async export(reqUrl:string, query:any,  saveFile:string){
      const res:any = await request({
        url: reqUrl,
        method: 'post',
        data: query,
      });
      // if (res.code !== '0') {
      //   message.success({ content: res.message, key: '', duration: 2 });
      //   return '';
      // }
      let downUrl = '/xls/download?fileName=' + encodeURI(res);
      downBlob(downUrl, saveFile);
    },
    create(reqUrl:string, query:any ) {
      request({
        url: reqUrl,
        method: 'post',
        data: query,
      }).then((res:any)=>{
            Modal.confirm({
            title: '数据导出中.......',
            message: "<div style='{color:blue;font-weight:600}'>是否转至下载页面？</div>",
            //message: createVNode('div', { style: 'color:blue;font-weight:600' }, "是否转至下载页面？"),
            onOk() {
                    console.log('OK', res);
                    nextTick(()=>{                        
                      VRouter.push('/downloadRpt')
                    })
                }, 
          })
       })
            //console.log('create----->',res)
      //message.success({ content: '数据正在导出中，请转至下载页面.......', key: '', duration: 2 });
     
      // if (res.code === '0') {
      //   message.error({ content: res.message, key: '', duration: 2 });
      // }else{
      //   message.success({ content: res.message, key: '', duration: 2 });
      // }

    },
    download(downUrl:string, saveFile:string){
      if(!saveFile) saveFile = 'rpt'
      request({
            url: downUrl,
            method: 'get',
            responseType: 'blob',
            //params: {'fileName':reqFile},
          }).then(rsp=>{
             saveBlob(rsp,saveFile)
           })
      return '等待下载...'
    },
}

// export function downUrl(downUrl:string, fileName:string ){
//     //fileName = fileName + new Date() +  ".xls"
//     window.location.href= process.env.VUE_APP_BASE_API  + downUrl
// }

export function downBlob(downUrl:string, fileName:string ){
    request({
          url: downUrl,
          method: 'get',
          responseType: 'blob',
        }).then(rsp=>{
            //debugger
            saveBlob(rsp,fileName)
        })
        return '等待下载...'
}

//保存文件Blob
export function saveBlob(res:any, fileName:string ){
    fileName = fileName + '_' + dateTool.dateTimeStr() +  ".xls"
    //console.log('saveBlob============>',fileName, res ) 
    if(!res){
      message.error( '下载文件错误！' )
      return
    }
    let blob = res
    if( res instanceof ArrayBuffer ){
        blob = new Blob([res], { type: 'application/x-xls' })
    }
    if( blob instanceof Blob ){
        // if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        //     //如果是ie
        //      window.navigator.msSaveOrOpenBlob(blob, fileName); //msSaveBlob,
        //      return '等待下载...'
        // }
        let link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        //配置下载的文件名
        link.download =  fileName
        link.click()

        return '等待下载...'
    }
    if(res.code && res.code !== '0'){
      message.success( res.message )
        return '下载失败...'
    }
}
