import { getBaseOptions } from "@/api/base"
import { getOrgTree } from "@/api/base/org"
import { orgTableFace } from "@/interface/orgFace"
interface dataFace{
    [key:string]:object[]
}
export default async function<T=dataFace>(keys:string|string[]){

    let newData={} as T
    let orgData = {
        orgCode:[] as orgTableFace[]
    }
    if(typeof keys === 'string'){
        if(keys=="orgCode"){
            newData= await getOrgTree<T>({orgCode:"01"})
            // newData[keys]= getAntdTreeData(data,["orgName=>title","orgCode=>value","id=>key","children=>children"])
        }
    }
    if(Array.isArray(keys)){
        if(keys.indexOf("orgCode")){
            keys=keys.filter(item=>{ return item != "orgCode"})
            orgData.orgCode= await getOrgTree<orgTableFace[]>({orgCode:"01"})
        }
        newData  =await getBaseOptions<T>({keys:keys.join('||')})
    }
    
    return Object.assign(newData,orgData)
}