import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { txnStatus, orderTypes, payTypes, replacePays, sceneTypes } from "@/api/cfg"

export function getOrder<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "order/query",
            method: "post",
            data,
            params,
        }
    )
}



//通过merOrderNo查询
export function getMerOrder<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "order/queryOrder",
            method: "post",
            data,
        }
    )
}


//退款
export function refund<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "order/refund",
            method: "post",
            data,
        }
    )
}

//退款申请
export function refundApply<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "order/orderRefund",
            method: "post",
            data,
        }
    )
}
//更新订单交易状态
export function updateOrder<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "order/updateOrder",
            method: "post",
            data,
            params,
        }
    )
}

//订单审核
export function auditOrder<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "order/audit",
            method: "post",
            data
        }
    )
}


//订单日汇总
export function getOrderSumToday<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "order/querySumToday",
            method: "post",
            data,
            params,
        }
    )
}

//订单历史汇总
export function getOrderSum<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "orderSum/querySum",
            method: "post",
            data,
            params,
        }
    )
}

//订单按缴费类型日汇总
export function getOrderQueryMerType<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "orderSum/queryMerType",
            method: "post",
            data,
            params,
        }
    )
}

//订单按支付方式日汇总
export function getOrderQueryPayType<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "orderSum/queryPayType",
            method: "post",
            data,
            params,
        }
    )
}


//历史订单
export function getOrderHis<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "orderHis/query",
            method: "post",
            data,
            params,
        }
    )
}

//order全字段==========>
export const orderCols = [
    {
        label: "机构",
        propName: "provinceName",
        propShow: ["cityName", "districtName","townName"],
        width: "250px",
    },
    {
        label: '订单类型',
        propName: 'orderType',
        options: orderTypes,
        width: '90px'
    },
    {
        label: '商户订单号',
        propName: 'merOrderNo',
        width: '300px',
        copy: true,
    },
    {
        label: '交易金额',
        propName: 'txnAmt',
        width: '90px',
        align: 'right',
        precision: 2,
    },
	{
	    label: '已退金额',
	    propName: 'refundAmt',
	    width: '90px',
	    align: 'right',
	    precision: 2,
	},
    // {
    //     label: '机构',
    //     propName: 'orgName',
    //     width: '220px',
    //     propCode:['orgCode']
    // },
    {
        label: '交易时间',
        propName: 'txnTime',
        width: '160px',
    },
    // {
    //     label: '缴费类型',
    //     propName: 'feeType',
    //     key: 'feeType',
    //     width: '90px'
    // },
    // {
    //     label: '优惠金额',
    //     propName: 'actAmt',
    //     width: '90px',
    //     precision: 2,
    //     expand: true,
    // },
    // {
    //     label: '承诺优惠',
    //     propName: 'promiseAmt',
    //     precision: 2,
    //     expand: true,
    // },
    // {
    //     label: '实付金额',
    //     propName: 'payAmt',
    //     width: '90px',
    //     precision: 2,
    // },
    {
        label: '状态',
        propName: 'status',
        options: txnStatus,
        width: '90px'
    },
    // {
    //     label: '退款金额',
    //     propName: 'refundAmt',
    //     width:'100px',
    //     align:'right'
    // },
    // {
    //     label: '业务模块',
    //     propName: 'merType',
    // 	width:'100px'
    // }, 
    // {
    //     label: '渠道',
    //     propName: 'payChannelNo',
    //     width:'70px'
    // },
    {
        label: '支付渠道',
        propName: 'payType',
        options: payTypes,
        width: '120px'
    },
    // {
    //     label: '失败信息',
    //     propName: 'errMsg',
    //     width:'100px'
    // },
    // {
    //     label: '门店编号',
    //     propName: 'shopNo',
    //     width:'100px'
    // },
    // {
    //     label: '商户名称',
    //     propName: 'shopName',
    //     width:'100px'
    // },
    {
        label: '应缴人',
        propName: 'replaceName',
        propCode: 'replacePhone',
        width: '200px',
        expand: true,
    },
    // {
    //     label: '客户订单号',
    //     propName: 'custOrderNo',
    //     width: '200px',
    //     expand: true,
    // },
    {
        label: '支付手机号',
        propName: 'phone',
        width: '100px',
        expand: true,
    },
    {
        label: '代缴',
        propName: 'replacePay',
        options: replacePays,
        width: '80px',
        expand: true,
    },
    // {
    //     label: '详细',
    //     propName: 'info',
    //     width:'90px',
    //     ellipsis:true
    // },    
    // {
    //     label: '平台订单号',
    //     propName: 'vsOrderNo',
    //     width:'170px'
    // }, 
    {
        label: '商户',
        propName: 'merName',
        propCode: 'merNo',
        width: '320px',
        key: 'mer'
    },
    {
        label: '银行订单号 ',
        propName: 'txnOrderNo',
        width: '200px',
        expand: true,
    },
    // {
    //     label: '第三方订单编号',
    //     propName: 'platOrderNo',
    //     width:'200px',
    // 	// ellipsis:true
    // },
    // {
    //     label: '收单机构编号',
    //     propName: 'issuOrgCode',
    //     width:'100px'
    // }, 
    // {
    //     label: '受理机构编号',
    //     propName: 'acqOrgCode',
    //     width:'100px'
    // }, 
    // {
    //     label: '营销id',
    //     propName: 'actId',
    // 	width:'100px'
    // },
    // {
    //     label: '二维码id',
    //     propName: 'qrcode',
    // 	width:'100px'
    // },
    {
        label: 'pos编号',
        propName: 'posNo',
        width: '100px',
        expand: true,
    },
    {
        label: '场景类型',
        propName: 'sceneType',
        options: sceneTypes,
        width: '60px',
        expand: true,
    },
    {
        label: '会员号',
        propName: 'vipNo',
        width: '120px',
        expand: true,
    },
    // {
    //     label: '车牌号',
    //     propName: 'plateNo',
    //     width: '170px',
    //     expand: true,
    // },
    // {
    //     label: '消费用户编号',
    //     propName: 'payAccount',
    // 	width:'220px'
    // },
    // {
    //     label: '原交易商户订单编号',
    //     propName: 'srcOrderNo',
    // 	width:'160px'
    // },
    // {
    //     label: '优惠订单号',
    //     propName: 'mktOrderNo',
    // 	width:'160px'
    // },
    // {
    //     label: '优惠计算状态',
    //     propName: 'mktStatus',
    // 	width:'160px'
    // },
    // {
    //     label: '支付退款状态',
    //     propName: 'refundStatus',
    // 	width:'160px'
    // },
    // {
    //     label: 'payParams',
    //     propName: 'payParams',
    // 	width:'160px',
    //     ellipsis:true
    // },
    // {
    //     label: '异步支付回调地址',
    //     propName: 'noticeUrl',
    //     width:'100px',
    //     ellipsis:true
    // }, 
    {
        label: '备注',
        propName: 'memo',
        width: '100px',
        expand: true,
    },
    {
        label: '操作员',
        propName: 'posTeller',
        width: '120px',
		expand: true,
    },
    // {
    //     label: '交易上送时间',
    //     propName: 'reqTime',
    // 	width:'160px'
    // },
    // {
    //     label: '创建时间',
    //     propName: 'crtTime',
    // 	width:'160px'
    // },
    // {
    //     label: '更新时间',
    //     propName: 'updTime',
    // 	width:'160px'
    // },   

]

