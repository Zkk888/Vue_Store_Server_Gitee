/*
 * @Description: 资源模块控制器
 * @Author: 张金荣
 * @Date: 2023-05-18 13:20:35
 * @LastEditors: 张金荣
 * @LastEditTime: 2023-05-18 18:36:21
 */
const resourcesDao = require('../models/dao/resourcesDao');
module.exports = {
  /**
   * 获取轮播图数据
   * @param {Object} ctx
   */
  Carousel: async ctx => {
    let carousel = await resourcesDao.Carousel();
    ctx.body = {
      code: '001',
      carousel
    }
  }
}