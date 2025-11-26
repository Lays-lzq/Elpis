const md5 = require('md5')
import { ElMessage } from 'element-plus'
import Axios from 'axios'

/**
 * 前端封装 curl 方法
 * @param object options 请求参数
 * @param {string} options.url 请求地址
 * @param {object} params 请求参数
 * @returns {Promise}
 */

const curl = ({
  url, // 请求地址
  method = 'post', // 请求方法
  headers = {}, // 请求头
  query = {}, // url query
  data = {}, // post body
  responseType = 'json', // 响应类型
  timeout = 60000, // 请求超时时间
  errorMessage = '网络异常 请稍后重试', // 错误信息
}) => {
  // 接口签名处理（让接口变动态）
  const signKey = 'asd123asd123a123sda123s123das123d123asd123123'
  const st = Date.now()
  // 构造请求参数
  const ajaxSetting = {
    url,
    method,
    params: query,
    data,
    responseType,
    timeout,
    headers: {
      ...headers,
      s_sign: md5(`${signKey}_${st}`),
      s_t: st,
    },
  }
  return Axios.request(ajaxSetting).then(response => {
    const resData = response.data || {}

    // 后端API返回格式
    const { success, code, message, data, metadata } = resData
    // 失败
    if (!success) {
      if (code === 442) {
        ElMessage.error('请求参数错误')
      } else if (code === 445) {
        ElMessage.error('请求不合法')
      } else if (code === 50000) {
        ElMessage.error(message)
      } else {
        ElMessage.error(errorMessage)
      }
      console.error(message)
      return Promise.resolve({ success, code, message, data })
    }

    // 成功
    return Promise.resolve({ success, code, message, data, metadata })
  }).catch(error => {
    const { message } = error
    if (message.match(/timeout/)) {
      return Promise.resolve({
        success: false,
        code: 504,
        message: 'Request Timeout',
      })
    }

    return Promise.resolve(error)
  })
}

export default curl
