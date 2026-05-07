<template>
<div class="transport-container">
    <div class="right-header">
          <em></em>
          <span>交通态势</span>
          <div class="right-header-btns">
            <div style="height: 30px;display: flex;align-items: center;">
              <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" class="search-item">
                <template #right></template>
              </search-bar>
            </div>
          </div>
        </div>
        <div class="right-content">
          <div class="content-item">
            <areaLine id="ztqs" :title="'总体态势'" yAxisTitle="后方拥堵长度" seriesName="长度" :x-data="meterX" :sereies-data="meterSData"></areaLine>
          </div>
          <div class="content-item">
            <div class="road-options">
                <el-select v-model="road" clearable placeholder="请选择监测断面">
                    <el-option v-for="item in options"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                    />
                </el-select>
            </div>
            <areaLine id="dmts" :title="'断面态势'" yAxisTitle=" 小时流量 veh/h" seriesName="流量" :x-data="meterX" :sereies-data="meterSData"></areaLine>
          </div>
          <div class="mrT20 content-item">
            <AMap :constructructionIcon="constructructionIcon"></AMap>
          </div>
          <div class="mrT20 dobule-chart content-item">
            <div>
              <areaLine id="pjcs" yAxisTitle="平均车速(km/h)" gridLeft="4%" seriesName="车速" :x-data="meterX" :sereies-data="smallMeterSData"></areaLine>
            </div>
            <div>
              <areaLine id="tcsc" yAxisTitle="通行时长(秒)" seriesName="时长" areaStartColor="rgba(32,165,36,0.46)" area-end-color="rgba(32,165,36,0)" tip-color="rgb(32,165,36)" tip-border="rgba(32,165,36,0.2)" :x-data="meterX" :sereies-data="smallMeterSData"></areaLine>
            </div>
          </div>
        </div>
</div>
</template>
<script setup lang="ts">
import areaLine from "@/components/charts/areaLine.vue";
import BMap from "@/components/positionSelect/BMap.vue";
import { FormConfig } from "@/types";
import { reactive, ref, toRefs } from "vue";
const props = defineProps({
  constructructionIcon: {
    type: String,
    default: ''
  }
})
const options = ref([
  { label: 'K1+000', value: 'K1+000' },
  { label: 'K2+000', value: 'K2+000' },
  { label: 'K3+000', value: 'K3+000' },
  { label: 'K4+000', value: 'K4+000' },
  { label: 'K5+000', value: 'K5+000' },
  { label: 'K6+000', value: 'K6+000' },
  { label: 'K7+000', value: 'K7+000' },
  { label: 'K8+000', value: 'K8+000' },
  { label: 'K9+000', value: 'K9+000' },
  { label: 'K10+000', value: 'K10+000' },
  { label: 'K11+000', value: 'K11+000' },
  { label: 'K12+000', value: 'K12+000' },
  { label: 'K13+000', value: 'K13+000' }
])
const road = ref('')
const meterX = ref(['07:00', '07:10', '07:20', '07:30', '07:40', '07:50',
 '08:00', '08:10', '08:20', '08:30', '08:40', '08:50',
 '09:00', '09:10', '09:20', '09:30', '09:40', '09:50',
 '10:00', '10:10', '10:20', '10:20', '10:30', '10:40',
 '10:50', '11:00', '11:10', '11:20', '11:30', '11:40',
 '11:50'])
const meterSData = ref( [50, 60, 58, 45, 18, 60, 82, 62, 40, 52, 43, 54, 46,
 56, 24, 72, 50, 60, 48, 68, 58, 66, 56, 70, 48, 72,
 60, 50, 42, 50, 62])
const smallMeterSData = ref( [50, 60, 58, 45, 18, 60, 78, 62, 40, 52, 43, 54, 46,
 56, 24, 72, 50, 60, 48, 68, 58, 66, 56, 70, 48, 72,
 60, 50, 42, 50, 62])
 const state = reactive({
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {},
    sortRule: ''
  } as any,
searchConfig: [
    {
      labelWidth: 65,
      label: '数据时间',
      tag: 'el-date-picker',
      prop: 'dateRange',
      placeholder: '请选择时间范围',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
      type: 'datetimerange',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间',
      size: '3em',
    }
] as FormConfig,
})
const {
  queryParams,
  searchConfig
} = toRefs(state)
function search() {}
</script>
<style scoped lang="scss">
.transport-container {
    width: 100%;
    height: 100%;
}
.right-header {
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

      .right-content {
        width: 100%;
        height: calc(100% - 48px);
        display: flex;
        padding: 28px;
        flex-wrap: wrap;
        justify-content: space-between;

        .content-item {
          height: 50%;
          width: 50%;
          position: relative;
          .road-options {
            position: absolute;
            width: 200px;
            height: 30px;
            right: 0;
            top: 0;
            z-index:3;
          }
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
</style>
