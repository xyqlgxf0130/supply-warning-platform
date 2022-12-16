import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { orderTypes, payTypes, txnStatus } from "@/api/cfg";


export function orderList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "tOrder/query",
			method: "post",
			data,
			params,
		}
	)
}

export function OrderHisList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "tOrderHis/query",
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
            url: "tOrder/queryOrder",
            method: "post",
            data,
        }
    )
}

//退款
export function refund<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "tOrder/refund",
            method: "post",
            data,
        }
    )
}

//退款申请
export function refundApply<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "tOrder/orderRefund",
            method: "post",
            data,
        }
    )
}

//订单审核
export function auditOrder<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "tOrder/audit",
            method: "post",
            data
        }
    )
}

//order全字段==========>
export const orderCols = [
	{
		label: "机构",
		propName: "orgCode",
		propCode: "orgName",
		width: "200px",
	},
	{
		label: '订单类型',
		propName: 'orderType',
		options: orderTypes,
		width: '90px'
	},
	{
		label: '交易时间',
		propName: 'reqTime',
		width: '160px',
	},
	{
		label: '商户编号',
		propName: 'merNo',
		propCode: "merName",
		width: '300px',
		copy: true,
	},
	{
		label: '门店编号',
		propName: 'shopNo',
		propCode: "shopName",
		width: '300px',
		copy: true,
	},
	{
		label: '商户订单号',
		propName: 'merOrderNo',
		width: '300px',
		copy: true,
	},
	{
		label: '支付类型',
		propName: 'payType',
		options: payTypes,
		width: '90px'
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
	{
		label: '状态',
		propName: 'status',
		options: txnStatus,
		width: '90px'
	},
	{
		label: 'pos编号',
		propName: 'posNo',
		width: '160px',
	},
	{
		label: '操作员',
		propName: 'posTeller',
		width: '160px',
	},
	{
		label: '平台商户订单号',
		propName: 'txnOrderNo',
		width: '300px',
		copy: true,
	},
	// {
	// 	label: '银行订单编号',
	// 	propName: 'platOrderNo',
	// 	width: '300px',
	// 	copy: true,
	// },
	{
		label: '实付金额',
		propName: 'payAmt',
		width: '90px',
		align: 'right',
		precision: 2,
	},
	{
		label: '会员号',
		propName: 'vipNo',
		width: '160px',
	},
	{
		label: '二维码id',
		propName: 'qrcode',
		width: '160px',
	},
	{
		label: '原商户订单号',
		propName: 'srcOrderNo',
		width: '160px',
	},
	// {
	// 	label: '备注',
	// 	propName: 'memo',
	// 	width: '100px',
	// 	expand: true,
	// },
	{
		label: '更新时间',
		propName: 'updTime',
		width: '160px'
	}
]