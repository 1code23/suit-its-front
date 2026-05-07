<template>
  <div class="more-class">
    <div class="left-content">
      <div class="search-content">
        <el-input style="width: 200px;" v-model="keyword" placeholder="组合包名称" clearable @clear="getTableList">
          <template #suffix>
            <i
              class="el-icon el-input__icon"
              style="cursor: pointer"
              @click="getTableList"
            >
              <svg
                viewBox="0 0 1024 1024"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill="currentColor"
                  d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704z"
                ></path>
              </svg>
            </i>
          </template>
        </el-input>
      </div>

      <el-table ref="tableRef" :data="dataList" border stripe size="mini" max-height="450" @selection-change="handleSelectionChange" @row-click="handleRowClick" :reserve-selection="true" row-key="id">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="name" label="组合包名称"/>
        <el-table-column prop="count" label="已含策略"/>
        <el-table-column label="是否启用">
          <template #default="scope">
            <el-tag v-if="scope.row.enable" type="success">启用</el-tag>
            <el-tag v-else type="danger">停用</el-tag>
          </template>
        </el-table-column>
      </el-table>

      <!-- <Pagination :total="paging.total" :limit="paging.pageSize" :page="paging.currPage" :pageSizes="[10, 15, 50, 100]" @pagination="currentChange"></Pagination> -->
    </div>

    <div class="right-content">
      <div class="top-info">
         <h4>{{ currRow.name || '' }}【已含策略：{{ currRow.count || 0 }}】</h4>
        <div class="info-text">{{ currRow.description || '' }}</div>
      </div>

      <div class="tactics-content">
        <div v-for="(item, index) in configList" :key="index" class="tactics-item">
          <div class="tactics-header">
            <h4>{{ item.deviceTypeName }}</h4>
          </div>
          <div v-for="(item1, index1) in item.children" :key="index1" class="desc-content">
            <div class="desc-header">
              <div class="desc-title">{{ item1.name }}</div>
              <div class="label-list">
                <div class="label-item active">{{ item1.typeStr }}</div>
                <div v-for="(item2, index2) in item1.sceneList" :key="index2" class="label-item">{{ item2 }}</div>
              </div>
            </div>
            <div class="desc-container">
              <div class="desc-text">
                <template v-if="item1.ruleList && item1.ruleList.length">
                  <div class="label">通过起点位置定位设备【双向路段】</div>
                  <div v-for="(item2, index2) in item1.ruleList" :key="index2" class="desc-info">
                    <div>距起点位置</div>
                    <div>{{ item2.minDistance || 0 }}m - {{ item2.maxDistance || 0 }}m</div>
                    <div>{{ item2.controlCommandName || '' }}</div>
                  </div>
                </template>
                <div v-else class="empty">
                  <img src="@/assets/img/icon-null.png" alt="..." />
                  <div>尚未配置策略方案</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref, onMounted, onBeforeUnmount, reactive, getCurrentInstance, nextTick} from "vue";
import { Search } from '@element-plus/icons-vue'
import {ElMessage, ElMessageBox, FormRules} from "element-plus";
import useStore from "@/store";
import {paginationObject} from "@/types";
import {listToTree} from "@/utils";

const { app } = useStore();
const { proxy }:any = getCurrentInstance();
const projectId = app.projectId;

const selectedRows = ref<Array<any>>([])
const currRow = ref<any>({})
const keyword = ref<string>('')
const dataList = ref<Array<any>>([])
const paging = ref<any>({
  currPage: 1,
  pageSize: 10,
  total: 0
})

onMounted(() => {
  getTableList()
})
const getTableList = async () => {
  dataList.value = []
  const { currPage, pageSize } = paging.value
  const api = await proxy.$api()
  const res = await api.api.opControlGroupRest.list.request({
    // currPage,
    // pageSize,
    params: {
      name:keyword.value
    }
  })
  if(res && res.success) {
    dataList.value = res.result.list || []
    paging.value.total = res.result.total
  } else {
    res && ElMessage.error(res.message);
  }
}

const currentChange = (val: any) => {
  paging.value.currPage = val.page;
  paging.value.pageSize = val.limit;
  getTableList();
}
// 处理多选变化
const handleSelectionChange = (val: any) => {
  selectedRows.value = val;
}
// 处理行点击事件
const handleRowClick = async (row: any) => {
  currRow.value = row;
  getConfigList(row.id)
}
// 获取选中的行数据
const getSelectRows= () => {
  return selectedRows.value;
}
const tableRef = ref<InstanceType<typeof ElTable>>()
const CurCheckStrategy=(data)=>{
  // 过滤多类设备组合包
  // const filteredData = data.filter(row => row.hasOwnProperty('count'));
  selectedRows.value = data;
  // 解决回显勾选框问题
  if (tableRef.value) {
    tableRef.value.clearSelection();
    data.forEach(row => {
      tableRef.value.toggleRowSelection(row, true);
    });
  }
}
const configList = ref<Array<any>>([])
const strategyPurposeList = ref<Array<any>>(app.dictMap['strategy_purpose'])
const strategySceneList = ref<Array<any>>(app.dictMap['strategy_scene'])
const getConfigList = async (id) => {
  configList.value = []
  const api = await proxy.$api()
  const res = await api.api.opControlGroupRest.getConfig.request({ id })
  if(res && res.success) {
    const tempArray = [] as Array<any>
    if (Array.isArray(res.result.strategyList)) {
      for (const item of res.result.strategyList) {
        const index = tempArray.findIndex(item1 => item1.deviceTypeId === item.deviceTypeId)
        let typeStr = ''
        let temp = null as any
        const sceneList = [] as Array<any>
        if (item.type) {
          temp = strategyPurposeList.value.find(item1 => item1.code === item.type)
          typeStr = temp ? temp.name : ''
        }
        for (let i = 0; i < 6; i++) {
          if (item[`ex${i + 1}`]) {
            temp = strategySceneList.value.find(item1 => item1.code === item[`ex${i + 1}`])
            if (temp) {
              sceneList.push(temp.name)
            }
          }
        }
        const data = { ...item, typeStr, sceneList }
        if (index !== -1) {
          tempArray[index].children.push(data)
        } else {
          tempArray.push({ deviceTypeId: item.deviceTypeId, deviceTypeName: item.deviceTypeName, id: item.id, children: [data] })
        }
      }
    }
    configList.value = tempArray
  } else {
    res && ElMessage.error(res.message);
  }
}
// 使用 defineExpose 暴露方法
defineExpose({
  getSelectRows,
  CurCheckStrategy
});
</script>

<style scoped lang="scss">
.more-class {
  display: flex;
  align-items: stretch;
  height: calc(100% - 49px) !important;
  > .left-content {
    border-right: 1px solid #d9d9d9;
    flex: 1;
    .search-content {
      margin: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    :deep(.el-table) {
      width: calc(100% - 24px);
      margin: auto;
      margin-bottom: 24px;
    }
    .bottom-tips {
      display: flex;
      align-items: center;
      margin-left: 24px;
      font-size: 12px;
      font-weight: 700;
      color: #262626;
      line-height: 16px;
      &::before {
        width: 8px;
        height: 8px;
        content: "";
        display: block;
        background: #1156be;
        border-radius: 50%;
        margin-right: 8px;
      }
    }
    :deep(.pagination-container) {
      display: block;
      float: initial !important;
    }
  }
  > .right-content {
    flex: 1;
    .top-info {
      padding: 24px;
      border-bottom: 1px solid #d9d9d9;
      h4 {
        margin: 0;
        font-size: 14px;
        font-weight: 700;
        color: #000;
      }
      .info-text {
        font-size: 12px;
        line-height: 17px;
        margin: 10px 0;
      }
    }
    .tactics-content {
      padding: 24px;
      box-sizing: border-box;
      height: calc(100% - 140px);
      max-height: 420px;
      overflow-y: auto;
      &::-webkit-scrollbar {
        display: none;
      }
    }
  }
}
.dialog {
  .dialog-content {
    display: flex;
    align-items: stretch;
    .left-content {
      border-right: 1px solid #d9d9d9;
      width: 627px;
      max-width: 627px;
      box-sizing: border-box;
      flex-shrink: 0;
      margin: 0;
      .top-table-content {
        padding: 0 25px;
      }
      h4 {
        font-size: 14px;
        font-weight: 700;
        color: #333333;
        line-height: 60px;
      }
      .search-form {
        margin-bottom: 14px;
        :deep(.el-form-item) {
          margin-top: 0;
          margin-right: 7px;
          width: 138px !important;
          &:last-of-type {
            margin-right: 0;
          }
        }
      }
      .el-table {
        margin-top: 0;
        :deep(.el-table__empty-block) {
          min-height: initial !important;
          height: 100% !important;
          background-size: 35% 100%;
        }
      }
      :deep(.pagination-container) {
        display: block;
        float: initial !important;
      }
    }
    .right-content {
      padding: 0 25px;
      flex: 1;
      .title-header {
        height: 56px;
        line-height: 56px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        h4 {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #333333;
        }
        div {
          font-size: 14px;
          font-weight: 400;
          color: #333333;
          span {
            color: #ff2c2c;
          }
        }
      }
      .tactics-content {
        max-height: 667px;
        overflow-y: auto;
        &::-webkit-scrollbar {
          display: none;
        }
      }
    }
  }
}
.desc-item-content {
  margin-top: 30px;
  border-top: 1px solid #d9d9d9;
  padding: 0 25px 30px;
  .desc-content {
    border: none;
  }
  .desc-header {
    padding-left: 0 !important;
    background: #fff !important;
    height: 24px;
    line-height: 24px;
    margin: 24px 0;
    width: 100% !important;
    max-width: initial !important;
    .label-list {
      max-width: inherit !important;
    }
  }
  .desc-text {
    padding: 0 !important;
  }
}
.desc-content {
  margin-bottom: 20px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  .desc-header {
    height: 40px;
    background: #e9e9e9;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-left: 20px;
    .desc-title {
      line-height: 40px;
      font-size: 12px;
      font-weight: 700;
      color: #000000;
      flex-shrink: 0;
    }
    .label-list {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      overflow-x: auto;
      max-width: 70%;
      &::-webkit-scrollbar {
        display: none;
      }
      .label-item {
        flex-shrink: 0;
        margin-right: 10px;
        background: #ee9f18;
        border-radius: 2px;
        font-size: 12px;
        font-weight: 400;
        color: #ffffff;
        line-height: 24px;
        padding: 0 12px;
        &.active {
          background: #37a51c;
        }
      }
    }
  }
  .desc-container {
    display: flex;
    .desc-text {
      flex: 1;
      padding: 12px 20px;
      .label {
        font-size: 12px;
        font-weight: 700;
        color: #262626;
        line-height: 16px;
        display: flex;
        align-items: center;
        &::before {
          width: 8px;
          height: 8px;
          content: "";
          display: block;
          background: #1156be;
          border-radius: 50%;
          margin-right: 8px;
        }
      }
      .desc-info {
        margin-left: 16px;
        margin-top: 10px;
        font-size: 12px;
        font-weight: 400;
        color: #262626;
        line-height: 16px;
        display: flex;
        align-items: center;
        > div {
          &:nth-of-type(1) {
            width: 80px;
          }
          &:nth-of-type(2) {
            width: 193px;
          }
        }
      }
      .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
        div {
          margin-top: 5px;
          font-size: 12px;
          font-weight: 400;
          color: #262626;
          line-height: 17px;
        }
        img {
          width: 56px;
        }
      }
    }
  }
}
.tactics-item {
  .tactics-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fafafa;
    border-radius: 4px;
    line-height: 36px;
    padding: 0 20px;
    margin-bottom: 12px;
    h4 {
      margin: 0;
      font-size: 12px;
      font-weight: 700;
      color: #000000;
    }
  }
}
:deep(.el-form-item__label) {
  text-align-last: initial;
}
:deep(.el-dialog) {
  .el-dialog__header {
    height: 50px;
    line-height: 50px;
    background-color: #fafafa;
    padding: 0 16px 0 19px !important;
    display: flex;
    align-items: center;
    justify-content: space-between;
    > button {
      position: static;
    }
  }
  .el-dialog__body {
    background: #fff;
    padding: 0 !important;
  }
  .el-dialog__footer {
    border-top: 1px solid #d9d9d9;
  }
  .el-dialog__footer .dialog-footer .el-button--primary {
    background-color: var(--el-button-bg-color) !important;
    &:hover {
      background-color: var(--el-button-hover-bg-color) !important;
    }
  }
}

:deep(.el-table) {
  // 背景样式
  .el-table__inner-wrapper .el-table__header-wrapper table thead > tr > th:nth-of-type(1) .cell {
    // padding: 0 12px !important;
    padding-left: 20px !important;
  }
  .el-table__inner-wrapper tr td:first-child .cell {
      // padding: 0 12px !important;
      padding-left: 20px !important;
    }
  .el-table__header-wrapper .el-table__cell {
    background-color: #e1e1e1 !important;
  }
  .el-table__row:hover .el-table__cell {
    background-color: #eaeaea !important;
  }
  .el-table__cell {
    background-color: #fff !important;
  }
  .el-table__row--level-0 .el-table__cell {
    background-color: #fafafa !important;
  }
}
</style>
