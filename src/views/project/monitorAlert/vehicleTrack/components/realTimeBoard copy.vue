<!-- 轨迹追踪 -->
<template>
  <div class="TrajectoryTracking">
    <div class="left-panel">
      <div class="searchBox">
        <el-date-picker
          v-model="dateRange"
          type="datetimerange"
          start-placeholder="驶入开始时间"
          end-placeholder="驶入结束时间"
          format="YYYY-MM-DD HH:mm:ss"
          :disabled-date="disabledDate"
          @change="getTableList"
          style="width: 420px"
        />
        <el-input
          v-model="plateNo"
          style="width: 420px; margin: 10px 0"
          placeholder="请输入车牌号"
          @blur="getTableList"
          @keyup.enter="getTableList"
          clearable
        />
        <div>
          共&nbsp;<span class="totalNum">{{totalNum }}</span
          >&nbsp;次
        </div>
      </div>
      <div
        v-infinite-scroll="load"
        :infinite-scroll-distance="8"
        :infinite-scroll-immediate="false"
        :infinite-scroll-delay="200"
        class="infinite-list"
      >
        <!-- <div class="device-list"> -->
        <div
          class="device-list-content"
          v-for="(item, indexs) in deviceList"
          :key="item.id"
          :class="{ selected: selectedIndex == indexs }"
        >
          <div
            class="device-list-content-left"
            @click="handleItemDetail(item, indexs)"
          >
            <div class="device-list-cont">
              <img
                src="@/assets/images/project/visualizedOperationScreen/one-car.png"
                alt=""
              />
              <div class="long-text">{{ item.plateNo }}</div>
            </div>
            <div>
              <span class="font-info">时间:{{ moment(item.entryTime).format('YYYY-MM-DD HH:mm:ss') }}—{{ moment(item.exitTime).format('YYYY-MM-DD HH:mm:ss') }}</span>
            </div>
            <div style="margin-top: 3px">
              <span class="font-info">入出：{{ item.startStructureName }}{{ item.exitTime?'—'+item.endStructureName:'' }}</span>
            </div>
          </div>
          <div>
            <div class="device-list-content-right">
              <img
                v-if="false"
                src="@/assets/images/project/visualizedOperationScreen/accident-2.png"
                style="height: 80px; width: 120px"
                alt=""
              />
              <div
                v-if="true"
                class="noimg"
                style="
                  font-size: 16px;
                  color: #828282;
                  height: 80px;
                  width: 120px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
              >
                暂无图片
              </div>
            </div>
          </div>
        </div>
         <div v-if="loading" class="loading">
          <el-loading-spinner size="16"></el-loading-spinner>
          <span>加载中...</span>
        </div>
        <div v-if="noMore && deviceList.length > 0" class="no-more">
          已加载全部数据
        </div>
      </div>
      <!-- </div> -->
    </div>
    <div class="map-panel" id="mapPanel"></div>
  </div>
</template>

<script lang='ts' setup>
import {
  defineProps,
  ref,
  getCurrentInstance,
  defineEmits,
  onMounted
} from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import useBaiduMap from '@/views/project/visualizedOperationScreen/components/useBaiduMap';
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
import moment from 'moment';
import { to } from 'mathjs';
const emits = defineEmits(['backBoard']);
const props = defineProps({
  info: {
    type: Object,
    required: true
  }
});
const dateRange = ref([]);
const plateNo = ref('');
const selectedIndex = ref(0);
const totalNum = ref(0);
const currPage = ref(1);
const pageSize = ref(10);
const totalPages = ref(0); // 总页数
const loading = ref(false); // 加载中状态
const noMore = ref(false); // 是否没有更多数据
const disabledDate = (time: Date) => {
  return time.getTime() > Date.now();
};
const mapBaiduMethods = useBaiduMap('mapPanel', {
  center: { lng: 111.63011, lat: 22.214669 },
  autoInit: true
});
const deviceList = ref([]);
// 关闭
const videoLookClose = () => {
  emits('backBoard', false);
};
const load =async () => {
 // 防止重复加载、没有更多数据时停止加载
  if (loading.value || noMore.value) return;

  // 如果已经是最后一页则停止
  if (currPage.value >= totalPages.value && totalPages.value !== 0) {
    noMore.value = true;
    return;
  }

  // 显示加载状态
  loading.value = true;
  
  try {
    // 页码自增
    currPage.value++;
    
    // 调用接口加载数据
    const obj = {
      currPage: currPage.value,
      pageSize: pageSize.value,
      params: {
        plateNo: plateNo.value,
        entryStartTime: dateRange.value && dateRange.value.length > 0 
          ? moment(dateRange.value[0]).valueOf() 
          : '',
        entryEndTime: dateRange.value && dateRange.value.length > 0 
          ? moment(dateRange.value[1]).valueOf() 
          : ''
      }
    };
    
    const api = await proxy.$api();
    const res = await api.api.trafficVehicleRes.vehicleTrackingList.request(obj);
    
    if (res && res.success) {
      // 合并新数据
      deviceList.value = [...deviceList.value, ...res.result.list];
      
      // 更新总页数和是否还有更多数据
      totalPages.value = Math.ceil(res.result.total / pageSize.value);
      noMore.value = currPage.value >= totalPages.value;
    } else {
      if (res) ElMessage.error(res.message);
      // 接口失败时回退页码
      currPage.value--;
    }
  } catch (error) {
    console.error('加载更多失败:', error);
    ElMessage.error('加载更多失败');
    // 异常时回退页码
    currPage.value--;
  } finally {
    // 关闭加载状态
    loading.value = false;
  }
};
const handleItemDetail = async (item: any, index: number) => {
  //   clearMapMarkers()//清除撒点
  //   selectedIndex.value = index;
  //   let tempData={ ...item,lng: item.longitude, lat:item.latitude, iconSrc: item.alertCount?oneCarAlert:oneCarNotAlert}
  //   notifyBDMap({
  //     // source: 'MonitorCameraDetail',
  //     source: 'VehicleOperationDetails',
  //     operationType: MapOperationTypeEnum.ADD_DIALOG,
  //     dialogWidth:230,
  //     data: tempData
  //     // data: { lng: 111.023808, lat: 22.214962 ,...item,curDetailType:'camera'}
  //   });
  //   setMapMarkers(tempData)
};
onMounted(() => {
  getTableList();
});
async function getTableList() {
    // 重置分页状态
  currPage.value = 1;
  loading.value = true;
  noMore.value = false;
  
  try {
    const obj = {
      currPage: currPage.value,
      pageSize: pageSize.value,
      params: {
        plateNo: plateNo.value,
        entryStartTime: dateRange.value && dateRange.value.length > 0 
          ? moment(dateRange.value[0]).valueOf() 
          : '',
        entryEndTime: dateRange.value && dateRange.value.length > 0 
          ? moment(dateRange.value[1]).valueOf() 
          : ''
      }
    };
    
    const api = await proxy.$api();
    const res = await api.api.trafficVehicleRes.vehicleTrackingList.request(obj);
    
    if (res && res.success) {
      totalNum.value = res.result.total;
      // 直接替换数据（而非合并）
      deviceList.value = res.result.list;
      // 计算总页数
      totalPages.value = Math.ceil(res.result.total / pageSize.value);
      // 判断是否有更多数据
      noMore.value = currPage.value >= totalPages.value;
    } else {
      if (res) ElMessage.error(res.message);
    }
  } catch (error) {
    console.error('获取数据失败:', error);
    ElMessage.error('获取数据失败');
  } finally {
    loading.value = false;
  }
//   let obj = {
//     currPage: currPage.value,
//     pageSize: pageSize.value,
//     params: {
//       plateNo: plateNo.value,
//       entryStartTime: dateRange.value&&dateRange.value.length>0?moment(dateRange.value[0]).valueOf():'',
//       entryEndTime: dateRange.value&&dateRange.value.length>0?moment(dateRange.value[1]).valueOf():''
//     }
//   };
//   const api = await proxy.$api();
//   const res = await api.api.trafficVehicleRes.vehicleTrackingList.request(obj);
//   if (res && res.success) {
//     totalNum.value = res.result.total;
//     deviceList.value = res.result.list;
//   } else {
//     if (res) ElMessage.error(res.message);
//   }
}
</script>

<style lang='scss' scoped>
.TrajectoryTracking {
  //   padding-bottom: 20px;
  .left-panel {
    position: absolute;
    z-index: 99;
    width: 444px;
    height: calc(100vh - 80px);
    background: #fff;
    // border: 1px solid #ccc;
    .searchBox {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      padding: 10px 0;

      .totalNum {
        color: #2a6ffe;
        font-weight: 600;
      }
    }
    .infinite-list {
      height: calc(100% - 125px);
      overflow: auto;
      //   .device-list {
      //   display: flex;
      //   justify-content: space-between;
      //   flex-wrap: wrap;
      //   gap: 12px;
      .device-list-content {
        width: 100%;
        background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
        // border-radius: 6px;
        box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px;
        cursor: pointer;
        margin-bottom: 8px;
        font-size: 12px;
        .device-list-content-left {
          //   padding: 12px 0 12px 10px;
        }
        .device-list-cont {
          display: flex;
          justify-content: start;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          margin-bottom: 5px;
        }
      }
      .selected {
        background: #acc4f1;
        .long-text,
        .font-info,
        .noimg {
          color: #fff !important;
        }
      }
      // }
    }
  }
  .map-panel {
    width: 100%;
    height: calc(100vh - 80px);
  }
}
// 新增加载状态样式
.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15px 0;
  color: #606266;
  font-size: 12px;
  
  .el-loading-spinner {
    margin-right: 6px;
  }
}

// 没有更多数据样式
.no-more {
  text-align: center;
  padding: 15px 0;
  color: #909399;
  font-size: 12px;
}

// 优化滚动条样式
.infinite-list {
//   &::-webkit-scrollbar {
//     width: 6px;
//   }
//   &::-webkit-scrollbar-track {
//     background: #f5f5f5;
//     border-radius: 3px;
//   }
//   &::-webkit-scrollbar-thumb {
//     background: #dcdfe6;
//     border-radius: 3px;
//   }
//   &::-webkit-scrollbar-thumb:hover {
//     background: #c0c4cc;
//   }
}
</style>