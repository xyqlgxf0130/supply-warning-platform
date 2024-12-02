// 表格数据
export interface vipInfoFace {
    vipNo: string
    vipType: string
    orgCode: string
    mobilePhone: string
    departNo: string
    vipRec: string
    status: string
    remark: string
    crtTime: Date
    updTime: Date
    openId: string
    vipName: string
    idType: string
    idNum: string
    nickName: string
    email: string
    sex: string
    avatarUrl: string
    orgName: string
    companyType: string
    departDis: string
    departName: string
    vipLevel: string
    menuInfo: any
    auditType: any
    auditLevel: any
    partyDepartNo: string
}

// 表格数据
export interface vipPointFace {
    pointNo: string
    vipNo: string
    orgCode: string
    pointPer: Date
    pointEnd: Date
    expDate: Date
    pointTotal: string | number
    point: string | number
    pointUse: string | number
    pointLast: string | number
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
    actId: string
    status: string
    orgName: string
}

export interface partyOrderFace {
    totalRecords: number
    totalRecordsStr: string
    totalPayAmt: number
    statisticalDate: string
    totalSuccRecords: number
    totalSuccPayAmt: number
    totalFailRecords: number
    totalFailPayAmt: number
    totalProcRecords: number
    totalProcPayAmt: number
}

// 表格数据
export interface vipCouponFace {
    couponNo: string
    couponName: string
    orgCode: string
    vipNo: string
    actId: string
    actSubId: string
    couponType: string
    faceAmt: number
    startTime: Date
    expTime: Date
    useCondition: string
    useSubFlag: string
    useMultiFlag: string
    usePriority: string | number
    payAmt: number
    merOrderNo: string
    status: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
    acqOrgCode: string
    ckOrderNo: string
    couponCnt: number
    useCnt: number
    surplusCnt: number
    orgName: string
}

export interface vipMenuRoleFace {
    driverNegative: string
    driverPositive: string
    endDate: Date
    id: string
    orgCode: string
    plateNo: string
    startDate: Date
    status: string
    vipNo: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
}

export interface vipCarFace {
    id: string
    orgCode: string
    orgName: string
    vipNo: string
    carBrand: string
    plateNo: string
    carType: string
    plateType: string
    startDate: Date
    endDate: Date
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
}

// 党员题库
export interface partyQuestionFace {
    id: any
    orgCode: string
    quesAnswer: string
    quesMemo: string
    quesName: string
    quesType: string
    rightKey: string
    status: string
    answer: string
    vipNo: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
}

// 党员题库修改
export interface partyEditQuestionFace {
    id: string
    orgCode: string
    quesAnswer: string
    quesName: string
    quesType: string
    rightKey: string
    quesMemo: string
    status: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
    vipNo: string
    answer: string
}

//
export interface answerQuestionFace {
    id: string
    amt: string
    answerPoint: string
    answerTime: Date
    avatarUrl: string
    companyType: string
    departDis: string
    departName: string
    departNo: string
    email: string
    idNum: string
    idType: string
    isParty: string
    mobilePhone: string
    nickName: string
    openId: string
    orgCode: string
    orgName: string
    quesAnswer: string
    quesGroup: string
    remark: string
    sex: string
    status: string
    vipLevel: string
    vipName: string
    vipNo: string
    vipRec: string
    vipType: string
    crtTime: Date
    updTime: Date
    number: string
    startTime: Date
    endTime: Date
    memo: string
    cycleTime: string
    answerDuration: string
}

export interface partyQuestionCycleFace {
    crtName: string
    crtTime: Date
    endTime: Date
    id: string
    memo: string
    number: string
    orgCode: string
    orgName: string
    startTime: Date
    status: string
    updName: string
    updTime: Date
    cycleTime: string
}

export interface partyQuestionCycleFaceA {
    answerPoint: number
    answerTime: Date
    avgAnswerPoint: string
    id: string
    number: string
    orgCode: string
    orgName: string
    quesAnswern: string
    quesGroup: string
    sumAnswerPoint: string
    vipName: string
    vipNo: string
}


export interface OneClickRescueFace {
    id: string
    vipNo: string
    // vipName: string
    mobilePhone: string
    lng: string
    lat: string
    addr: string
    status: string
    memo: string
    crtName: string
    crtTime: Date
    updName: string
    updTime: Date
}

export interface PartyFeeDataFace {
    id: string,
    vipNo: string,
    vipName: string,
    mobilePhone: string,
    departNo: string,
    departName: string,
    payAmt: string | number
    status: string,
    remark: string,
    crtTime: string,
    updTime: string,
    crtName: string,
    updName: string,
    isAuto: string | number
}