import { message, } from '@/utils/ui'

export const jsonTool = {
    arrayToJson(dataSource: any[], fieldName: string = 'name') {
        let obj: { [Key: string]: any } = {}
        dataSource.forEach((item: any) => {
            let name = item[fieldName]
            obj[name] = item
        })
        return obj
    },
    arrayToProps(dataSource: any[],) {
        return this.arrayToJson(dataSource, 'propName')
    },
    removeObj(array: any[], obj: any) {
        let newArr: any[] = []
        for (let item of array) {
            if (item !== obj) {
                newArr.push(item)
            }
        }
        return newArr
    },
    /*删除数组元素-根据key值*/
    remove(array: any[], key: string, val: any) {
        let newArr: any[] = [];
        for (let item of array) {
            if (item[key] !== val) {
                newArr.push(item)
            }
        }
        return newArr
    },
    clone(src: any) {
        return JSON.parse(JSON.stringify(src))
    },
    merge(src: any, dest: any) {
        for (let key in src) {
            if (src[key] || src[key] === 0) {
                dest[key] = src[key]
            }
        }
        return dest
    },
    isJson(obj: any) {
        if (!obj) return false
        //console.log('obj.constructor==》',  obj.constructor) 
        if (!(obj instanceof Object)) {
            return false
        }
        if (obj.length) {
            return false
        }
        if (('' + obj.constructor).indexOf('Object') < 0) {
            return false
        }
        return true
    },
    trim(obj: any) {
        let newObj: { [Key: string]: any } = {}
        if (typeof obj === 'string') {
            return obj.trim()
        }
        if (!this.isJson(obj)) {
            return obj
        }
        for (let key in obj) {
            if (obj[key] != null && obj[key] !== '') {
                let val = obj[key]
                if (typeof val === 'string') {
                    newObj[key] = obj[key]?.trim()
                } else
                    newObj[key] = obj[key];
            }
        }
        return newObj;
    },
    deleteNull(obj: any) {
        let newObj: { [Key: string]: any } = {}
        if (typeof obj === 'string') {
            return obj.trim()
        }
        if (!this.isJson(obj)) {
            return obj
        }
        for (let key in obj) {
            if (obj[key]) {
                let val = obj[key]
                if (typeof val === 'string') {
                    newObj[key] = obj[key]?.trim()
                } else
                    newObj[key] = obj[key];
            }
        }
        return newObj;
    },
    copyText(text: string) {
        let input: HTMLInputElement = document.createElement("input");
        input.value = text
        document.body.appendChild(input);
        input.select();
        document.execCommand("Copy");
        document.body.removeChild(input)
        message.success("复制成功")
    },

}

export default jsonTool