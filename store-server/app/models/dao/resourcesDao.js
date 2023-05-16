/*
 * @Description: 资源模块数据持久层
 * @Author: 张金荣
 * @Date: 2023-05-18 13:20:35
 * @LastEditors: 张金荣
 * @LastEditTime: 2023-05-18 18:36:21
 */
const db = require('./db.js');

module.exports = {
  // 连接数据库获取轮播图数据
  Carousel: async () => {
    const sql = 'select * from carousel';
    return await db.query(sql, []);
  }
}