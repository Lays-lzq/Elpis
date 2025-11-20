/**
 * API 签名合法性校验中间件
 * @param {object} app 应用实例
 * @returns
 */
const md5 = require('md5')
module.exports = (app) => {
  return async (ctx, next) => {
    // 只对 API 请求作签名校验，其他请求不作校验
    if (ctx.path.indexOf('/api/') < 0) {
      return await next()
    }

    const { path, method } = ctx
    const { headers } = ctx.request
    const { s_sign: sSign, s_t: st } = headers

    const signKey = 'asd123asd123a123sda123s123das123d123asd123123'
    const signature = md5(`${signKey}_${st}`)
    app.logger.info(`[${method} ${path}] signature: ${signature}, sSign: ${sSign}`)
    if (!sSign) {
      throw new Error('签名不能为空')
    }

    if (!sSign || !st || signature !== sSign.toLowerCase() || Date.now() - st > 600000) {
      ctx.status = 200
      ctx.body = {
        success: false,
        message: 'signature not correct or api timeout!!',
        code: 445
      }
      return
    }

    await next()
  }
}
