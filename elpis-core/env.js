module.exports = (app) => {
  return {
    // 判断是否本地
    isLocal() {
      return process.env._ENV === 'local'
    },
    // 判断是否测试
    isBeta() {
      return process.env._ENV === 'beta'
    },
    // 是否生产环境
    isProduction() {
      return process.env._ENV === 'production'
    },
    // 获取当前环境
    get() {
      return process.env._ENV || 'local'
    }
  }
}
