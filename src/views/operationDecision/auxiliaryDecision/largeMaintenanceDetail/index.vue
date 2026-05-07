<!-- eslint-disable vue/no-parsing-error -->
<template>
  <!-- 大型养护作业决策详情 -->
  <MyCard class="app-container maintenanceDetail-outer-container">
    <div class="maintenanceDetail-container customScroll">
    <div class="detailTop-container">
      <div class="detail-header" @click="goBack" style="cursor: pointer">
<!--        <i class="icon iconfont icon-zuo"></i>-->
          <img width="20" height="20" style="margin-right: 8px" src="@/assets/icons/icon-back.svg" alt="" />
        <span class="titleSpan">大型养护作业决策详情</span>
      </div>
      <div class="detail-header-content">
        <el-row>
          <el-col :span="8">
            <span class="title">养护作业名称</span>
            <span class="content">XX路面大修</span>
          </el-col>
          <el-col :span="8">
            <span class="title">养护范围</span>
            <span class="content">上行  k12+300~K15+500  1、2车道</span>
          </el-col>
          <el-col :span="8">
            <span class="title">养护时间</span>
            <span class="content">2024/06/30 00:00:00-2024/07/30 00:00:00</span>
          </el-col>
          <el-col :span="8">
            <span class="title">累计致堵时长</span>
            <span class="content">5d  8h</span>
          </el-col>
          <el-col :span="8">
            <span class="title">最大拥堵长度</span>
            <span class="content">800 m</span>
          </el-col>
        </el-row>
      </div>
    </div>
    <div class="detailContent-container">
      <div class="detailContent-container-left">
        <div class="left-header">
          <em></em>
          <span>过程监督</span>
        </div>
        <div class="left-content">
          <el-steps direction="vertical" space="46px">
            <el-step v-for="(item, index) in superviseData" :key="index">
            <template #icon>
              <i class="icon iconfont icon-yuanquan" style="font-size: 12px;color: #4F7AFF;"></i>
            </template>
              <template #title>
              <span class="title">{{item.title}}</span>
              <span class="status" v-if="item.checkResult">{{ item.checkResult }}</span>
              <span>{{ item.time }}</span>
              <span>{{ item.handler }}</span>
              <i class="icon iconfont icon-arrowUp headerIcon" @click="changeVisible(item)" :class="{'transIcon': !item.visible}"></i>
            </template>
            <template #description v-if=" item.visible && item.descriptions.length">
              <div class="description">
                <el-row v-for="(desItem, desIndex) in item.descriptions" :key="desIndex">
                  <el-col :span="6">{{ desItem.title }}:</el-col>
                  <el-col :span="18" v-if="desItem.type === 'image'">
                    <el-image
                      style="width: 92px; height: 78px"
                      :src="src"
                      :preview-src-list="srcList"
                      :initial-index="4"
                      fit="cover"
                    />
                  </el-col>
                  <el-col :span="18" v-else>
                    <template v-if="desItem.value.length">
                      <p v-for="(vItem, vIndex) in desItem.value" :key="'value-' + vIndex">
                        {{ vItem }}
                      </p>
                    </template>
                  </el-col>
                </el-row>
              </div>
            </template>
            </el-step>
          </el-steps>

        </div>
      </div>
      <div class="detailContent-container-right">
        <trasport></trasport>
      </div>
    </div>
  </div>
  </MyCard>


  </template>
<script setup lang="ts">
import {getCurrentInstance, h, reactive, ref, toRefs} from "vue";
import {ElMessage, ElMessageBox} from "element-plus";
import router from "@/router";
import img from '@/assets/qh/safe.png';
import trasport from "../components/trasport.vue";


const { proxy }:any = getCurrentInstance();
const src = img
const srcList = [img]
const superviseData = ref([
  {
    title: '分配',
    time: '2022-11-08  11:08:09',
    checkResult: '通过',
    handler: '李邵华',
    visible: true,
    descriptions: [
      {
        title: '作业开始时间',
        value: ['2022-11-08  11:08:09'],
        type: ''
      },
      {
        title: '作业类型',
        value: ['移动作业'],
        type: ''
      },
      {
        title: '作业位置',
        value: ['G15上行，KS1253(KS1253)—KS1266+910(KS1266+910)', 'G15上行，KS1253(KS1253)—KS1266+910(KS1266+910)' ],
        type: ''
      },
      {
        title: '安全员',
        value: ['王振'],
        type: ''
      },
      {
        title: '带班负责人',
        value: ['刘会建'],
        type: ''
      },
      {
        title: '从业单位',
        value: ['上海通时政工程有限公司'],
        type: ''
      },
      {
        title: '估计车辆',
        value: ['沪DE0519(清扫车)'],
        type: ''
      },
      {
        title: '执行时长',
        value: ['12(小时)'],
        type: ''
      },
    ]
  },
  {
    title: '确认',
    time: '2022-11-08  11:08:09',
    checkResult: '通过',
    handler: '李邵华',
    visible: true,
    descriptions: [
      {
        title: '确认状态',
        value: ['是'],
        type: ''
      },
      {
        title: '意见',
        value: ['通过'],
        type: ''
      }
    ]
  },
  {
    title: '安全交底',
    time: '2022-11-08  11:08:09',
    checkResult: '通过',
    handler: '李邵华',
    visible: true,
    descriptions: [
      {
        title: '安全交底图片',
        value: [],
        type: 'image'
      }
    ]
  },
  {
    title: '执行',
    time: '2022-11-08  11:08:09',
    checkResult: '通过',
    handler: '李邵华',
    visible: true,
    descriptions: []
  },
  {
    title: '验收',
    time: '2022-11-08  11:08:09',
    checkResult: '通过',
    handler: '李邵华',
    visible: true,
    descriptions: [
      {
        title: '验收意见',
        value: ['通过'],
        type: ''
      }
    ]
  },
  {
    title: '归档',
    descriptions: []
  },
])
function changeVisible(v: any) {
  console.log(v)
  v.visible = !v.visible
}
function goBack() {
  router.push('/auxiliaryDecision/largeMaintenance')
}



</script>

<style scoped lang="scss">
.maintenanceDetail-outer-container{
  :deep(.el-card__body) {
    background-color: #EDF0F5;
    padding: 0!important;
  }
}
.maintenanceDetail-container {
  height: 100%;
  box-sizing: border-box;
  overflow-y: scroll;
  .detailTop-container {
    background-color: #fff;
  }
  .detailTop-container {
    width: 100%;
    height: 207px;
    .detail-header {
      height: 50px;
      display: flex;
      align-items: center;
      font-size: 14px;
      font-weight: 700;
      color: #262626;
      border-bottom: 1px solid #d9d9d9;
      padding-left: 20px;
      .titleSpan {
        padding-left: 8px;
        cursor: pointer;
      }
      i{
        font-size: 14px;
        font-weight: 100;
        color:#8c8c8c;
      }
    }
    .detail-header-content {
      padding: 8px 20px;
      .el-row {
        .el-col {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          span:last-child {
            margin-top: 8px;
          }
        }
      }
      .title {
        font-size: 12px;
        font-weight: 400;
        text-align: left;
        color: #8c8c8c;
      }
      .content {
        font-size: 12px;
        font-weight: 400;
        text-align: left;
        color: #262626;

      }
    }
  }
  .detailContent-container {
    width: 100%;
    height: 840px;
    margin-top: 20px;
    display: flex;
    flex-direction: row;
    .left-header, .right-header {
        height: 48px;
        line-height: 48px;
        width: 100%;
        padding: 0 20px;
        border-bottom: 1px solid #d9d9d9;
        display: flex;
        flex-direction: row;
        align-items: center;
        position: relative;
        em {
          display: inline-block;
          width: 2px;
          height: 16px;
          background: #4f7aff;
          margin-right: 6px;
        }
        span {
          font-size: 14px;
          font-weight: 400;
          color: #262626;
        }
        .right-header-btns {
          position: absolute;
          right: 20px;
        }
        :deep(.right-header-btns) {
          display: flex;
          align-items: center;
          .searchBarWrapper {
            height: 30px;
            line-height: 30px;
            .searchBarItem {
              height: 30px;
              line-height: 30px;
              border: 0;
              label{
                font-size: 14px;
                line-height: 30px;
                font-weight: 400;
                color: #262626;
              }
              label + div {
                border: 1px solid #D9D9D9;
                border-radius: 4px;
                height: 30px;
                box-sizing: border-box;
                div {
                  height: 26px;
                  border: 0;
                }
              }
            }
            .searchBarItem + div {
              .el-button {
                height: 30px;
              }
            }
          }
        }
      }
    .detailContent-container-left {
      width: 546px;
      height: 840px;
      margin-right: 20px;
      background-color: #fff;
      .left-content {
        height: calc(100% - 48px);
        padding: 2px 20px;
        font-size: 12px;
        .title {
          font-size: 12px;
          font-weight: 400;
          color: #262626;
        }
        .status {
          display: inline-block;
          width: 37px;
          height: 23px;
          text-align: center;
          background: #f1fbf1;
          border: 1px solid #a2dfa2;
          border-radius: 2px;
          color: #15af15;
        }
        .description {
          padding: 2px 6px;
          background: #edf1ff;
          border-radius: 6px;
          color: #595959;
          .el-row {
            margin: 4px 0;
          }
        }
        .headerIcon {
          font-size: 24px;
          color: rgba(79,122,255,0.8);
          font-weight: normal;
          cursor: pointer;
        }
        .transIcon {
          transform: rotateZ(180deg);
        }
      }
      :deep(.left-content) {
        .el-step.is-vertical .el-step__line {
          left: 5px;
          top: 8px;
          background-color: #4F7AFF;
        }
        .el-step.is-vertical .el-step__icon.is-icon {
          width: 12px;
          height: 12px;
        }
        .el-step__description {
          padding-right:0!important;
        }
        .el-step.is-vertical .el-step__title {
          font-size: 12px;
          color: #262626;
          display: flex;
          align-items: center;
          margin: 8px 0;
          span{
            margin-right: 12px;
          }
        }
      }
    }
    .detailContent-container-right {
      width: calc(100% - 566px);
      height: 100%;
      background-color: #fff;
      padding-bottom: 80px;
      .right-content {
        display: flex;
        padding: 28px;
        flex-wrap: wrap;
        justify-content: space-between;

        div {
          height: 350px;
          width: 500px;
        }
        div:first-child {
          // background-color: yellow;
        }
        div:nth-child(2) {
          // background-color: rgb(16, 114, 175);
        }
        div:nth-child(3) {
          background-color: blue;
        }
        .mrT20 {
          margin-top: 20px;
        }
        .dobule-chart {
          display: flex;
          flex-direction: column;
          div {
            width: 100%;
            height: 50%;
          }
          div:first-child {
            margin-bottom: 10px;
          }
        }
      }
    }
  }
  // .inner-container {
  //   height: calc(100% - 50px);
  // }
}
</style>
