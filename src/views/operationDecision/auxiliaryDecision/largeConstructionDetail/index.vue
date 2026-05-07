<template>
  <MyCard class="app-container constructionDetail-outer-container">
    <div class="constructionDetail-container customScroll">
    <div class="detailTop-container">
      <div class="detail-header" @click="goBack" style="cursor: pointer">
<!--        <i class="icon iconfont icon-zuo"></i>-->
          <img width="20" height="20" style="margin-right: 8px" src="@/assets/icons/icon-back.svg" alt="" />
        <span class="titleSpan">大型施工作业决策详情</span>
      </div>
      <div class="detail-header-content">
        <el-row>
          <el-col :span="8">
            <span class="title">施工作业名称</span>
            <span class="content">XX路面大修</span>
          </el-col>
          <el-col :span="8">
            <span class="title">施工范围</span>
            <span class="content">上行  k12+300~K15+500  1、2车道</span>
          </el-col>
          <el-col :span="8">
            <span class="title">施工时间</span>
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
      <trasport :constructructionIcon="constructructionIcon"></trasport>
    </div>
  </div>
  </MyCard>
  </template>
<script setup lang="ts">
import {getCurrentInstance, h, reactive, ref, toRefs} from "vue";
import router from "@/router";
import trasport from "../components/trasport.vue";
import constructructionIcon from '@/assets/qh/mapIcon.png';

const { proxy }:any = getCurrentInstance();

function goBack() {
  router.push('/auxiliaryDecision/largeConstruction')
}



</script>

<style scoped lang="scss">
.constructionDetail-outer-container{
  :deep(.el-card__body) {
    background-color: #EDF0F5;
    padding: 0!important;
  }
}
.constructionDetail-container {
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
    background-color: #fff;
    padding-bottom: 80px;
  }
  // .inner-container {
  //   height: calc(100% - 50px);
  // }
}
</style>
