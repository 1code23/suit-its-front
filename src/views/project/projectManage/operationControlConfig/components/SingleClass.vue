<template>
  <div class="single-class">
    <div class="left-content">
      <div class="search-content">
        <el-form inline :model="searchForm" class="search-form">
          <el-form-item>
            <el-input v-model="searchForm.name" placeholder="策略名称" clearable @clear="search">
              <template #suffix>
                <i
                  class="el-icon el-input__icon"
                  style="cursor: pointer"
                  @click="search"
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
          </el-form-item>
        </el-form>
      </div>
      <el-table ref="tableRef" :data="dataList" border stripe size="mini" max-height="450" @selection-change="handleSelectionChange" @row-click="handleRowClick" :reserve-selection="true" row-key="id">
      <!-- <el-table ref="tableRef" :data="dataList" border stripe size="mini" max-height="450" @selection-change="handleSelectionChange" :reserve-selection="true" row-key="id"> -->
        <el-table-column type="selection" width="55"/>
        <el-table-column prop="name" label="策略名称" />
        <el-table-column prop="deviceTypeName" label="设备类型" />
        <el-table-column prop="typeName" label="管控类型" />
         <el-table-column prop="enable" label="是否启用">
          <template #default="scope">
            <el-tag v-if="scope.row.enable" type="success">启用</el-tag>
            <el-tag v-else type="danger">停用</el-tag>
          </template>
        </el-table-column>
      </el-table>
      <!-- <Pagination :total="paging.total" :limit="paging.pageSize" :page="paging.currPage" :pageSizes="[10, 15, 50, 100]" @pagination="currentChange"></Pagination> -->
    </div>

    <div class="right-content">
      <div class="title">设备类型</div>

      <div class="desc-content">
        <div class="desc-header">
          <div class="desc-title">{{singleStrategyConfig.name}}</div>
          <div class="label-list">
            <div :class="[true ? 'active' : '']" class="label-item">{{singleStrategyConfig.typeName}}</div>
            <div :class="[false ? 'active' : '']" class="label-item">{{singleStrategyConfig.ex1Name}}</div>
            <div :class="[false ? 'active' : '']" class="label-item">{{singleStrategyConfig.ex2Name}}</div>
            <div :class="[false ? 'active' : '']" class="label-item">{{singleStrategyConfig.ex3Name}}</div>
            <div :class="[false ? 'active' : '']" class="label-item">{{singleStrategyConfig.ex4Name}}</div>
            <div :class="[false ? 'active' : '']" class="label-item">{{singleStrategyConfig.ex5Name}}</div>
            <div :class="[false ? 'active' : '']" class="label-item">{{singleStrategyConfig.ex6Name}}</div>
          </div>
        </div>

        <div class="desc-container">
          <div class="desc-text">
            <template v-if="singleStrategyConfig.ruleList">
              <div class="label" v-if="singleStrategyConfig.locationType !== 'structureSelectedDevice'">{{singleStrategyConfig.locationTypeName + '【'+ (singleStrategyConfig.direction?'双向':'单向') +'】'}}</div>
              <div class="label" v-if="singleStrategyConfig.locationType === 'structureSelectedDevice'">{{singleStrategyConfig.locationTypeName}}</div>
              <div v-for="(item, index) in singleStrategyConfig.ruleList" :key="index" class="desc-info">
                <template v-if="singleStrategyConfig.locationType === 'distanceSelectedDevice'">
                  <div>距起点位置</div>
                  <div>{{item.minDistance + 'm'}} - {{item.maxDistance + 'm'}}</div>
                  <div v-if="!deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">{{item.controlName}}&nbsp;&nbsp;{{item.controlType=='control'?item.controlCommandName:item.controlValue}}</div>
                  <div v-else>{{item.controlCommandName}}</div>
                  <!-- <div v-if="singleStrategyConfig.deviceTypeId ==1182">{{findControlCommand(item.controlCommandName)}}</div>
                  <div v-else>{{item.controlCommandName}}</div> -->
                </template>
                <template v-if="singleStrategyConfig.locationType === 'mileageSelectedDevice'">
                  <div>起止里程号</div>
                  <div>{{item.startMileageName}} - {{item.endMileageName}}</div>
                  <!-- <div>{{item.controlCommandName}}</div> -->
                  <div v-if="!deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">{{item.controlName}}&nbsp;&nbsp;{{item.controlType=='control'?item.controlCommandName:item.controlValue}}</div>
                  <div v-else>{{item.controlCommandName}}</div>
                </template>
                <template v-if="singleStrategyConfig.locationType === 'structureSelectedDevice'">
                  <div>路段名称</div>
                  <div>{{item.structureName}}</div>
                  <!-- <div>{{item.controlCommandName}}</div> -->
                  <div v-if="!deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">{{item.controlName}}&nbsp;&nbsp;{{item.controlType=='control'?item.controlCommandName:item.controlValue}}</div>
                  <div v-else>{{item.controlCommandName}}</div>
                </template>
                <!-- <div v-if="singleStrategyConfig.deviceTypeId ==1182">{{item.id=='control'?'遥控量':'遥调量'}}</div> -->
                <div v-if="!deviceTypeArray.includes(singleStrategyConfig.deviceTypeCode)">{{item.controlType=='control'?'遥控量':'遥调量'}}</div>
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
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, getCurrentInstance,inject } from "vue";
import {ElMessage, ElMessageBox, ElTable, FormRules} from 'element-plus';
import { api } from '@/api/api';
import useStore from '@/store';
import { da } from "element-plus/es/locale";
// region 全局变量
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const projectId = app.projectId;

// 管控类型 策略用途
const strategyPurposeDict = app.dictMap['strategy_purpose'];

const searchForm = ref<any>({})
const dataList = ref<Array<any>>([])
const selectedRows = ref<Array<any>>([])
const singleStrategyConfig =ref<object>({})
const tableRef = ref<InstanceType<typeof ElTable>>()
// const deviceTypeArray = ref(['E_JT_XBZ','E_JT_XSB']);//情报板
// const deviceTypeArray = ref(['E_JT_XSB','E_JT_XBZ_HWY','E_JT_XBZ_MXP','E_JT_XBZ_XBX','E_JT_XBZ_DNX','E_JT_XBZ_FWQ']);//情报板
const deviceTypeArray = ref(app.sysParamsMap['IntelligenceBoard']?app.sysParamsMap['IntelligenceBoard'].split(','):[]);//情报板
const paging = ref<any>({
  currPage: 1,
  pageSize: 10,
  total: 0
})

onMounted(() => {
  getTableList();
});
// 策略的搜索
const search = () => {
  getTableList({params:{...searchForm.value}})
}
// 获取策略列表数据
const getTableList = async (param: any = {}) => {
  param = {...param, sortRule: "recordUpdateDate:desc"}; // 按更新时间倒序排列
  const api = await proxy.$api();
  const res = await api.api.opControlStrategyRest.list.request(param);
  if (res && res.success) {
    dataList.value = res.result.list;
    paging.value.total = res.result.total;
    dataList.value.forEach(it => {
      const dic = strategyPurposeDict.find((item: any) => item.code === it.type);
      it['typeName'] = dic ? dic.name : ''; //管控类型
      // const locationTypeDic = app.dictMap['location_type'].find((item: any) => item.code === it.locationType);
      // it['locationTypeName']=locationTypeDic ? locationTypeDic.name : '';
      // const ex1Obj=app.dictMap['strategy_scene'].find((item: any) => item.code === it.ex1)
      // it['ex1Name']=ex1Obj ? ex1Obj.name : '';
      // const ex2Obj=app.dictMap['strategy_scene'].find((item: any) => item.code === it.ex2)
      // it['ex2Name']=ex2Obj ? ex2Obj.name : '';
      // const ex3Obj=app.dictMap['strategy_scene'].find((item: any) => item.code === it.ex3)
      // it['ex3Name']=ex3Obj ? ex3Obj.name : '';
      // const ex4Obj=app.dictMap['strategy_scene'].find((item: any) => item.code === it.ex4)
      // it['ex4Name']=ex4Obj ? ex4Obj.name : '';
      // const ex5Obj=app.dictMap['strategy_scene'].find((item: any) => item.code === it.ex5)
      // it['ex5Name']=ex5Obj ? ex5Obj.name : '';
      // const ex6Obj=app.dictMap['strategy_scene'].find((item: any) => item.code === it.ex6)
      // it['ex6Name']=ex6Obj ? ex6Obj.name : '';
    });
  } else {
    ElMessage.error(res.message);
  }
};

const currentChange = (val: any) => {
  paging.value.currPage = val.page;
  paging.value.pageSize = val.limit;
  getTableList();
}
const removeDuplicatesById= (arr) => {
    const idCount = {};
    const result = [];

    // 统计每个id出现的次数
    arr.forEach(item => {
        if (idCount[item.id]) {
            idCount[item.id]++;
        } else {
            idCount[item.id] = 1;
        }
    });

    // 只将出现次数为1的项添加到结果数组
    arr.forEach(item => {
        if (idCount[item.id] === 1) {
            result.push(item);
        }
    });

    return result;
}
// 处理多选变化
const selected = ref<any>();//记录选择的行
const handleSelectionChange = (val: any) => {
  // 多选功能start
  // const seen = new Set();
  // const uniqueVal = val.filter(item => {
  //   if (seen.has(item.id)) {
  //     return false;
  //   } else {
  //     seen.add(item.id);
  //     return true;
  //   }
  // });
  // selectedRows.value = uniqueVal;
  // 多选功能end
  // 多选改为单选效果start
  // 记录当前选中行
  selected.value = val.at(-1);
  // 清除上一次的选中行
  if (val.length > 1) {
    tableRef.value.toggleRowSelection(val[0], false);
  }
  // 当前选中行
  if (val.length === 1) { 
    selectedRows.value = val
   }
  // 取消勾选
  if (!val.length) { selectedRows.value = [] }
  // 多选改为单选效果end
}
// 处理行点击事件
const handleRowClick = async (row: any) => {
  // singleStrategyConfig.value = row;
   //获取单类策略的策略配置
  const api = await proxy.$api();
  const res = await api.api.opControlStrategyRest.getConfig.request({
    id: row.id
  });
  if (res && res.success) {
    singleStrategyConfig.value = res.result;
    const purposeDic = strategyPurposeDict.find((item: any) => item.code === singleStrategyConfig.value.type);
    purposeDic && (singleStrategyConfig.value['typeName'] = purposeDic.name) // 策略用途
    const locationTypeDic = app.dictMap['location_type'].find((item: any) => item.code === singleStrategyConfig.value.locationType);
    locationTypeDic && (singleStrategyConfig.value['locationTypeName'] = locationTypeDic.name) // 定位方式
    // 6个策略场景
    singleStrategyConfig.value.ex1 && (singleStrategyConfig.value['ex1Name'] = app.dictMap['strategy_scene'].find((item: any) => item.code === singleStrategyConfig.value.ex1)['name'])
    singleStrategyConfig.value.ex2 && (singleStrategyConfig.value['ex2Name'] = app.dictMap['strategy_scene'].find((item: any) => item.code === singleStrategyConfig.value.ex2)['name'])
    singleStrategyConfig.value.ex3 && (singleStrategyConfig.value['ex3Name'] = app.dictMap['strategy_scene'].find((item: any) => item.code === singleStrategyConfig.value.ex3)['name'])
    singleStrategyConfig.value.ex4 && (singleStrategyConfig.value['ex4Name'] = app.dictMap['strategy_scene'].find((item: any) => item.code === singleStrategyConfig.value.ex4)['name'])
    singleStrategyConfig.value.ex5 && (singleStrategyConfig.value['ex5Name'] = app.dictMap['strategy_scene'].find((item: any) => item.code === singleStrategyConfig.value.ex5)['name'])
    singleStrategyConfig.value.ex6 && (singleStrategyConfig.value['ex6Name'] = app.dictMap['strategy_scene'].find((item: any) => item.code === singleStrategyConfig.value.ex6)['name'])
   console.log( singleStrategyConfig.value);
  } else {
    ElMessage.error(res.message);
  }
}
const controlOptions = [
  { name: '0011 释义释义', id: '1' },
  { name: '0022 释义释义', id: '2' },  
  { name: '0033 释义释义', id: '3' },  
]
const findControlCommand = (id: string) => {
  const controlCommand = controlOptions.find(item => item.id === id)
  return controlCommand? controlCommand.name : id
}
// 获取选中的行数据
const getSelectRows= () => {
  return selectedRows.value;
}
// 注入 strategyListCheck //使用prpvied inject暂未解决勾选回显bug 暂时使用自定义方法CurCheckStrategy
// const strategyListCheck = inject('strategyArrayCheck');
const CurCheckStrategy=(data)=>{
  // // 清空当前选中的行
  // if (tableRef.value) {
  //   tableRef.value.clearSelection();
  // }
  // selectedRows.value = data;
  // // 解决回显勾选框问题
  // if (tableRef.value) {
  //   // tableRef.value.clearSelection();
  //   data.forEach(row => {
  //     tableRef.value.toggleRowSelection(row, true);
  //   });
  // }

  // 过滤单类设备策略
  const filteredData = data.filter(row => !row.hasOwnProperty('count'));
  // 解决回显勾选框问题
   if (tableRef.value) {
    tableRef.value.clearSelection();
    data.forEach(row => {
      const targetRow = dataList.value.find(item => item.id === row.id);
      if (targetRow) {
        tableRef.value.toggleRowSelection(targetRow, true);
      }
    });
  }
  selectedRows.value = data;
}
// 使用 defineExpose 暴露方法
defineExpose({
  getSelectRows,
  CurCheckStrategy
});
</script>
<style scoped lang="scss">
.single-class {
  display: flex;
  align-items: stretch;
  height: calc(100% - 49px) !important;
  .left-content {
    border-right: 1px solid #d9d9d9;
    flex: 1;
    .search-content {
      margin: 0 20px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      :deep(.el-button) {
        margin-top: 20px;
      }
    }
    .search-form {
      :deep(.el-form-item .el-form-item__content .el-input) {
        width: 200px !important;
      }
      :deep(.el-form-item .el-form-item__content .el-select) {
        width: 140px !important;
      }
      :deep(.el-form-item) {
        margin-top: 20px;
        margin-right: 10px;
      }
    }
    :deep(.el-table) {
      width: calc(100% - 24px);
      margin: auto;
      margin-bottom: 24px;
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
  }
  .right-content {
    flex: 1;
    padding: 27px 30px;
    .title {
      font-size: 14px;
      font-weight: 700;
      color: #8c8c8c;
      line-height: 19px;
      height: 19px;
      display: flex;
      align-items: center;
      margin-bottom: 25px;
      &::before {
        content: "";
        display: block;
        background: #1156be;
        width: 4px;
        height: 100%;
        border-radius: 2px;
        margin-right: 6px;
      }
    }
    .desc-content {
      margin-bottom: 20px;
      // max-height: 450px;
      // overflow-y: auto;
      // padding-right: 10px;
      border: 1px solid #d9d9d9;
      border-radius: 8px;
  //      &::-webkit-scrollbar {
  //   width: 5px; /* 滚动条宽度 */
  // }

  // &::-webkit-scrollbar-track {
  //   background: #eef2f7; /* 滚动条轨道背景色 */
  // }

  // &::-webkit-scrollbar-thumb {
  //   background: #d6e6ff; /* 滚动条滑块背景色 */
  //   border-radius: 5px; /* 滑块圆角 */
  // }

  // &::-webkit-scrollbar-thumb:hover {
  //   background: #555; /* 滑块悬停时背景色 */
  // }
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
                width: 120px;
              }
              &:nth-of-type(3) {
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
      // .selectItemBox{
      //   margin-bottom: 20px;
      //   border: 1px solid #d9d9d9;
      // border-radius: 8px;
      // }
    }
  }
}
// :deep(.el-table) {
//   // 背景样式
//   .el-table__header-wrapper .el-table__cell {
//     background-color: #e1e1e1 !important;
//   }
//   .el-table__row:hover .el-table__cell {
//     background-color: #eaeaea !important;
//   }
//   .el-table__cell {
//     background-color: #fff !important;
//   }
//   .el-table__row--level-0 .el-table__cell {
//     background-color: #fafafa !important;
//   }
// }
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
  }
  .el-dialog__footer {
    border-top: 1px solid #d9d9d9;
  }
  .el-button--primary {
    background-color: var(--el-button-bg-color) !important;
    &:hover {
      background-color: var(--el-button-hover-bg-color) !important;
    }
  }
}
:deep(.card-body-0 .el-dialog__body) {
  padding: 0 !important;
}
.dialog {
  .label-list {
    display: flex;
    flex-wrap: wrap;
    gap: 13px 8px;
    .label-item {
      border-radius: 4px;
      background: #efefef;
      color: #000000;
      font-size: 12px;
      line-height: 30px;
      padding: 0 21px;
      cursor: pointer;
      &.active {
        background-color: #ee9f18;
        color: #fff;
      }
    }
  }
  .dialog-content {
    display: flex;
    align-items: stretch;
    height: 520px;
    .left-content {
      width: 319px;
      max-width: 319px;
      box-sizing: border-box;
      flex-shrink: 0;
      padding: 0 19px 0 30px;
      border-right: 1px solid #d9d9d9;
      height: 100%;
      h4 {
        font-size: 14px;
        font-weight: 700;
        color: #333333;
        margin: 0;
        line-height: 53px;
      }
      .list-content {
        height: calc(100% - 53px - 25px);
        overflow-y: auto;
        &::-webkit-scrollbar {
          display: none;
        }
        .list-item {
          padding: 0 16px;
          background: #fafafa;
          cursor: pointer;
          &.active {
            background: #1156be;
            color: #fff;
            cursor: initial;
          }
        }
      }
      line-height: 43px;
    }
    .right-content {
      flex: 1;
      padding: 0 30px 0 16px !important;
      .params-list {
        display: flex;
        justify-content: space-between;
        width: 100%;
        .list-item {
          width: 138px;
          > div {
            width: 100% !important;
          }
        }
      }
      .el-select {
        margin-top: 14px !important;
        width: 138px !important;
      }
      .preview {
        margin-top: 52px;
        h4 {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #333333;
          line-height: 19px;
        }
        .preview-content {
          height: 191px;
          background: #fafafa;
          border-radius: 4px;
        }
      }
    }
  }
}
/* 隐藏全选勾选框 */
:deep .is-leaf{
.el-checkbox{
  display: none !important;
}
}
</style>
