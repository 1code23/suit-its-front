/*
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-21 09:59:53
 * @Description: 
 * @FilePath: \suit-its-front\src\store\modules\intelHighway.ts
 * @LastEditTime: 2025-05-29 14:09:05
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
 */
import { defineStore } from 'pinia';
const useIntelHighwayStore = defineStore('intelHighway',{
  state: () => ({
    activePage:'comprehensiveOverview',
    showEventDetailProgress:false,//是否展示应急事件进度条
    leftExpandButtonIsExpand:false,//是否展开左侧面板
    rightExpandButtonIsExpand:false,//是否展开右侧面板

    // 弹框
    dialogNodes: [],
    eventDetail:{},//应急事件--点击的某条事件的信息
    execute:{},//应急事件--点击的某条事件进展信息
  }),
  getters: {},
})
export default useIntelHighwayStore