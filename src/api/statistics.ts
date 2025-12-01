import http from '../utils/http'

const baseUrl = '/aiStreetAdmin'
export default {
  async doLogin(data: object) {
    return await http.post(baseUrl + '/auth/login', data)
  },

  async editPwd(data: object) {
    return await http.post(baseUrl + '/authUser/chPwd', data)
  },

  async getLoginCode(data: object) {
    return await http.get(baseUrl + '/verify/getCode', data)
  },

  // 设备信息
  async getDeviceStatus(data: object) {
    return await http.post(baseUrl + '/screen/getDeviceStatus', data)
  },

  // 当日统计
  async confirmAlarm(data: object) {
    return await http.post(baseUrl + '/screen/confirmAlarm', data)
  },

  // 交通事件
  async alarmList(data: object) {
    return await http.post(baseUrl + '/screen/alarmList', data)
  },

  // 相机设备列表
  async cameraList(data: object) {
    return await http.post(baseUrl + '/screen/cameraList', data)
  },

  // 备注保存
  async updateConfirmNote(data: object) {
    return await http.post(baseUrl + '/screen/updateConfirmNote', data)
  },

  // 路段
  async getRoadList(data: object, params: object) {
    return await http.pagesPost(baseUrl + '/roadInfo/queryList', data, params)
  },

  // 事件
  async getAlarmList(data: object, params: object) {
    return await http.pagesPost(baseUrl + '/alarmSetting/queryList', data, params)
  },

  // 相机
  async getCameraList(data: object, params: object) {
    return await http.pagesPost(baseUrl + '/cameraInfo/queryList', data, params)
  },

  // 枚举基类
  async baseOptionsInfo(data: object) {
    return await http.get(baseUrl + '/base/queryList', data)
  },

  // 处理状态
  async confirmStatus(data: object) {
    return await http.post(baseUrl + '/screen/confirmStatus', data)
  },
}
