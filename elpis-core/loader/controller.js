const glob = require('glob')
const path = require('path')
const { sep } = path
/**
 * controller loader
 * @param {object} app Koa 实例
 *
 * 加载所有 controller， 可通过 'app.controller.${目录}.${文件}' 访问
 *
 * 例子：
 * app/controller
 *   |
 *   | --custom-module
 *             |
 *             |  --custom-controller.js
 *
 *  => app.controllers.customModule.customController
 */
module.exports = (app) => {
  // 读取 app/controller/**/**.js 目录下所有文件
  const controllerPath = path.resolve(app.businessPath, `.${sep}controller`)
  const fileList = glob.sync(path.resolve(controllerPath, `.${sep}**${sep}**.js`))

  // 遍历所有文件目录，把内容加载到app.controllers 下
  const controllers = {}
  fileList.forEach(file => {
    // 提取文件名称
    let name = path.resolve(file)

    // 截取路径 app/controllers/customModule/custom-controller.js => customModule/custom-controller
    name = name.substring(name.lastIndexOf(`controller${sep}`) + `controller${sep}`.length, name.lastIndexOf('.'))

    // 把 '-' 统一改为驼峰式 custom-module/custom-controller.js => customModule.customController
    name = name.replace(/[_-][a-z]/ig, (s) => s.substring(1).toUpperCase())

    // 把controller 挂载到内存 app 对象中
    let tempController = controllers
    const names = name.split(sep) // [custom-module(目录), customController(文件)]
    for(let i = 0, len = names.length; i < len; ++i) {
      if(i === len - 1) { // 文件
        const ControllerModule = require(path.resolve(file))(app)
        tempController[names[i]] = new ControllerModule()
      } else { // 文件夹
        if (!tempController[names[i]]) {
          tempController[names[i]] = {}
        }
        tempController = tempController[names[i]]
      }
    }
  })
  app.controller = controllers
}
