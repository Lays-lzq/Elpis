const Koa = require('koa')
const path = require('path')
const { sep } = path // 兼容不同操作系统上的斜杠

const env = require('./env')

const middlewareLoader = require('./loader/middleware')
const routerSchemaLoader = require('./loader/router-schema')
const routerLoader = require('./loader/router')
const controllerLoader = require('./loader/controller')
const serviceLoader = require('./loader/service')
const configLoader = require('./loader/config')
const extendLoader = require('./loader/extend')

module.exports = {
  /**
   * 启动项目
   * @param {*} options 项目配置
   * options = {
   *    name // 名称
   *    homepage // 主页
   * }
   */
  start(options = {}) {
    // koa 实例
    const app = new Koa()
    // 应用配置
    app.options = options
    // 基础路径
    app.baseDir = process.cwd()
    // 业务文件路径
    app.businessPath = path.resolve(app.baseDir, `.${sep}app`)
    // 初始化环境
    app.env = env()
    console.log(`-- [start] env: ${app.env.get()}`)

    // 加载loader
    middlewareLoader(app)
    console.log(`-- [start] load middleware done --`)
    routerSchemaLoader(app)
    console.log(`-- [start] load routerSchema done --`)
    controllerLoader(app)
    console.log(`-- [start] load controller done --`)
    configLoader(app)
    console.log(`-- [start] load config done --`)
    serviceLoader(app)
    console.log(`-- [start] load service done --`)
    extendLoader(app)
    console.log(`-- [start] load extend done --`)

    // 注册全局中间件
    try {
      require(`${app.businessPath}${sep}middleware.js`)(app)
      console.log(`-- [start] load global Middleware done --`)
    }catch(e) {
      console.log('[exception] there is no global middleware file.');
    }

    // 注册路由
    routerLoader(app)
    console.log(`-- [start] load router done --`)

    // 启动服务
    try {
      const port = process.env.Port || 8080
      const host = process.env.IP || '0.0.0.0'
      app.listen(port, host)
      console.log(`server run in on port: ${port}`)
    } catch(e) {
      console.error(e)
    }
  }
}
