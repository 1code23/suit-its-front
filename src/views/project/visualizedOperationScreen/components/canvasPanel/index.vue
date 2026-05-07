<script setup lang="ts">
import { defineExpose } from 'vue';
import ScaleCanvas from './ScaleCanvas.vue';
import iconTemplate from './components/iconTemplate.vue';
import { reactive, defineProps, onMounted, ref, watch, computed, getCurrentInstance, onUnmounted, toRaw } from 'vue';
import { BT_BIG_COMPONENT_CODE, BT_COMPONENT_CODE, Device, DeviceRest, getEnumKey, IconAttr } from './Device';
import { directionIsNorth, metreToString, mileageToNumber,deepCloneArray } from './index.ts';
import useStore from '@/store';

const { facility, app } = useStore();
const { proxy } = getCurrentInstance() as any;

const props = defineProps({
  mileageIntervalList: {}, // 新增属性以接收父组件传递的数据
  middleStyle: {},
  panelWidth: {}
});

onUnmounted(() => {
});
const isShowMenu = ref(false);

let markerImgWidth = 27; // 标签图片默认宽度
const data = reactive({
  mileageList: [] as any[],
  canvasContext: null as any,
  activeMileage: 'RK1+284',
  // 显示柱状图
  isShowHistogram: false,
  histogramData: [],
  markerDataAll: {}
});
let getContextResolve,
  getContextPromise = new Promise(resolve => (getContextResolve = resolve));

const getContext = function (t) {
  data.canvasContext = t;
  getContextResolve(1);
};

let mileageListOriginal;
let oneStageDistance: any = null; // 里程一段距离
/** code 设施编码 **/
const getMileageList = async function (code?: string) {
  // rest/bridgeTunnel/getList
  // const { api } = await proxy.$api();
  // const { result } = await api.bridgeTunnelRest.getList.request({ currPage: 1, pageSize: 10, params: {} });
  // const result = mileageIntervalList;
   // 使用通过 prop 传递的数据
  const result = props.mileageIntervalList;
  let foundCode = code;
    if (!result.list) {
    console.error('mileageIntervalList does not contain a list property');
    return;
  }
  if (!code) {
    foundCode = app.dictMap['dp_mileageDefault']?.find(it => it.name.includes('编码'))?.code;
  }
  const foundItem = result.list.find(it => it.code === foundCode) ?? result?.list[0];
  // 起始、结束米数
  const startM: number = mileageToNumber(foundItem.startTheStation),
    endM: number = mileageToNumber(foundItem.endTheStation);
  // 总长度
  const total: number = endM - startM;
  // 里程方向
  const direction: string = foundItem.startTheStation.match(/[A-Z]+K/)?.[0];
  oneStageDistance = total / Number(foundItem.nodeWhichBelongs || 1) ?? 1;
  let tempArr: any = [];
  mileageListOriginal = new Array(Number(foundItem.nodeWhichBelongs || 1) ?? 1).fill(0).map((it, i) => {
    let m = startM + Math.trunc(oneStageDistance * (i + 1)); //Math.truncqy 去除小数部分
    let m2 = metreToString(m, 'K');
    tempArr.push(m2);
    return {
      direction: direction,
      distance: m,
      mileage: metreToString(m, direction),
      temp_mileage: m2
    };
  });
  data.mileageList = tempArr;
};
// 监听 mileageIntervalList 变化
watch(
  () => props.mileageIntervalList,
  async (newVal) => {
    // console.log(newVal,'监听mileageIntervalList变化');
    if (newVal) {
      await getMileageList();
      getDevice(); // 获取设备数据（里程程上的图标点位信息）
    }
  },
  { immediate: true, deep: true }
);
const _setDeviceAttr = async function (rest: DeviceRest, param = {}, active = false,mileageData:{list:Array<any>}) {
  // console.log(rest,param,active,6666,mileageData);
  let params = Array.isArray(param) ? param : [param];
  // params[0].mileageSimulateList={list:[]}
  params[0].mileageSimulateList=mileageData
  // console.log(params,'路段参数数据');
  await rest.getList(...params);  // 异步调用 rest 对象的 getList 方法 获取数据
  data.markerDataAll[rest.id] = rest.list; //标记点位数据
  deviceButtons.value.push({
    name: rest.id,
    active, // 默认勾选
    componentCode: rest.componentCode,
    subComponentCode: rest.subComponentCode
  });
};
// 获取设备数据（里程程上的图标点位信息）
const getDevice = async function (mileageData?: { list: Array<any> }): Promise<void> {
   if (!mileageData) {
    mileageData = { list: [] };
  }
  // --获取所有设备数据 start 临时
  let facility={id:"facility"}
  const jtzs = new DeviceRest(BT_COMPONENT_CODE.交通指示, proxy, BT_BIG_COMPONENT_CODE.交通指示);
};
const getMarkPosition = async function (devices,mileageData: { list: Array<any> }) {
  // await getMileageList();
  let arrstr = "";
  if(devices.length==2){
  arrstr=`${BT_COMPONENT_CODE.交通指示},${BT_COMPONENT_CODE.情报板}`
}else if(devices.length==1&&devices[0]==1){
  arrstr=`${BT_COMPONENT_CODE.交通指示}`
}else if(devices.length==1&&devices[0]==2){
  arrstr=`${BT_COMPONENT_CODE.情报板}`
}
  const facility = { id: "facility" }; // facility 不在 configs 中定义
  const jtzs = new DeviceRest(BT_COMPONENT_CODE.交通指示, proxy, BT_BIG_COMPONENT_CODE.交通指示);
  await _setDeviceAttr(jtzs, { subComponentCode: arrstr, facilityId: facility.id,mileageData }, true,mileageData);
}

// 使用 defineExpose 暴露方法
defineExpose({
  getMarkPosition
});
const getMarkerDistance = function (d: number, item: { imgWidth }): string {
  const oneStageW = data.canvasContext!.mileagePoints[0][1] - data.canvasContext.mileagePoints[0][0];//画布上表示一阶段里程的宽度（以像素为单位）。
  const oneStageM = oneStageDistance; // 一阶段代表的长度 一阶段代表的实际里程长度
  const diff = Math.abs(mileageListOriginal[0].distance - oneStageM);//第一个设备的实际里程值与一阶段代表的实际里程长度之间的差值 Math.abs绝对值
  const px = oneStageW / oneStageM; //d: 设备的实际里程值。
  // console.log(diff,'差值',mileageListOriginal[0].distance,oneStageM);
  let result = (d - diff) * px + data.canvasContext.offset - 2 - (item.imgWidth !== undefined ? item.imgWidth : markerImgWidth) / 2;
  if (!result || isNaN(result)) {
    throw new Error('存在异常设备数据，无法计算对应距离');
    // console.error('存在异常设备数据，无法计算对应距离')
  }
  if (result < 0) {
    console.error('设备里程位置为负数', item);
    result = 0;
  }
  return `${Math.trunc(result)}px`; //Math.trunc 去除小数部分
};

interface DeviceStatusType {
  name: string;
  active: boolean;
  componentCode?: string;
  subComponentCode?: string;
}
interface DeviceListType {
  list: Array<Device>;
}
type DeviceType = DeviceStatusType & DeviceListType;
// 根据空间类型分类后的设备数据： '主线通道': [...]
const deviceNames = ref<Array<DeviceType>>([]);
watch(
  () => data.markerDataAll,
  (a, n) => {
    let names = {};
    Object.keys(data.markerDataAll).forEach(key => {
      Object.keys(data.markerDataAll[key]).forEach(key2 => {
        if (names[key2]) {
          names[key2].push({ [key]: data.markerDataAll[key][key2] });
        } else {
          Reflect.set(names, key2, [{ [key]: data.markerDataAll[key][key2] }]);
        }
      });
    });
    deviceNames.value = Object.keys(names).map((it, index) => {
      return {
        name: it,
        active: index === 0,
        list: deepCloneArray(names[it]) //防止地址引用导致更改某个子属性时触发markerDataAll的watch
      };
    });
  },
  { deep: true }
);

const deviceButtons = ref<Array<DeviceStatusType>>([]);
// 大小类code数组 可筛选小类按钮
const deviceButtonsByComponentCode = ref<Array<string>>([]);
const deviceButtonsBySubComponentCode = ref<Array<string>>([]);
// 大类-小类 按钮树结构
const deviceButtonsAttr = computed(() => {
  let arr: any = deviceButtons.value;
  // 可从外部传递code分类显示按钮
  if (deviceButtonsByComponentCode.value.length) {
    arr = deviceButtons.value.filter(it => deviceButtonsByComponentCode.value.includes(it.componentCode || ''));
  }
  if (deviceButtonsBySubComponentCode.value.length) {
    arr = deviceButtons.value.filter(it => deviceButtonsBySubComponentCode.value.includes(it.componentCode || ''));
  }
  if (deviceButtonsBySubComponentCode.value.length || deviceButtonsByComponentCode.value.length) {
    deviceButtons.value.forEach(it => (it.active = false));
    if (arr[0]) {
      arr[0].active = true;
    }
  }
  // 可从外部传递code分类显示按钮 end
  // 筛选大类树级结构
  let tempObj = {};
  arr.forEach(it => {
    const key = getEnumKey(BT_BIG_COMPONENT_CODE, it.componentCode);
    let _it = toRaw(it);
    if (!tempObj[key]) {
      tempObj[key] = reactive({
        name: key,
        active: _it.active,
        children: [it]
      });
    } else {
      tempObj[key].children.push(it);
    }
  });
  return Object.values(tempObj);
});
const subComponentCodeDeviceButtons = computed(() => {
  return deviceButtonsAttr.value
    .filter((it: any) => it.active)
    .map((it: any) => it.children)
    .flat();
});
const customMarkers = ref<any>([]);
const markerDatas = computed(() => {
  const activeButtonNames = [...deviceButtons.value].filter(it => it.active).map(it => it.name);

  const temp = deviceNames.value.filter(it => it.active);
  const arr = (temp.length && temp) || [];
  const result = {
    自定义: customMarkers.value
  };
  arr.forEach(it => {
    it.list.forEach(kt => {
      Object.keys(kt).forEach(key => {
        if (activeButtonNames.includes(key)) {
          if (result[key]) {
            result[key] = result[key].concat(kt[key]);
          } else {
            Reflect.set(result, key, kt[key]);
          }
        }
      });
    });
  });
  // console.log(result,'遍历数据')
  return result;
});
// 监听实时变化的设备数据计算偏移距离
watch(
  () => markerDatas,
  async () => {
    await getContextPromise;
    Object.keys(markerDatas.value).forEach(key => {
      markerDatas.value[key].forEach((item: IconAttr) => {
        // 偏移距离
        item.leftOffset = getMarkerDistance(item.m as number, item as any);
        // 上下行方向
        item.d = <number>directionIsNorth(item.mileage);
      });
    });
  },
  { deep: true }
);
// canvas变动时 重新设置标签位置
const onDrawComplete = function () {
  Object.keys(markerDatas.value).forEach(key => {
    markerDatas.value[key].forEach((item: IconAttr) => {
      // 偏移距离
      item.leftOffset = getMarkerDistance(item.m as number, item as any);
    });
  });
};

// 根据选择设施更新数据
// watch(
//   () => facility.id,
//   async () => {
//     deviceButtons.value = [];
//     await getMileageList();
//     getDevice(); // 获取设备数据（里程程上的图标点位信息）
//   }
// );
onMounted(async () => {
  // await getMileageList();
  getDevice();// 获取设备数据（里程程上的图标点位信息）
});

// 暂时废弃了
// const onclickItem = function (e) {
//   console.error('点击了图标', e);
//   // EngineApi.SetCameraViewByMileage('acb8b7566e384c2cb207222413956211_0')
//   // EngineApi.SetCameraViewByMileage(e.row?.modelId);
//   // setCheckLocation(e.mileage);
// };
const check = ref({
  left: '',
  top: '',
  d: 0,
  show: false
});
const setCheckLocation = function (mileage) {
  if (!mileage) {
    check.value.show = false;
    return;
  }
  check.value.show = true;
  check.value.left = getMarkerDistance(mileageToNumber(mileage), { imgWidth: 42 });
  let d = directionIsNorth(mileage);
  check.value.d = d as number;
  check.value.top = !d ? '55px' : '141px';
};
const handleComponentCodeNameClick = function (it) {
  it.active = !it.active;
  !it.active &&
    it.children.forEach(kt => {
      kt.active = false;
    });
};
// 添加点击标记点的背景颜色效果 start
const selectedMarkerId = ref(null); // 添加选中的标记ID
// 提供给子组件的方法
const markClickClassItem = (row) => {
  // 如果点击的是同一个，则取消选中
  if (selectedMarkerId.value === row.id) {
    selectedMarkerId.value = null;
  } else {
    // 否则选中新点击的
    selectedMarkerId.value = row.id;
  }
};
// 通过 provide 提供给子组件
provide('markClickClassItem', markClickClassItem);
provide('selectedMarkerId', selectedMarkerId);
// 添加点击标记点的背景颜色效果 end
</script>

<template>
  <div class="bh-middle" style="height: 153px; bottom: 0px">
    <scale-canvas
      :active="data.activeMileage"
      :isShowHistogram="data.isShowHistogram"
      :histogramData="data.histogramData"
      @draw-complete="onDrawComplete"
      :minScale="2"
      :reset="props.middleStyle"
      @getContext="getContext"
      :mileageList="data.mileageList"
      :markerDatas="markerDatas"
    ></scale-canvas>
    <div class="bh-container">
      <div style="position: absolute; left: 0; top: 0" v-for="(item, index) in markerDatas" :key="index">
        <!-- 上下的图标 -->
        <!-- <icon-template v-for="(it, i) in item" :key="i" v-bind="it" @clickItem="onclickItem(it)"></icon-template> -->
        <icon-template v-for="(it, i) in item" :key="i" v-bind="it" :selected-id="selectedMarkerId"></icon-template>
      </div>
      <img
        v-show="check.show"
        alt=""
        src="./img/check.png"
        style="position: absolute; left: 0; top: 0; width: 42px"
        :style="{ top: check.top, left: check.left }"
      />
      <div class="line-view">
        <div class="title">阳春</div>
        <!--        <div class="line"></div>-->
        <div class="title">信宜</div>
      </div>
      <div class="menu" @click.stop="isShowMenu = !isShowMenu" v-if="false">
        <div class="menu-float" v-show="isShowMenu">
          <div @click.stop="() => {}">
            <div :class="{ 'm-active': it.active }" v-for="(it, index) in deviceButtonsAttr" :key="index" @click="handleComponentCodeNameClick(it)">
              {{ it.name }}
            </div>
            <!--                        <div>通风系统</div>-->
          </div>
          <div @click.stop="() => {}" style="display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; grid-template-rows: 52px">
            <div :class="{ 'm-active': it.active }" v-for="(it, i) in subComponentCodeDeviceButtons" :key="i" @click="it.active = !it.active">
              {{ it.name }}
            </div>
          </div>
        </div>
      </div>
      <div class="marker-group" v-if="false">
        <div :class="it.active ? 'm-active' : ''" v-for="(it, index) in deviceNames" :key="index" @click="it.active = !it.active">{{ it.name }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.popperStyle2 {
  color: #ffffff !important;
  font-size: 14px !important;
  padding: 10px 14px !important;
  min-width: 10px !important;
  border: #303133 !important;
  border-radius: 4px 4px 4px 4px !important;
  background: rgb(37, 47, 61) !important;
  width: auto !important;
  .el-popper__arrow::before {
    background: rgb(37, 47, 61) !important;
    border-color: rgb(146, 150, 168) !important;
  }
}
</style>
<style scoped lang="scss">
@import './components/bs-base';
.bh-middle {
  height: 100%;
  //background: #274d6d;
  // background-image: url('./img/middleBg.png');
  background-color: white;
  background-size: 100% 100%;
  padding: 2px;
  position: relative;
  margin: 0 6px;
  user-select: none;
  //background-color: rgba(38, 69, 94, 0.6);
  border-radius: 14px;

  .bh-container {
    opacity: 0.9;
    width: 100%;
    height: 100%;
    position: relative;
    // background-image: url('./img/middleBg-2.png');
    background-size: 100% 100%;
    z-index: 20;
    //background: radial-gradient(circle at center, transparent 0, transparent 0, rgba(0,0,0,0.15) 100%);
    .check-img {
      position: absolute;
      width: 50px;
      height: 21px;
      transition: all 1s;
    }
    .line-view {
      pointer-events: none;
      width: 100%;
      height: 26px;
      display: flex;
      justify-content: space-between;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      // padding: 0 18px;
      width: 98%;
      height: 50px;
      align-items: center;
      margin: 0 18px;
      .title {
        font-family: $bs-PingFang-SC-Medium;
        font-size: 22px;
        color: black;
        line-height: 26px;
        // text-shadow: 0 0 4px #18d5fe;
        // -webkit-background-clip: text;
      }

      .line {
        width: 91%;
        height: 3.5px;
        //border-top: solid 1px;
        //border-image-source: linear-gradient(to right, rgba(99, 142, 189, .5), #648ebd, rgba(99, 142, 189,0.5));;
        //border-image-slice: 1;
        background: linear-gradient(to right, rgba(0, 0, 0, 0.01), #172e4b, rgba(0, 0, 0, 0.01));
        border-top: 2.5px solid;
        border-image: linear-gradient(90deg, rgba(88, 144, 194, 0.11), rgba(88, 144, 194, 1), rgba(88, 144, 194, 0)) 1 1;
        position: relative;
        top: 11px;
      }
    }
  }
}
.bh-container {
  opacity: 0.9;
  width: 100%;
  height: 100%;
  position: relative;
  // background-image: url('./img/middleBg-2.png');
  background-size: 100% 100%;
  z-index: 20;
  .line-view {
    pointer-events: none;
    width: 100%;
    height: 26px;
    display: flex;
    justify-content: space-between;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    padding: 0 18px;

    .title {
      font-family: $bs-PingFang-SC-Medium;
      font-size: 22px;
      // color: #ffffff;
      color: black;
      line-height: 26px;
      // text-shadow: 0px 0px 4px #18d5fe;
      // -webkit-background-clip: text;
    }

    .line {
      width: 91%;
      height: 3.5px;
      //border-top: solid 1px;
      //border-image-source: linear-gradient(to right, rgba(99, 142, 189, .5), #648ebd, rgba(99, 142, 189,0.5));;
      //border-image-slice: 1;
      background: linear-gradient(to right, rgba(0, 0, 0, 0.01), #172e4b, rgba(0, 0, 0, 0.01));
      border-top: 2.5px solid;
      border-image: linear-gradient(90deg, rgba(88, 144, 194, 0.11), rgba(88, 144, 194, 1), rgba(88, 144, 194, 0)) 1 1;
      position: relative;
      top: 11px;
    }
  }
}
.menu {
  position: absolute;
  left: 0;
  top: -51px;
  background-image: url('./img/menu.png');
  background-size: 100% 100%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  .menu-float {
    position: absolute;
    left: 43px;
    bottom: 0;
    min-width: 441px;
    width: fit-content;
    background: rgba(7, 37, 65, 0.6);
    border-radius: 4px 4px 4px 4px;
    border: 1px solid rgba(0, 157, 255, 0.8);
    padding: 19px 6px 19px 21px;
    display: flex;
    flex-wrap: nowrap;
    & > div:first-child {
      width: 100px;
      height: fit-content;
      border-right: solid 1px rgba(0, 157, 255, 1);
      margin-right: 6px;
    }
    & > div {
      display: flex;
      flex-wrap: wrap;
      .m-active {
        background-image: url('./img/btn-ac-bg.png');
      }
    }
    & > div > div {
      background-image: url('./img/btn-bg.png');
      background-size: 100% 100%;
      min-width: 88px;
      width: fit-content;
      height: 43px;
      line-height: 43px;
      text-align: center;
      margin-right: 15px;
      margin-bottom: 10px;
    }
  }
}
.marker-group {
  position: absolute;
  right: 0;
  width: fit-content;
  max-width: 297px;
  bottom: 157px;
  line-height: 43px;
  & > div {
    display: inline-block;
    background-image: url('./img/btn-bg.png');
    background-size: 100% 100%;
    padding: 5px;
    width: fit-content;
    min-width: 88px;
    height: 43px;
    line-height: 35px;
    text-align: center;
    margin-left: 10px;
    font-family: $bs-PingFang-DemiLight;
    font-weight: bold;
    font-size: 16px;
    cursor: pointer;
  }

  .m-active {
    background-image: url('./img/btn-ac-bg.png');
    //background: rgba(96, 178, 235);
  }
}
</style>
