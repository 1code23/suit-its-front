<template>
  <el-table :data="tableData" border stripe style="width: 100%" ref="tableRef" highlight-current-row>
    <el-table-column type="selection" width="95" />
    <el-table-column label="名称" sortable property="name" width="350">
      <template #default="scope">
        <img :src="getImgUrl(scope.row.type)" alt="" class="node" @click="clickHandle(scope.row)">
        <div v-if="scope.row.isEdit" class="edit">
          <el-input v-model="scope.row.name" type="text" placeholder="请输入名称" maxlength="255" clearable ></el-input>
          <i class="iconfont icon-close1" @click="close(scope)"></i>
          <i class="iconfont icon-a-lianhe172" @click="save(scope.row)"></i>
        </div>
        <span class="name" v-else @click="clickHandle(scope.row)">{{ scope.row.name }}</span>
      </template>
    </el-table-column>
    <el-table-column property="createUserName" label="创建者"/>
    <el-table-column property="updateUserName" label="修改者"/>
    <el-table-column property="recordUpdateDate" label="修改时间" sortable>
      <template #default="scope">
        {{ parseTime(scope.row.recordUpdateDate) }}
      </template>
    </el-table-column>
    <el-table-column fixed="right" label="操作" width="120">
      <template #default="scope">
        <el-tooltip
          effect="light"
          :content="item.label"
          placement="top"
          v-for="(item, index) in operateList"
          :key="index"
        >
        <span class="actionIcon">
          <i v-if="item.filter(scope)" class="iconfont oper-icon" :class="item.class" @click="item.click(scope);operateClick(item, scope.row.name)"></i>
        </span>
        </el-tooltip>
      </template>
    </el-table-column>
  </el-table>
</template>
<script lang="ts">
export default {
  name: 'Table'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, PropType, ref } from 'vue';
import { ProjectDocCategory, ProjectDocInfo } from '@/types';
import { parseTime } from '@/utils';
const {proxy}: any = getCurrentInstance();

const props = defineProps({
  tableData: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  operateList: {
    type: Array as PropType<any[]>,
    default: () => []
  }
})
const emits = defineEmits(['save', 'click', 'update:tableData', 'close'])

  let formData = ref<ProjectDocCategory | ProjectDocInfo>({});
  let copyName = ref<string>('');
  onMounted(() => {

  })

  function getImgUrl(type: string) {
    const url = type === 'doc_category' ? 'rootnode' : 'file';
    return new URL(`/src/assets/img/${url}.png` , import.meta.url).href;
  }

  function operateClick(val: any, name: string) {
    if(val.label === '编辑') {
      copyName.value = name;
    } else {
      copyName.value = '';
    }
  }

  // close
  function close(val: any) {
    // 判断该条数据是否保存过了
    if(val.row.id) {
      // 还原
      val.row.name = copyName.value;
      val.row.isEdit = false;
    } else {
      // 删除
      emits('close');
    }
  }

  // save
  function save(val: any) {
    emits('save', val);
  }

  // 点击名称执行方法
  function clickHandle(val: any) {
    emits('click', val);
  }

  // 获取table实例
  function getTableRef() {
    return proxy.$refs.tableRef
  }

  defineExpose({
    getTableRef
  })
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
.actionIcon{
  margin-right: 16px;
  cursor: pointer;
}
:deep(.cell) {
  .node {
    margin-right: 8px;
    cursor: pointer;
  }
  .name {
    cursor: pointer;
  }
  .edit {
    width: calc(100% - 50px);
    display: inline-flex;
    justify-content: center;
    align-items: center;
    // color: map.get($icon-color, '');
    color:var(--icon-color-default);

    .el-input {
      width: 80%;

      .el-input__inner {
        color: var(--el-text-color-placeholder);
        font-size: 14px;
      }
    }

    i {
      cursor: pointer;
    }

    .icon-close1 {
      margin-left: 10px;
      margin-right: 20px;
    }
  }
}
</style>
