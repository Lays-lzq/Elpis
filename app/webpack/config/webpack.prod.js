const path = require('path')
const merge = require('webpack-merge')
const os = require('os')
const HappyPack = require('happypack')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const CleanWebpackPlugin = require('clean-webpack-plugin')
const CSSMinimizerPlugin = require('css-minimizer-webpack-plugin')
const HtmlWebpackInjectAttributesPlugin = require('html-webpack-inject-attributes-plugin')
const TerserWebpackPlugin = require('terser-webpack-plugin')

// 多线程 build 设置
const happypackCommonConfig = {
  debug: false,
  threadPool: HappyPack.ThreadPool({
    size: os.cpus().length,
  }),
}

// 基类配置
const baseConfig = require('./webpack.base')

// 生产环境配置
const webpackConfig = merge.smart(baseConfig, {
  // 指定生产环境
  mode: 'production',
  // 生产环境产物输出路径
  output: {
    path: path.resolve(process.cwd(), './app/public/dist/prod'),
    filename: 'js/[name]_[chunkhash:8].bundle.js',
    publicPath: '/dist/prod',
    crossOriginLoading: 'anonymous',
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'happypack/loader?id=css'],
      },
      {
        test: /\.js$/,
        include: [path.resolve(process.cwd(), './app/pages')],
        use: ['happypack/loader?id=js'],
      }
    ]
  },
  // webpack 不会有大量 hints 信息 默认为warning
  performance: {
    hints: false,
  },
  plugins: [
    // 每次 build 前 清空 public/dist 目录
    new CleanWebpackPlugin(['public/dist'], {
      root: path.resolve(process.cwd(), './app/public'),
      exclude: [],
      verbose: true,
      dry: false,
    }),
    // 提起 css 的公共部分，有效利用缓存
    new MiniCssExtractPlugin({
      chunkFilename: 'css/[name]_[contenthash:8].bundle.css',
    }),
    // 优化并压缩 css 资源
    new CSSMinimizerPlugin({}),
    // 多线程打包 js
    new HappyPack({
      ...happypackCommonConfig,
      id: 'js',
      use: [`babel-loader?${JSON.stringify({
        presets: ['@babel/preset-env'],
        plugins: ['@babel/plugin-transform-runtime'],
      })}`],
    }),
    // 多线程打包 css
    new HappyPack({
      ...happypackCommonConfig,
      id: 'css',
      loaders: [{
        path: 'css-loader',
        options: {
          importLoaders: 1,
        },
      }],
    }),
    // 浏览器在请求资源时不发送用户的身份凭证
    new HtmlWebpackInjectAttributesPlugin({
      crossorigin: 'anonymous',
    }),
  ],
  optimization: {
    // 使用 terserWebpackPlugin 的并发和缓存，提升压缩阶段性能
    // 清除 console.log
    minimize: true,
    minimizer: [
      new TerserWebpackPlugin({
        cache: true, // 启用缓存加速
        parallel: true, // 启用多线程并行处理
        terserOptions: {
          compress: {
            drop_console: true, // 清除 console.log
          },
        },
      }),
    ],
  }
})

module.exports = webpackConfig
