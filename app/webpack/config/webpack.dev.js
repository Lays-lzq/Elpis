const path = require('path')
const merge = require('webpack-merge')
const webpack = require('webpack')

// 基类配置
const baseConfig = require('./webpack.base')

// dev server 配置
const DEV_SERVER_CONFIG = {
  HOST: '127.0.0.1',
  PORT: 9002,
  HMR_PATH: '__webpack_hmr',
  TIMEOUT: 20000,
}

// 开发阶段的 entry 配置需要加入 hmr
Object.keys(baseConfig.entry).forEach(v => {
  // 第三方包不作为 hmr ruk
  if(v !== 'vendor') {
    baseConfig.entry[v] = [
      // hmr 更新入口，官方指定 hmr 路径
      `webpack-hot-middleware/client?path=http://${DEV_SERVER_CONFIG.HOST}:${DEV_SERVER_CONFIG.PORT}/${DEV_SERVER_CONFIG.HMR_PATH}&timeout=${DEV_SERVER_CONFIG.TIMEOUT}&reload=true`,
      // 主入口文件
      baseConfig.entry[v],
    ]
  }
})

// 开发环境配置
const webpackConfig = merge.smart(baseConfig, {
  // 指定开发环境
  mode: 'development',
  // source map 配置 开发工具 呈现代码的映射关系 便于在开发过程中调试代码
  devtool: 'eval-cheap-module-source-map',
  // 开发环境产物输出路径
  output: {
    filename: 'js/[name]_[chunkhash:8].bundle.js',
    path: path.resolve(process.cwd(), './app/public/dist/dev'), // 输出文件存储路径
    publicPath: `http://${DEV_SERVER_CONFIG.HOST}:${DEV_SERVER_CONFIG.PORT}/public/dist/dev/`, // 外部资源公共路径
    globalObject: 'this', // 指定全局对象，解决 webpack-hot-middleware/client 报错
  },
  plugins: [
    // HotModuleReplacementPlugin 用于实现热模块替换
    // 模块热替换允许在应用程序运行时替换模块
    // 极大的提升开发效率， 因为能让应用程序一直保持运行状态
    new webpack.HotModuleReplacementPlugin({
      multiStep: true, // 启用多步骤热更新
    }),
  ],
})

module.exports = {
  // webpack 配置
  webpack: webpackConfig,
  // dev server 配置，暴露给 dev.js 使用
  devServer: DEV_SERVER_CONFIG,
}
