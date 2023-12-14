import request from "@/utils/net/request"

export const login = <T>(data:object) => {
    return request<T>({
        url: "/auth/login",
        method: 'post',
        data
    });
};

export const refByGetToken = <T>(params:object) => {
    return request<T>({
        url: "/auth/refToken",
        method: 'get',
        params
    });
};
export const initUserPwd = <T>(data:object)=>{
    return request<T>({
        url: "/baseUser/chOnePwd",
        method: 'post',
        data
    });
}

export const sendSms = <T>(params:object)=>{
    return request<T>({
        url: "/jwt/sendSms",
        method: 'get',
        params
    });
}

export const checkVerCode = <T>(params:object)=>{
    return request<T>({
        url: "/jwt/checkVerCode",
        method: 'get',
        params
    });
}

export const getAllMenus = () => {
    return request({
        url: "/bankInfo/selectOne?mchCode=alipay",
        method: 'get',
    });
};


export const getBaseOptions = <T>(params:object)=>{
    return request<T>({
        url: "/base/queryList",
        method: 'get',
        params
    });    
}

export const getProvinceCity = <T>(params?:object)=>{
    return request<T>({
        url: "/vipAddress/query",
        method: 'post',
        params
    });    
}