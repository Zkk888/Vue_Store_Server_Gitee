/*
 * @Description: 配置文件
 * @Author: 张金荣
 * @Date: 2023-05-18 13:20:35
 * @LastEditors: 张金荣
 * @LastEditTime: 2023-05-18 18:36:21
 */
module.exports = {
  publicPath: './',
  devServer: {
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3000/', // 本地后端地址
        //target: 'http://101.132.181.9:3000/', // 线上后端地址
        changeOrigin: true, //允许跨域
        pathRewrite: {
          '^/api': ''
        }
      }
    }
  }
}