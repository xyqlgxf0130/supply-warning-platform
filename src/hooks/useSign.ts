/**
 * 生成sign签名的字符串 必须要安装插件
 */
import jsSha256 from 'js-sha256';

export function encryptCode(value:object) {
 //排序a-z，返回新对象
  function objKeySort(obj:{[key:string]:any}) {
    let newkey: string[] = Object.keys(obj).sort();
    let newObj: {[key:string]:any} = {};
    for (let i = 0; i < newkey.length; i++) {
      newObj[newkey[i]] = obj[newkey[i]];
    }
    return newObj;
  }

 let sortStr = objKeySort(value);
 let newkey = Object.keys(sortStr).sort();
 let strings = "";
 for (let i = 0; i < newkey.length; i++) {
 var a = Array.isArray(sortStr[newkey[i]]);
 if (sortStr[newkey[i]] === undefined || sortStr[newkey[i]] === null || sortStr[newkey[i]] === '' || a ===
 true) {} else {
 strings += newkey[i] + "=" + sortStr[newkey[i]] + '&';
 }
 }
 strings += "key" + "=" + '1234567890';
//       console.log('strings',strings)
 let sha256 = jsSha256.sha256 //引入sha256库
 let pwdEnc = sha256(strings)
	  // console.log('pwdEnc',pwdEnc)
 return pwdEnc
};