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
      <h3 id="4">4.按钮</h3>
      <h4>按钮尺寸一般为80*32px,高度固定,长度可根据页面情况适当调整。</h4>
      <div style="display: flex;justify-content: space-between;">
        <div v-for="(item, index) in buttonData" :key="index">
            <div style="font-size: 24px;font-weight: 400;text-align: center;margin-bottom: 20px;"> 按钮尺寸 <span style="margin-left: 20px;">{{ item.size }}</span></div>
            <div style="height: 40px;display: flex;align-items: center;">
                <span class="promptFont">常规按钮</span>
                <el-button type="primary" class="buttonItem" :class="'size' + item.size">确定</el-button>
                <el-button type="primary" :icon="CirclePlus" class="buttonItem" :class="'size' + item.size">添加</el-button>
                <el-button class="buttonItem" :class="'size' + item.size">取消</el-button>
            </div>

            <div style="margin: 30px 0 30px 0;height: 40px;display: flex;align-items: center;">
                <span class="promptFont">下拉按钮</span>
                <el-dropdown trigger="click"
                :popper-class="'dropMenu' + item.size" 
                :popper-options="{modifiers:[{name: 'offset',options: {offset: [0, 0],}}]}"
                >
                    <el-button type="primary" :class="['size' + item.size,'buttonItem']">
                        下拉<el-icon class="el-icon--right"><arrow-down /></el-icon>
                    </el-button>
                    <template #dropdown>
                        <el-dropdown-menu>
                        <el-dropdown-item>示例1</el-dropdown-item>
                        <el-dropdown-item>示例2</el-dropdown-item>
                        <el-dropdown-item>示例3</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>

                <el-dropdown trigger="click" :popper-class="'dropMenu' + item.size"
                :popper-options="{modifiers:[{name: 'offset',options: {offset: [0, 0],}}]}"
                >
                    <el-button  class="buttonItem" :class="'size' + item.size">
                        下拉<el-icon class="el-icon--right"><arrow-down /></el-icon>
                    </el-button>
                    <template #dropdown>
                        <el-dropdown-menu>
                        <el-dropdown-item>示例1</el-dropdown-item>
                        <el-dropdown-item>示例2</el-dropdown-item>
                        <el-dropdown-item>示例3</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>

            <div style="height: 40px;display: flex;align-items: center;" :class="'switchBox' +item.size">
                <span class="promptFont">按钮开关</span>
                <el-switch
                    class="buttonItem"
                    v-model= "item.value0"
                    inline-prompt
                    active-text="启用"
                    inactive-text="关闭"
                    :size="getSize(item.size)"
                />
                <el-switch 
                    v-model= "item.value1"
                    inline-prompt
                    active-text="启用"
                    inactive-text="关闭" 
                    class="el-switch-fill"       
                    :size="getSize(item.size)"
                />
            </div>
        </div>
      </div>
      
    </div>
  </template>
    <script lang="ts">
  export default {
    name: 'buttonDemo'
  };
  </script>
  <script setup lang="ts">
  import {ref,reactive,toRefs} from 'vue'
  import { CirclePlus} from '@element-plus/icons-vue'
  const state = reactive({
    buttonData : [
      {
        size : 'L',
        value0 : true,
        value1 : true
      }as any,

      {
        size : 'M',
        value0 : true,
        value1 : true
      }as any,
      {
        size : 'S',
        value0 : true,
        value1 : true
      }as any,
    ] as any,
  })
  const {buttonData,} = toRefs(state)

  function getSize(size: string) {
    switch(size) {
      case 'L':
        return 'large'
      case 'M':
        return 'default'
      case 'S':
        return 'small'
    }
  }
  </script>
  <style rel="stylesheet/scss" lang="scss" scoped>
.buttonItem{
    margin-right: 10px;
  }
  .promptFont{
    display: inline-block;
    width: 64px;
    font-size: 16px;
    color: var(--el-text-color-secondary);
    margin-right: 27px;
  }

  .sizeL {
    width: 90px;
    height: 40px;
    font-size: 16px !important;
  }
  .sizeS {
    width: 60px;
    height: 22px;
    font-size: 12px !important;
  }

//下拉菜单修改
:deep .el-dropdown-menu__item {
  width:78px;
  height: 30px;
}

</style>