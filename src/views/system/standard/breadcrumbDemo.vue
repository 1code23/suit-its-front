<template>
    <div class="app-container">
        <h3 id="10">10.面包屑</h3>
        <h4>适用于广泛的基础写法</h4>
        <div class="button-card divide">
            <div class="button-card-button-area">
                <el-breadcrumb :separator-icon="ArrowRight">
                  <el-breadcrumb-item><span  class="crumpFont">BIM管理</span> </el-breadcrumb-item>
                  <el-breadcrumb-item
                    ><span class="crumpFont">BIM管理</span></el-breadcrumb-item
                  >
                  <el-breadcrumb-item><span class="crumpFont">BIM管理</span></el-breadcrumb-item>
                  <el-breadcrumb-item><span class="crumpFont" style="color:#1A98FE;">二级菜单</span></el-breadcrumb-item>
                </el-breadcrumb>
            </div>
            <div class="button-card-text-area">图标分隔符</div>
        </div>
    </div>
</template>
<script lang="ts">
export default {
  name: 'breadCrumbDemo'
};
</script>

<script lang="ts" setup>
import { ref ,reactive,onMounted,toRefs} from "vue" 
import { ArrowRight } from '@element-plus/icons-vue'

</script>


<style lang="scss" scoped>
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
  .crumpFont{
    width: 45px;
    height: 17px;
    font-size: 12px;
    cursor: pointer;
    font-weight: 400;
    color: var(--el-text-color-secondary);
    line-height: 22px;
    -webkit-background-clip: text;
  }
}

.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;
}
</style>