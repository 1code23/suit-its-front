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
    <h3 id="5">5.选择</h3>
    <!-- <h4>按钮尺寸一般为80*32px,高度固定,长度可根据页面情况适当调整。</h4> -->
    <div class="button-card divide">
    <div class="button-card-button-area" style="padding-left:40px;padding-top:30px;">
      <p style="font-size: 14px;">单选</p>
      <div class="mb-2 flex items-center text-sm">
        <el-radio-group v-model="radio1" class="ml-4">
          <el-radio label="1" size="large">选中</el-radio>
          <el-radio label="2" size="large">未选中</el-radio>
          <el-radio label="3" size="large" disabled>禁用</el-radio>
        </el-radio-group>
      </div>
    </div>
    <div class="button-card-text-area" style="padding:20px 40px;">
      <p>适用于在多个互斥的选项中选择的场景</p>
    </div>
  </div>

  <div class="button-card">
    <div class="button-card-button-area" style="padding-left:40px;padding-top:30px;">
      <p style="font-size: 14px;">多选</p>
      <div>
      <el-checkbox v-model="checked1" label="非勾选态" size="large"/>
      <el-checkbox v-model="checked2" label="未确定态" size="large" indeterminate/>
      <el-checkbox v-model="checked3" label="勾选态" size="large"/>
      <el-checkbox v-model="checked4" label="禁用" size="large" disabled/>
    </div>
    </div>
    <div class="button-card-text-area" style="padding:20px 37px;">
      <p>适用于多个勾选框绑定到同一个数组的情景，通过是否勾选来表示这一组选项中选中的项。</p>
    </div>
  </div>
     
  </div>
</template>
  <script lang="ts">
export default {
  name: 'checkDemo'
};
</script>
<script setup lang="ts">
import {ref,reactive,toRefs} from 'vue'
import { CirclePlus} from '@element-plus/icons-vue'
const state = reactive({
  value : true,
  radio1 : '1',
  checked1 : false,
  checked2 : false,
  checked3 : true,
  checked4 : false,
})
const {value,radio1,checked1,checked2,checked3,checked4} = toRefs(state)
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.button-card {
width: calc((100% - 20px)/2);
border-radius: 4px;
background: white;
border: 1px solid var(--el-border-color-lighter);
display: inline-block;
margin-bottom: 2%;
}
.button-card-button-area {
border-bottom: 1px solid var(--el-border-color-lighter);
padding: 30px 40px;
}
.button-card-text-area {
padding: 20px 40px;
font-size: 14px;
}

.divide {
margin-right:20px;
}

</style>