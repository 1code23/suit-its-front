<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-04-28 10:07:25
 * @Description:空间监测配置表格
 * @FilePath: \suit-its-front\src\views\project\projectManage\measureControlConfig\spacePage\tableTree\index.vue
 * @LastEditTime: 2025-04-28 14:28:24
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="table-tree-list">
    <!-- :tree-props="{ children: 'child' }" -->
    <el-table style="height:500px"
          :data="tableDataTree"
          row-key="id"  lazy
          :load='handleLoad'
          border
          stripe
          size="mini"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        >
          <el-table-column prop="name" label="空间名称" min-width="100px">
            <template #default="scope">
              {{scope.row.name}}
              <div
                :class="[scope.row.treeLevel > 1 ? 'is-parent-line' : '']"
              ></div>
              <div :class="[!scope.row.leaf ? 'is-child-line' : '']"></div>
              <div
                v-for="(item, index) in scope.row.peerClass || []"
                :key="index"
                :class="[item]"
              ></div>
              <div v-if="scope.row.treeLevel == 3" class="disfr ac">
                <div class="lever3Div">{{ scope.row.name }}</div>
                <div class="lever3Div">{{ scope.row.code }}</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="code1" label="空间类型">
            <template #default="scope">
              {{getNameByCode(scope.row.entity?.structureType,'space_type')}}
            </template>
            </el-table-column>
          <el-table-column prop="code2" label="预设结构图编码">
            <template #default="scope">
              {{scope.row.linkList.map(item=>item.code).join(';')||'--'}}
            </template>
          </el-table-column>
          <el-table-column prop="code3" label="专题名称">
            <template #default="scope">
               {{scope.row.linkList.map(item=>item.name).join(';')||'--'}}
            </template>
          </el-table-column>
          <el-table-column prop="code" label="关联">
            <template #default="scope">
              <div>
                <el-icon
                  v-if="scope.row.leaf"
                  @click="associationBtn(scope.row)"
                  ><Connection
                /></el-icon>
                <el-icon
                  v-if="!scope.row.leaf"
                  @click="cancelAssociationBtn(scope.row)"
                  ><Link
                /></el-icon>
              </div>
            </template>
          </el-table-column>
        </el-table>
  </div>
</template>

<script lang='ts' setup>
import {getNameByCode} from '@/utils'
defineProps({
  tableDataTree:{
    type:Array,
    default:()=>[]
  }
})
const emits = defineEmits(['handleLoad'])
// 加载
const handleLoad = (row:any,treeNode: unknown,resolve: (data:any[]) => void)=>{
  emits('handleLoad',row,treeNode,resolve)
}
</script>

<style lang='scss' scoped>
.table-tree-list{

}
</style>