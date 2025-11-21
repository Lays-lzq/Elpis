// 本地开发启动 devServer
const express = require('express')
const path = require('path')
const consoler = require('consoler')
const webpack = require('webpack')
const devMiddleware = require('webpack-dev-middleware')
const hotMiddleware = require('webpack-hot-middleware')

const app = express()

// 从 webpack.dev.js 中导入 webpack 配置
const { webpack: webpackConfig, devServer: DEV_SERVER_CONFIG } = require('./config/webpack.dev')

// 创建 webpack 编译器
const compiler = webpack(webpackConfig)
// 指定静态文件目录
app.use(express.static(path.join(__dirname, '../public/dist')))
// 引入 divMiddleware 中间件，监控文件改动
app.use(devMiddleware(compiler, {
  // 落地文件
  writeToDisk: (filePath) => {
    return filePath.endsWith('.tpl')
  },
  // 资源路径
  publicPath: webpackConfig.output.publicPath,
  // headers 配置
  headers: {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
  },
  // 日志打印
  stats: {
    colors: true,
  },
}))

// 引入 hotMiddleware 中间件，实现热更新通讯， 需要与 webpack.dev.js 中的 HotModuleReplacementPlugin 配合使用
app.use(hotMiddleware(compiler, {
  path: `/${DEV_SERVER_CONFIG.HMR_PATH}`,
  log: () => {}
}))

consoler.info(`请等待webpack初次构建完成.....🤡`)

const port = DEV_SERVER_CONFIG.PORT

app.listen(port, () => {
  consoler.success(`webpack 开发服务器启动成功，请访问 http://localhost:${port}`)
})
