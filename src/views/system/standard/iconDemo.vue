<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2023-04-10 10:15:04
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-04-25 14:20:03
 * @FilePath: \suit-admin\src\views\system\standard\iconDemo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <h3 id="3">3.图标</h3>
    <h4>图标尺寸</h4>
    <h4>所有图标范围尺寸n*2px,常规尺寸为20*20px、18*18px、16*16px</h4>
    <div style="display: flex;justify-content: space-between;">
      <div v-for="(item, index) in iconData" :key="index" style="display: flex;align-items: center;">
        <img :src="item.img1"> 
        <img :src="item.img2"> 
      </div>
    </div>
  </div>
</template>
  <script lang="ts">
export default {
  name: 'iconDemo'
};
</script>
<script setup lang="ts">
import {ref,reactive,toRefs} from 'vue'
import iconUse0 from '@/assets/img/iconUse0.png'
import iconUse0_20px from '@/assets/img/iconUse0(20px).png'
import iconUse1 from '@/assets/img/iconUse1.png'
import iconUse1_18px from '@/assets/img/iconUse1(18px).png'
import iconUse2 from '@/assets/img/iconUse2.png'
import iconUse2_16px from '@/assets/img/iconUse2(16px).png'

const state = reactive({
  iconData : [
    {
      img1 : iconUse0,
      img2 : iconUse0_20px
    }as any,
    {
      img1 : iconUse1,
      img2 : iconUse1_18px
    }as any,
    {
      img1 : iconUse2,
      img2 : iconUse2_16px
    }as any,

  ] as any
})
const {iconData} = toRefs(state)
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
</style>