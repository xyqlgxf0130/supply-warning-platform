import http from '../utils/http'

const baseUrl = '/uavAdmin'
export default {
  async getAirlineList(data: object, params?: { page: number; pageSize: number }) {
    return await http.pagesPost(baseUrl + '/uavAirlineFileInfo/queryList', data, params)
  },
  async getEquipInfo(data: object) {
    return await http.post(baseUrl + '/statistics/equipInfo', data)
  },

  async doLogin(data: object) {
    return await http.post(baseUrl + '/uavUserInfo/doLogin', data)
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
}
