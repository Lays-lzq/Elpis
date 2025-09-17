module.exports = (app) => {
  return {
    // 判断是否本地
    isLocal() {
      return process.env_ENV === 'local'
    },
    // 判断是否测试
    isBeta() {
      return process.env_ENV === 'beta'
    },
    // 是否生产环境
    isProduction() {
      return process.env_ENV === 'production'
    },
    // 获取当前环境
    get() {
      return process.env_ENV || 'local'
    }
  }
}
