const Ajv = require('ajv')
const ajv = new Ajv()
/**
 * API 参数验证中间件
 * @param {object} app 应用实例
 * @returns
 */
module.exports = (app) => {
  const $schema = "http://json-schema.org/draft-07/schema#"
  return async (ctx, next) => {
    if (ctx.path.indexOf('/api/') < 0) {
      return await next()
    }
    // 获取请求参数
    const { path, method } = ctx
    const { query, body, headers } = ctx.request
    app.logger.info(`[${method} ${path}] query: ${JSON.stringify(query)}, body: ${JSON.stringify(body)}, headers: ${JSON.stringify(headers)}`)
    // 获取请求参数的 schema
    const schema = app.routerSchema[path]?.[method.toLowerCase()]
    if (!schema) {
      return await next()
    }
    let valid = true
    // 验证请求参数 ajv校验器
    let validate = null
    // 校验headers
    if (valid && headers && schema.headers) {
      schema.headers.$schema = $schema
      validate = ajv.compile(schema.headers)
      valid = validate(headers)
    }
    // 校验query
    if (valid && query && schema.query) {
      schema.query.$schema = $schema
      validate = ajv.compile(schema.query)
      valid = validate(query)
    }
    // 校验body
    if (valid && body && schema.body) {
      schema.body.$schema = $schema
      validate = ajv.compile(schema.body)
      valid = validate(body)
    }
    // 校验path
    if (valid && path && schema.path) {
      schema.path.$schema = $schema
      validate = ajv.compile(schema.path)
      valid = validate(path)
    }
    if (!valid) {
      ctx.status = 200
      ctx.body = {
        success: false,
        message: `request validate fail: ${ajv.errorsText(validate.errors)}`,
        code: 442,
        data: null
      }
      return
    }
    await next()
  }
}
