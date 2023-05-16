/*
 * @Description: 全局配置信息
 * @Author: 张金荣
 * @Date: 2023-05-18 13:20:35
 * @LastEditors: 张金荣
 * @LastEditTime: 2023-05-18 18:36:21
 */
const path = require('path');

module.exports = {
  Port: 3000, // 启动端口
  staticDir: path.resolve('./public'), // 静态资源路径
  uploadDir: path.join(__dirname, path.resolve('public/')), // 上传文件路径
  // 数据库连接设置
  dbConfig: {
    connectionLimit: 10,
    host: 'localhost',
    user: 'root',
    password: 'zjr',
    database: 'storeDB'
  }
}