export interface LabelFace {
    id?: string
    orgCode: string
    labelName: string
    status: string
}

export interface ProductFace {
    id?: string
    orgCode: string
    financingName: string
    status: string
    financingRate: string | number
    financingText: string
    financingIds: any
    financingImg: string
    pathType: string
    financingPath: string
    appId: string
}

export interface ConsulteFace {
    id: string
    orgCode: string
    financingId: string
    financingName: string
    vipNo: string
    openId: string
    mobilePhone: string
    crtTime: string
    isFollowUp: string
    followUpDesc: string
}

export interface ConsulteLogFace {
    id: string
    orgCode: string
    financingId: string
    financingName: string
    vipNo: string
    openId: string
    mobilePhone: string
    crtTime: string
    followUpDesc: string
    crtUser: string
    financingUserId: string
}