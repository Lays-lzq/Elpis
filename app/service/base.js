const superagent = require('superagent')
module.exports = (app) => {
  return class BaseService {
    /**
     * service 基类
     * 统一收拢 service 相关的公共方法
     * @param {object} app 应用实例
     */
    constructor() {
      this.app = app
      this.config = app.config
      this.curl = superagent
    }
  }
}
