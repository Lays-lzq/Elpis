module.exports = (app) => {
  return class BaseController {
    /**
     * controller 基类
     * 统一收拢 controller 相关的公共方法
     * @param {object} app 应用实例
     */
    constructor() {
      this.app = app
      this.config = app.config
      this.service = app.service
    }
    /**
     * API 处理成功时统一返回结构
     * @param {object} ctx 上下文
     * @param {object} data 数据
     * @param {object} metadata 元数据
     */
    async success(ctx, data, metadata = {}) {
      ctx.status = 200
      ctx.body = {
        success: true,
        data: data,
        metadata: metadata
      }
    }
    /**
     * API 处理失败时统一返回结构
     * @param {object} ctx 上下文
     * @param {object} data 数据
     * @param {object} metadata 元数据
     */
    async fail(ctx, code, message) {
      ctx.body = {
        success: false,
        code,
        message,
      }
    }
  }
}
