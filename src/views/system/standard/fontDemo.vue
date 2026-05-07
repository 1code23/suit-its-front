<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2023-04-10 10:14:40
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-04-25 14:19:42
 * @FilePath: \suit-admin\src\views\system\standard\fontDemo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <h3 id="2">2.字体使用</h3>
    <h4>中文/英文/数字：思源黑体</h4>
    <div>
      <div style="display: inline-block; margin-right: 60px">
        <div style="color: var(--el-text-color-primary); font-size: 14px;margin-bottom:5px;">中文</div>
        <div style="border: 1px solid #707070;padding:10px;">
          <div class="common" style="margin-bottom:5px;height:60px;width:80px;padding: 0 16px;border-bottom: 1px solid #707070;font-size:40px;">
          思</div>
          <div class="common" style="text-align: center;font-size:14px;">思源黑体</div>
        </div>
      </div>
      <div style="display: inline-block; margin-right: 60px">
        <div style="color: var(--el-text-color-primary); font-size: 14px;margin-bottom:5px;">英文</div>
        <div style="border: 1px solid #707070;padding:10px;">
          <div class="common" style="margin-bottom:5px;height:60px;width:80px;padding: 0 16px;border-bottom: 1px solid #707070;font-size:40px;">
          Aa</div>
          <div class="common" style="text-align: center;font-size:14px;">ROBOTO</div>
        </div>
      </div>
      <div style="display: inline-block; margin-right: 60px">
        <div style="color: var(--el-text-color-primary); font-size: 14px;margin-bottom:5px;">数字</div>
        <div style="border: 1px solid #707070;padding:10px;">
          <div class="common" style="margin-bottom:5px;height:60px;width:80px;padding: 10px 16px;border-bottom: 1px solid #707070;font-size:26px;">
          123</div>
          <div class="common" style="text-align: center;font-size:14px;">ROBOTO</div>
        </div>
      </div>
    </div>
    <h4>字体大小</h4>

    <ul style="padding-left: 0;" class="fontTable">
      <li class="common" v-for="(item, index) in fontSizeData" :key="index" style="list-style: none;display: flex;justify-content: start;align-items: center;
      " :style="{'font-size' : item.size? item.size +'px' : 14+'px' }">
        <div style="width: 56px;margin-right: 52px;">{{ item.size?item.size+'px':'字体大小'}}</div>
        <div style="width: 282px;margin-right: 62px;">{{ item.weigth?item.weigth:'字重' }}</div>
        <div style="width: 56px;margin-right: 107px;">{{ item.size?item.size+8+'px':'字体行高' }}</div>
        <div style="width: 350px;"> {{ item.use }}  </div>
      </li>
    </ul>

    <div style="display: flex;">
      <div style="width: 56px;margin-right: 52px;"><div class = "nodeMenu"><el-icon><MoreFilled/></el-icon></div> </div>
        <div style="width: 282px;margin-right: 62px;"><div class = "nodeMenu"><el-icon><MoreFilled/></el-icon></div> </div>
        <div style="width: 56px;margin-right: 107px;"> <div class = "nodeMenu"><el-icon><MoreFilled/></el-icon></div></div>
        <div style="width: 350px;"> <div class = "nodeMenu"><el-icon><MoreFilled/></el-icon></div>
        </div>
      </div>
  </div>
</template>
  <script lang="ts">
export default {
  name: 'fontDemo'
};
</script>
<script setup lang="ts">
 import { size } from 'mathjs';
import {ref,reactive,toRefs} from 'vue'
 const state = reactive({
  fontSizeData : [
      {
      use:'字体应用'
    }
    ,
    {
      size : 12,
      weigth:'Regular',
      use:'小型按钮，次要文字'
    },
    {
      size : 14,
      weigth:'Regular、Medium',
      use:'表格字体，输入框设计内文字、按钮文字、左侧导航菜单'
    },
    {
      size : 16,
      weigth:'Regular、Medium',
      use:'表头、树结构标题'
    },
    {
      size : 18,
      weigth:'Regular、Medium',
      use:'二级标题'
    },
    {
      size : 20,
      weigth:'Regular、Medium、Blod',
      use:'弹出框标题，一级标题'
    },
    {
      size : 22,
      weigth:'Regular、Medium、Blod',
      use:'左上角系统名称字体'
    },
    {
      size : 24,
      weigth:'Regular、Medium、Blod',
      use:'大标题、重要内容'
    },

  ] as any,
 })
 const {fontSizeData}= toRefs(state)
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.fontTable li:first-child{
  position: relative;
  padding-bottom: 16px;
  margin-bottom: 17px;
  &::after{
    content: "";
    width: 942px;
    position: absolute;
    bottom: 0;
    left: 0;
    width: 942px;
    height: 1px;;
    background-color: var(--el-border-color-dark);
  }
}

.fontTable li:nth-child(n+3) {
  margin-top:27px;
  margin-bottom: 27px;
}

.nodeMenu{
    width: 0;
    position: relative;
    left: 8px;
    top:-8px;
    transform : rotate(0.25turn);
  }

.common {
  color: var(--el-text-color-primary);
}
</style>