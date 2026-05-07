<template>
  <div v-if="dialogVisible" :style="dialogStyle" class="video-alarm-dialog">
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span class="dialog-title">{{props.dialogInfo?.section_name||'--'}}{{props.dialogInfo?.startMileage||'--'}}{{props.dialogInfo?.endMileage||'--'}}</span>
      </div>
      <div class="my-header-right">
        <div class="tag-box" @click='handleVideoMonitoring'>视频监控</div>
        <el-icon
          @click="closeDialog"
          color="#ffffff"
          size="24"
          class="el-icon--left"
          ><Close
        /></el-icon>
      </div>
    </div>
    <!-- 中间内容 -->
    <div class="form-content">
      <div style="display: flex; gap: 10px; flex-wrap: wrap; padding: 10px">
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/icon1.png" alt="..." />
            <div class="list-item-content">
            <span class="list-item-content-item-text">{{detailTop?.pcu||'--'}} <span>pcu/h</span></span>
            <span class="list-item-content-item-value"> 当前流量 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/icon2.png" alt="..." />
            <div class="list-item-content">
            <span class="list-item-content-item-text">{{detailTop?.trafficCapacity||'--'}} <span>pcu/h</span></span>
            <span class="list-item-content-item-value"> 通行能力 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/icon3.png" alt="..." />
            <div class="list-item-content">
            <span class="list-item-content-item-text"> {{ detailTop?.vc||'--' }}</span>
            <span class="list-item-content-item-value"> V/C比 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/icon4.png" alt="..." />
            <div class="list-item-content">
            <span class="list-item-content-item-text"> {{detailTop?.avgServiceLevel||'--'}}</span>
            <span class="list-item-content-item-value"> 服务水平 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/icon5.png" alt="..." />
            <div class="list-item-content">
            <span class="list-item-content-item-text">{{ detailTop?.vehTypeVehNum||'--' }}</span>
            <span class="list-item-content-item-value"> 货车流量 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/icon6.png" alt="..." />
            <div class="list-item-content">
            <span class="list-item-content-item-text">{{detailTop?.vehRatio||'--'}}</span>
            <span class="list-item-content-item-value"> 客货比 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/icon7.png" alt="..." />
            <div class="list-item-content">
            <span class="list-item-content-item-text">{{detailTop?.avgSpeed||'--'}}<span>km/h</span></span>
            <span class="list-item-content-item-value"> 平均速度 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/icon8.png" alt="..." />
            <div class="list-item-content">
            <span class="list-item-content-item-text"> {{ detailTop?.avgCongestionLevel||'--' }}</span>
            <span class="list-item-content-item-value"> 拥堵度 </span>
          </div>
        </div>

      </div>
      <el-form :model="form" label-width="auto" label-position="left" style="font-size: 12px;
              width: 100%;
              padding: 10px;">
        <el-form-item>
          <el-radio-group
            v-model="form.tabPosition" @change="handleChangeTab"
          >
            <el-radio-button
              style="display: flex; flex-wrap: nowrap;font-size:12px!important;"
              v-for="item in radiolist"
              :key="item.id"
              :value="item.label"
              >{{ item.label }}</el-radio-button
            >
          </el-radio-group>
        </el-form-item>
        <el-form-item label="车道：">
          <el-checkbox-group v-model="form.roadType" @change="handleChangeRoadType">
            <el-checkbox v-for="item in roadTypeList" :key="item.value" :value="item.value">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="车辆类型：" v-if="form.tabPosition=='分车型流量'||form.tabPosition=='平均速度'" >
          <el-checkbox-group v-model="form.carType" @change="handleChangeCar">
            <el-checkbox v-for="item in carTypeList" :key="item.value" :value="item.value">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <Echarts
        id="echarts2"
        style="width: 100%;padding:10px"
        v-if="visible2&&lineData.length"
        :height="'270px'"
        :full-options="echartsOptions2"
        :loading="loadingEcharts2"
      >
      </Echarts>
      <LineNoData v-if="!lineData.length"></LineNoData>

      <!-- 空间对比 -->
      <Echarts
        id="echarts3"
        style="width: 100%;padding:10px"
        v-if="visible3"
        :height="'270px'"
        :full-options="echartsOptions3"
        :loading="loadingEcharts3"
      >
      </Echarts>
    </div>

  </div>
</template>
<script setup lang="ts">
import { Tickets } from '@element-plus/icons-vue';
import { chartOption } from './echartsoptions';
import Echarts from '@/views/project/components/echarts/index.vue';
import LineNoData from '@/components/LineNoData/index.vue';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import useStore from '@/store';
import moment from 'moment';
const {app} = useStore()
const { proxy }: any = getCurrentInstance();

const mapDialogTwo:any = inject('mapDialogTwo')
const emit = defineEmits(['closeDialog']);
const props = defineProps({
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true
  }
});

const form = ref<any>({
  tabPosition: '当前流量',
  roadType:[],//车道选择
  carType:[],//车辆类型
});
const deviceIdList = ref([])//设备id
const lineData = ref([]);//存储折线图数据
//图表
const echartsOptions2 = reactive({
  options: {},
  init: false
});

const echartsOptions3 = reactive({
  options: {
    backgroundColor: "#ffffff",
    title: {
      top: "0",
      left: "left",
      text: "空间对比",
      textStyle: {
        align: "left",
        color: "#595959",
        fontSize: 12,
      },
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "shadow", // 默认为直线，可选为：'line' | 'shadow'
      },
    },
    grid: {
      left: "2%",
      right: "4%",
      bottom: "14%",
      top: "16%",
      containLabel: true,
    },
    legend: {
      data: ["today", "yestoday"],
      x: 'center',
      y: 'bottom',
      textStyle: {
        color: "#9d9d9d",
      },
      itemWidth: 12,
      itemHeight: 10,
      // itemGap: 35
    },
    xAxis: {
      type: "category",
      // data: ["K12+300", "K13+300", "K14+300", "K15+300"],
      data:[],
      axisLine: {
        lineStyle: {
          color: "#9d9d9d",
        },
      },
      axisLabel: {
        // interval: 0,
        // rotate: 40,
        textStyle: {
          fontFamily: "Microsoft YaHei",
        },
      },
    },

    yAxis: {
      type: "value",
      // max: "16",
      axisLine: {
        show: false,
        lineStyle: {
          color: "#9d9d9d",
        },
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: "rgba(255,255,255,0.3)",
        },
      },
      axisLabel: {},
    },

    series: [
      {
        name: "today",
        type: "bar",
        barWidth: "15%",
        itemStyle: {
          normal: {
            barBorderRadius: 5
          }
        },
        // data: [14, 8, 12, 10],
        data:[]
      },
      {
        name: "yestoday",
        type: "bar",
        barWidth: "15%",
        itemStyle: {
          normal: {
            barBorderRadius: 5,
          },
        },
        // data: [13, 15, 10, 13],
        data:[]
      },

    ],
  },
  init: false
});
let loadingEcharts2 = ref(true);
let loadingEcharts3 = ref(true);
//变化趋势折线图
const visible2 = ref(false);
const visible3 = ref(false);
//车道
const roadTypeList = ref([
  {
    name:'1号车道',
    value:'lane_1'
  },{
    name:'2号车道',
    value:'lane_2'
  },{
    name:'3号车道',
    value:'lane_3'
  }
])
const carTypeList = ref([
  { name:'客1', value:1, },
  { name:'客2', value:2, },
  { name:'客3', value:3, },
  { name:'客4', value:4, },
  { name:'客5', value:5, },
  { name:'客6', value:6, },
  { name:'客7', value:7, },
  { name:'客8', value:8, },
  { name:'客9', value:9, },
  { name:'客10', value:10, },
])
let radiolist = ref([
  { id: 1, label: '当前流量',url:'/trafficDirection/pcuTY',key:'total_pcu',keySpace:'pcu' },
  { id: 2, label: '分车型流量',url:'/trafficDirection/vehNum',key:'totalVehNum',keySpace:'vehNum' },
  { id: 3, label: '平均速度',url:'/trafficDirection/avgSpeed',key:'avgSpeed',keySpace:'avgSpeed' },
  { id: 4, label: '服务水平',url:'/trafficDirection/serviceLevel',key:'avgServiceLevel',keySpace:'avgServiceLevel'},
  { id: 5, label: '客货比',url:'/trafficDirection/pv-fv',key:'vehRatio',keySpace:'vehRatio'},
  { id: 6, label: '拥堵度',url:'/trafficDirection/congestionLevel',key:'avgCongestionLevel',keySpace:'avgCongestionLevel'}
]);
const dialogVisible = ref<boolean>(true);
const detailTop = ref<any>(null)//顶部详情
const listData = ref<any>([
  {
    id: 1,
    title: '当前流量',
    lable: '560PCB/s',
    color: 'gray',

  },
  {
    id: 2,
    title: '通行能力',
    lable: '560PCB/s',
    color: 'gray',
  },
  {
    id: 3,
    title: 'V/C比',
    lable: '0.35',
    color: 'gray'
  },
  {
    id: 4,
    title: '服务水平',
    lable: '二级',
    color: 'gray'
  },
  {
    id: 5,
    title: '货车流量',
    lable: '0.8',
    color: 'gray'
  },
  {
    id: 6,
    title: '客货比',
    lable: '0.8',
    color: 'gray'
  },
  {
    id: 7,
    title: '平均速度',
    lable: '120km/h',
    color: 'gray'
  },
  {
    id: 8,
    title: '拥堵度',
    lable: 'Ⅳ级',
    color: 'gray'
  }
]);

// #region 定时刷新
// 顶部详情刷新
interface queryParamsTypeDetail {
  array: boolean,
  method:string,
  params: {
      structureId: number,
      date:string,
      hour:string,
      directionLaneAttribute:string,
      pVehTypes:string,
      fVehTypes:string
    },
  path: string
}
const queryParamsDetail = ref<queryParamsTypeDetail>({
  array: true,
  method: "post",
  params: {
    structureId: props.dialogInfo?.direction_id,
    date:moment().format('YYYY-MM-DD'),
    hour: moment().format('HH'),
    directionLaneAttribute:form.value.roadType.join(','),
    pVehTypes:"4,5",
    fVehTypes:"6,7"
  },
  path: "/trafficDirection/cntData"
})
const getDataDetail = async(value:queryParamsTypeDetail)=>{
  await detailApi(value)
}
const {start:startDetail, stop:stopDetail,updateParams:updateParamsDetail} = refreshInterval<queryParamsTypeDetail>(
  getDataDetail,
  60000,
  queryParamsDetail.value
)
// 中间折线图刷新
interface queryParamsTypeLine {
  array: boolean,
  method: string,
  params: {
    structureId: number,
    // date: "2025-01-24",
    date:string,
    directionLaneAttribute:string,
    vehTypes:string,//车辆类型
  },
  path:string|undefined
}
const queryParamsLine = ref<queryParamsTypeLine>({
  array: true,
  method: "post",
  params: {
    // structureId: 69,
    structureId: props.dialogInfo?.direction_id,
    // date: "2025-01-24",
    date:moment().format('YYYY-MM-DD'),
    directionLaneAttribute:form.value.roadType.join(','),
    vehTypes:form.value.carType.join(','),//车辆类型
  },
  path:radiolist.value.find(item=>item.label==form.value.tabPosition)?.url
})
const getDataLine = async(value:queryParamsTypeLine)=>{
  // if(value.params.date){
  //   value.params.date = moment().format('YYYY-MM-DD')
  // }
  await transferApi(value)
  await transferSpaceApi()
}
const {start:startLine, stop:stopLine,updateParams:updateParamsLine} = refreshInterval<queryParamsTypeLine>(
  getDataLine,
  60000,
  queryParamsLine.value
)

// #endregion 定时刷新

// 顶部详情api
const detailApi = async(obj:queryParamsTypeDetail)=>{
  // const obj ={
  //   array: true,
  //   method: "post",
  //   params: {
  //       structureId: props.dialogInfo?.direction_id,
  //       date:moment().format('YYYY-MM-DD'),
  //       hour: moment().format('HH'),
  //       directionLaneAttribute:form.value.roadType.join(','),
  //       pVehTypes:"4,5",
  //       fVehTypes:"6,7"
  //     },
  //   path: "/trafficDirection/cntData"
  // }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(obj);
  if(res&&res.success){
    detailTop.value = res.result
  }else{
    detailTop.value = null
  }
}
// 获取折线图api
const transferApi = async (obj:queryParamsTypeLine) => {
  const url = radiolist.value.find(item=>item.label==form.value.tabPosition)?.url
  // const obj ={
  //   array: true,
  //   method: "post",
  //   params: {
  //     // structureId: 69,
  //     structureId: props.dialogInfo?.direction_id,
  //     // date: "2025-01-24",
  //     date:moment().format('YYYY-MM-DD'),
  //     directionLaneAttribute:form.value.roadType.join(','),
  //     vehTypes:form.value.carType.join(','),//车辆类型
  //   },
  //   path:radiolist.value.find(item=>item.label==form.value.tabPosition)?.url
  // }
  visible2.value = true;//折线图开始转圈
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(obj);
  if(res.success){
    const data = res.result
    lineData.value = data

    const key:any = radiolist.value.find(item=>item.url==url)?.key
    const yData1 = data.slice(0, 24).map((item: any) =>item[key]);
    const yData2 = data.slice(24, data.length).map((item: any) =>item[key]);
    // 初始化折线图
    echartsOptions2.options = chartOption.changeOption(yData1,yData2);
    loadingEcharts2.value = false;//关闭折线图开始转圈
  }
}
// 空间对比api
const transferSpaceApi = async(value:any)=> {
  const obj ={
    array: true,
    method: "post",
    params: {
      countDateType:"comparative",//写死
      groupType:"direction_section",//写死
      pVehTypes:"4,5",//后端让先写死 说还没定
      fVehTypes:"6,7",//后端让先写死 说还没定

      structureId: props.dialogInfo?.direction_id,
      date: moment().format('YYYY-MM-DD'),

      directionLaneAttribute:form.value.roadType.join(','),
      vehTypes:form.value.carType.join(','),//车辆类型

      // structureId: 272,
      // date: "2025-04-21",
      // sectionAttribute: "tunnel",
      // directionLaneAttribute: "lane_1,lane_2",
      // vehTypes:"other_car",
    },
    path: "/trafficDirection/countIndex"
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(obj);
  if(res.success){
    const key:any = radiolist.value.find(item=>item.label==form.value.tabPosition)?.keySpace
    const listObj = res.result.reduce((total:any[],item:any)=>{

      if(item.date==obj.params.date){
        total[0].push(item[key])
        total[2].push(item.start_mileage)
      }else{
        total[1].push(item[key])
      }
      return total
    },{
      0:[],//今天
      1:[],//昨天
      2:[],//x轴
    })

    echartsOptions3.options.xAxis.data = listObj[2]//x轴数据
    echartsOptions3.options.series[0].data = listObj[0] //今天
    echartsOptions3.options.series[1].data = listObj[1] //昨天
    console.log(res,'MMMMMMMM')
  }
}
// 顶部类型切换 tab 选择
const handleChangeTab = ()=>{
  form.value.carType = []//清空车辆类型
  // transferApi()
  stopLine()
  updateParamsLine({
    array: true,
    method: "post",
    params: {
      // structureId: 69,
      structureId: props.dialogInfo?.direction_id,
      // date: "2025-01-24",
      date:moment().format('YYYY-MM-DD'),
      directionLaneAttribute:form.value.roadType.join(','),
      vehTypes:form.value.carType.join(','),//车辆类型
    },
    path:radiolist.value.find(item=>item.label==form.value.tabPosition)?.url
  })
  startLine()

  // transferSpaceApi()//空间对比
}
// 车道选择
const handleChangeRoadType = ()=>{
  // transferApi()//获取折线图api
  stopLine()
  updateParamsLine({
    array: true,
    method: "post",
    params: {
      // structureId: 69,
      structureId: props.dialogInfo?.direction_id,
      // date: "2025-01-24",
      date:moment().format('YYYY-MM-DD'),
      directionLaneAttribute:form.value.roadType.join(','),
      vehTypes:form.value.carType.join(','),//车辆类型
    },
    path:radiolist.value.find(item=>item.label==form.value.tabPosition)?.url
  })
  startLine()
  // detailApi()//顶部详情api
  stopDetail()
  updateParamsDetail({
    array: true,
    method: "post",
    params: {
      structureId: props.dialogInfo?.direction_id,
      date:moment().format('YYYY-MM-DD'),
      hour: moment().format('HH'),
      directionLaneAttribute:form.value.roadType.join(','),
      pVehTypes:"4,5",
      fVehTypes:"6,7"
    },
    path: "/trafficDirection/cntData"
  })
  startDetail()
}
// 车辆类型选择
const handleChangeCar = ()=>{
  // transferApi()//获取折线图api
  stopLine()
  updateParamsLine({
    array: true,
    method: "post",
    params: {
      // structureId: 69,
      structureId: props.dialogInfo?.direction_id,
      // date: "2025-01-24",
      date:moment().format('YYYY-MM-DD'),
      directionLaneAttribute:form.value.roadType.join(','),
      vehTypes:form.value.carType.join(','),//车辆类型
    },
    path:radiolist.value.find(item=>item.label==form.value.tabPosition)?.url
  })
  startLine()
}
// 点击视频监控按钮
const handleVideoMonitoring=()=>{
  //
  mapDialogTwo({
    source: 'VideoMonitoring',//视频监控
    data:props.dialogInfo
  })
}

onBeforeUnmount(()=>{
  // 关闭视频监控组件
  mapDialogTwo({
    source: '',
    data:'',
  })
  stopLine()//关闭定时器
  stopDetail()//关闭定时器
})
onMounted(()=>{
  // transferApi()//获取折线图api
  startLine()//开启定时器
  // detailApi()//顶部详情api
  startDetail()//开启定时器

  // transferSpaceApi()//空间对比api
})
watch(props, () => {
  visible3.value = true;
  // echartsOptions3.options = chartOption.changeOption2();
  loadingEcharts3.value = false;
});

const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog',{type:'close',isRefresh:isRefresh});
};
</script>
<style scoped lang="scss">

.video-alarm-dialog {
  width: 500px;
  min-height: 610px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  background-color: white;
  .my-header {
    height: 40px;
    width: 100%;
    line-height: 40px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding-left: 26px;
    background: #4f7aff;
    border-radius: 4px 4px 0px 0px;
    .dialog-title {
      font-size: 16px;
      color: #ffffff;
      margin-left: 4px;
      line-height: 1px;
    }
    .el-icon--left {
      cursor: pointer;
    }
    .my-header-left {
      display: flex;
      align-items: center;
    }
    .my-header-right {
      display: flex;
      align-items: center;
    }
    .tag-box {
      cursor: pointer;
      background: #1e6ace;
      border-radius: 5px;
      color: #ffffff;
      font-size: 12px;
      width: 70px;
      height: 22px;
      line-height: 22px;
      text-align: center;
      margin-right: 10px;
    }
  }

  .emergency-option {
    display: flex;
    justify-content: space-between;
    margin: 10px 10px;
    padding-left: 16px;
    .emergency-order {
      cursor: pointer;
      padding: 3px 10px;
      background: #4f7aff;
      color: #ffffff;
      margin-left: 20px;
      // width: 100px;
    }
  }
  .dialog-footer {
    width: 100%;
    display: flex;
    justify-content: center;
    align-content: center;
    margin: 20px 0;
  }
  .header-left-status {
    display: inline-block;
    width: 60px;
    height: 22px;
    font-size: 12px;
    background: #e95454;
    border-radius: 5px;
    color: #fff;
    text-align: center;
    line-height: 22px;
    margin-left: 10px;
  }
  .theme-color {
    background: #4f7aff;
    border: 1px solid #4f7aff;
  }
}
.form-content{
    height: 520px !important;
    overflow-y: auto;
    // overflow: scroll;
     /* Webkit browsers (Chrome, Safari) */
    &::-webkit-scrollbar {
      width: 4px !important; /* 滚动条宽度 */
    }

    &::-webkit-scrollbar-track {
      background: #f1f1f1; /* 滚动条轨道背景颜色 */
    }

    &::-webkit-scrollbar-thumb {
      background: #c7c9cc !important; /* 滚动条滑块的颜色 */
      border-radius: 4px; /* 滑块圆角 */
    }

    &::-webkit-scrollbar-thumb:hover {
      background: #c7c9cc !important; /* 滑块悬停时的颜色 */
    }

    /* Firefox */
    scrollbar-width: thin; /* 滚动条宽度 */
    scrollbar-color: #c7c9cc #f1f1f1 !important; /* 滑块颜色 轨道颜色 */
    .center-cont {
      width: 100%;
  display: flex;
  padding: 10px;
  color:#9d9d9d;
  .tag-box-center {
    background: #1e6ace;
    border-radius: 5px;
    color: #ffffff;
    font-size: 12px;
    width: 70px;
    height: 22px;
    line-height: 22px;
    text-align: center;
    margin-right: 10px;
    margin-left: 30px;
  }
}
  }

  .list-item {
  width: 23%;
  margin-top:10px;
  // margin: calc((100% - 4 * 20%) / 8);
  padding: 10px 0px 0px 0px;
  background: #edf1ff;
  border-radius: 6px;
  box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
  cursor: pointer;
  position: relative;
  .imgSty{
    position: absolute;
    width: 40px;
    height: 30px;
    top: -10px;
  }
  .title-index {
    color: #4f7aff;
    font-size: 12px;
  }
  .list-item-title {
    display: flex;
    align-items: center;
    margin-bottom: 5px;

    .list-item-title-text {
      font-size: 14px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      text-align: left;
      color: #262626;
      margin: 0 10px;
    }

    .list-item-time {
      font-size: 12px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #979797;
    }
  }

  .list-item-content {
    display: flex;
    align-items: center;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    margin-bottom: 5px;
    flex-flow: column;
    padding: 10px;
    .list-item-content-item-text {
      color: #979797;
    }

    .list-item-content-item-value {
      margin-top: 5px;
      color: #262626;
    }

    &:last-child {
      margin-bottom: 0;
    }
  }
}
:deep(.el-radio-group) {
  flex-wrap: nowrap;

}
:deep(.el-form-item--default){
  margin:10px 0px;
}
:deep(.el-radio-button__inner){
  padding:5px 10px;
}
</style>
