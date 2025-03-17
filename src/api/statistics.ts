import http from '../utils/http'

const baseUrl = '/uavAdmin'
export default {
  async getAirlineList(data: object, params?: { page: number; pageSize: number }) {
    return await http.pagesPost(baseUrl + '/uavAirlineFileInfo/queryList', data, params)
  },
  async doLogin(data: object) {
    return await http.post(baseUrl + '/uavUserInfo/doLogin?type=2', data)
  },

  async editPwd(data: object) {
    return await http.post(baseUrl + '/uavUserInfo/chPwd', data)
  },

  async jobOrderInfo(data: object) {
    return await http.post(baseUrl + '/statistics/jobOrderInfo', data)
  },

  async getWarningList(data: object, params?: { page: number; pageSize: number }) {
    return await http.pagesPost(baseUrl + '/uavNotifyWarningMsg/queryList', data, params)
  },

  async menuList(data: object) {
    return await http.get(baseUrl + '/base/menuList', data)
  },

  async sumUavDeviceStatusFlights(data: object) {
    return await http.post(baseUrl + '/statistics/sumUavDeviceStatusFlights', data)
  },

  async insertJobOrder(data: object) {
    return await http.post(baseUrl + '/uavJobOrder/insert', data)
  },

  async sumWarningByRule(data: object) {
    return await http.post(baseUrl + '/statistics/sumWarningByRule', data)
  },

  async queryTopology(data: object) {
    return await http.post(baseUrl + '/uavProjectInfo/queryTopology', data)
  },

  async getVirtualUrl(data: object) {
    return await http.get(baseUrl + '/base/getVirtualUrl', data)
  },

  async getAnalysisTaskUrl(data: object) {
    return await http.get(baseUrl + '/base/getAnalysisTaskUrl', data)
  },

  async getOrderList(data: object, params?: { page: number; pageSize: number }) {
    return await http.pagesPost(baseUrl + '/uavJobOrder/queryList', data, params)
  },

  async getParentsDevice(data: object) {
    return await http.get(baseUrl + '/uavEquipInfo/getParentsDevice', data)
  },

  async getBaseList(data: object) {
    return await http.get(baseUrl + '/base/queryList', data)
  },
}
