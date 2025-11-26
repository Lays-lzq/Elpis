const glob = require('glob')
const path = require('path')
const { VueLoaderPlugin } = require('vue-loader')
const webpack = require('webpack')
const HtmlWebpackPlugin = require('html-webpack-plugin')

// 动态构造 pageEntries 和 htmlWebpackPluginList
const pageEntries = {}
const htmlWebpackPluginList = []

// 获取 app.pages 目录下所有入口文件 （entry.xx.js）
const entryList = path.resolve(process.cwd(), './app/pages/**/entry.*.js')
glob.sync(entryList).forEach(file => {
  const entryName = path.basename(file, '.js')
  // 构造 entry
  pageEntries[entryName] = file
  // 构造最终渲染的页面文件
  htmlWebpackPluginList.push(new HtmlWebpackPlugin({
    // 产物（最总模版） 输出路径
    filename: path.resolve(process.cwd(), './app/public/dist/', `${entryName}.tpl`),
    // 指定要使用的模版文件
    template: path.join(process.cwd(), './app/view/entry.tpl'),
    // 要注入的代码块
    chunks: [entryName],
  }))
})
/**
 * webpack 基础配置
 */
module.exports = {
  // 入口配置
  entry: {
    // 'entry.page1': './app/pages/page1/entry.page1.js',
    // 'entry.page2': './app/pages/page2/entry.page2.js',
    ...pageEntries,
  },
  // 模块解析配置（决定要加载解析哪些模块 以及用什么方式去解析）
  module: {
    rules: [
      {
        test: /\.vue$/,
        use: {
          loader: 'vue-loader',
        }
      },
      {
        test: /\.js$/,
        include: [
          // 只对业务代码进行 babel， 加快 webpack 打包速度
          path.join(process.cwd(), './app/pages'),
        ],
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.(png|jpg|gif|svg|jpeg)(\?.+)?$/,
        use: {
          loader: 'url-loader',
          options: {
            limit: 300,
            esModule: false,
          },
        }
      },
      {
        test: /\.less$/,
        use: ['vue-style-loader', 'css-loader', 'less-loader'],
      },
      {
        test: /\.css$/,
        use: ['vue-style-loader', 'css-loader'],
      },
      {
        test: /\.(eot|ttf|woff|woff2)(\?.+)?$/,
        use: ['file-loader'],
      },
    ],
  },
  // 产物输出路径, 因为开发生产环境输出不一致 所以在对应配置文件中动态设置
  output: {},
  // 配置模块解析的具体行为（定义 webpack 在打包时 如何找到并解析具体模块的路径）
  resolve: {
    extensions: ['.js', '.vue', '.less', '.css'],
    alias: {
      '@': path.join(process.cwd(), './app/pages'),
      $pages: path.join(process.cwd(), './app/pages'),
      $common: path.join(process.cwd(), './app/pages/common'),
      $widgets: path.join(process.cwd(), './app/pages/widgets'),
      $store: path.join(process.cwd(), './app/pages/store'),
    },
  },
  // 配置 webpack 插件
  plugins: [
    // 处理 .vue 文件 这个文件是必须的
    // 它的职能是将你定义过的其他规则复制并应用到 .vue 文件里
    // 例如， 如果有一条匹配规则 /\.js$/ ， 那么它会应用到 .vue 文件里的 <script> 代码块中
    new VueLoaderPlugin(),
    // 把第三方库暴露到 window context 中
    new webpack.ProvidePlugin({
      Vue: 'vue',
      axios: 'axios',
      _: 'lodash',
    }),
    // 初始化全局常量
    new webpack.DefinePlugin({
      // 'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
      __VUE_OPTIONS_API__: true, // 支持 vue 解析 options API
      __VUE_PROD_DEVTOOLS__: false, // 禁用 vue 的开发工具
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false, // 禁用生产环境显示 "水合" 信息
    }),
    // // 构造最终渲染的页面模版
    // new HtmlWebpackPlugin({
    //   // 产物（最总模版） 输出路径
    //   filename: path.resolve(process.cwd(), './app/public/dist/', 'entry.page1.tpl'),
    //   // 指定要使用的模版文件
    //   template: path.join(process.cwd(), './app/view/entry.tpl'),
    //   // 要注入的代码块
    //   chunks: ['entry.page1'],
    // }),
    // new HtmlWebpackPlugin({
    //   filename: path.resolve(process.cwd(), './app/public/dist/', 'entry.page2.tpl'),
    //   template: path.join(process.cwd(), './app/view/entry.tpl'),
    //   chunks: ['entry.page2'],
    // }),
    ...htmlWebpackPluginList,
  ],
  // 配置打包输出优化（代码分割， 模块合并， 缓存， TreeShaking， 压缩等优化策略）
  optimization: {
    /**
     * 把 js 文件打包成3种类型
     * 1. vendor: 第三方库 基本不会改动 除非依赖升级
     * 2. common: 业务公共代码 基本不会改动
     * 3. entry.{page}: 业务代码的差异部分 经常改动
     * 目的：把改动和引用频率不一样的 js 区分出来，已到达更好的利用浏览器缓存的效果
     */
    splitChunks: {
      chunks: 'all', // 对同步和异步模块都进行分割
      maxAsyncRequests: 10, // 每次异步请求最大异步并行请求数
      maxInitialRequests: 10, // 入口点的最大并行请求数
      minSize: 20000, // 最小分割大小
      cacheGroups: {
        vendor: {  // 第三方依赖库
          test: /[\\/]node_modules[\\/]/,  // 打包 node_modules 目录下的文件
          name: 'vendor', // 模块名称
          priority: 20, // 优先级 数字越大 优先级越高
          enforce: true, // 强制执行
          reuseExistingChunk: true, // 是否复用已有的 chunk
        },
        common: {  // 业务公共模块代码
          test: /[\\/]app[\\/]pages[\\/]common[\\/]/,
          name: 'common', // 模块名称
          minChunks: 2, // 被两处引用即被归为公共模块
          minSize: 1, // 最小分割文件大小 字节
          priority: 10, // 优先级 数字越大 优先级越高
          reuseExistingChunk: true, // 是否复用已有的 chunk
        }
      },
    },
    // 将webpack 运行时的代码 打包到 runtime 中
    runtimeChunk: {
      name: 'runtime',
    },
  },
}
