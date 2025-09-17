const glob = require('glob')
const path = require('path')
const { sep } = path
/**
 * extend loader
 * @param {object} app Koa 实例
 *
 * 加载所有 extend， 可通过 'app.extend.${文件}' 访问
 *
 * 例子：
 * app/extend
 *   |
 *   | --custom-extend.js
 *
 *  => app.extends.customExtend 访问
 */
module.exports = (app) => {
  // 读取 app/extend/**/**.js 目录下所有文件
  const extendPath = path.resolve(app.businessPath, `.${sep}extend`)
  const fileList = glob.sync(path.resolve(extendPath, `.${sep}**${sep}**.js`))

  // 遍历所有文件目录，把内容加载到app.extends 下
  // const extends = {}
  fileList.forEach(file => {
    // 提取文件名称
    let name = path.resolve(file)

    // 截取路径 app/extends/custom-extend.js => custom-extend
    name = name.substring(name.lastIndexOf(`extend${sep}`) + `extends${sep}`.length, name.lastIndexOf('.'))

    // 把 '-' 统一改为驼峰式 custom-extend.js => customExtend
    name = name.replace(/[_-][a-z]/ig, (s) => s.substring(1).toUpperCase())

    // 过滤app已经存在的key
    for(const key in app) {
      if (key === name) {
        console.log(`[extend load error] name: ${name} is already in app`);
        return
      }
    }

    // 挂在 extend 到 app 上
    app[name] = require(path.resolve(file))(app)
  })

  // app.extend = extends
}
