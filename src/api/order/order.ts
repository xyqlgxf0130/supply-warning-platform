import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { orderTypes, payTypes, txnStatus,plateType,settFlagList,invoiceFlags } from "@/api/cfg";
import { file } from '../fileApi'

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

//汇总
export function statisticss<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "statisticsOrder/statistics",
            method: "post",
            data
        }
    )
}
// 会员订单
export function orderMixQuery<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "tOrderMix/query",
			method: "post",
			data,
			params,
		}
	)
}



// 导出
export function Download(url: string, params: any, saveFile: string) {
	return file.export(url, params, saveFile)
  }

//order全字段==========>
export const orderCols = [
	{
		label: "机构",
		propName: "orgCode",
		propCode: "orgName",
		width: "230px",
	},
	{
		label: '订单类型',
		propName: 'orderType',
		options: orderTypes,
		width: '100px'
	},
	{
		label: '商户',
		propName: 'merNo',
		propCode: "merName",
		width: '300px',
		copy: true,
	},
	{
		label: '站点',
		propName: 'shopNo',
		propCode: "shopName",
		width: '200px',
		copy: true,
	},
	{
		label: '支付类型',
		propName: 'payType',
		options: payTypes,
		width: '130px'
	},
	{
		label: '交易金额',
		propName: 'txnAmt',
		width: '150px',
		align: 'right',
		precision: 2,
	},
	{
		label: '交易时间',
		propName: 'txnTime',
		width: '200px'
	},
	{
		label: '状态',
		propName: 'status',
		options: txnStatus,
		width: '120px'
	},
	{
		label: '开票状态',
		propName: 'invoiceFlag',
		options: invoiceFlags,
		width: '120px'
	},
	{
		label: '车牌号码',
		propName: 'carPlate',
		width: '160px',
	},
	{
		label: '车牌类型',
		propName: 'carType',
		options: plateType,
		width: '130px'
	},
	{
		label: '商户订单号',
		propName: 'merOrderNo',
		width: '260px',
		copy: true,
	},
	{
		label: '平台商户订单号',
		propName: 'txnOrderNo',
		width: '260px',
		copy: true,
	},
	{
		label: '银行订单编号',
		propName: 'platOrderNo',
		width: '260px',
		copy: true,
	},
	{
		label: '交易流水',
		propName: 'otherOrderNo',
		width: '260px',
		copy: true,
	},
	{
		label: '已退金额',
		propName: 'refundAmt',
		width: '150px',
		align: 'right',
		precision: 2,
	},
	{
		label: '交易上送时间',
		propName: 'reqTime',
		width: '160px',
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
		label: '原商户订单号',
		propName: 'srcOrderNo',
		width: '200px',
	},
	{
		label: '车道编号',
		propName: 'landNo',
		width: '160px',
	},
	{
		label: '订单结算',
		propName: 'settFlag',
		options: settFlagList,
		width: '150px'
	},
	{
		label: '班次号',
		propName: 'shiftNo',
		width: '160px',
	},
	{
		label: '手机号',
		propName: 'phone',
		width: '160px',
	},
	{
		label: '房号',
		propName: 'houseNo',
		width: '160px',
	},
	{
		label: '客户订单号',
		propName: 'custOrderNo',
		width: '160px',
	},
	{
		label: '打款人',
		propName: 'payName',
		width: '160px',
	},
	{
		label: '缴费类型',
		propName: 'typeName',
		width: '160px',
	}
]