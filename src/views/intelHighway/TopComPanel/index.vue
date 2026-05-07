<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-19 09:18:45
 * @Description:
 * @FilePath: \suit-its-front\src\views\intelHighway\TopComPanel\index.vue
 * @LastEditTime: 2025-05-23 17:25:54
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
  <div class="top-com-panel">
    <div class="left-com">
      <img  src="@/assets/images/intelHighway/header/back.png" alt="返回" @click='handleBack' />
      <img  src="@/assets/images/intelHighway/header/refresh.png" alt="刷新"/>
      <div class="select-list">
        <ProSelect
        :default-one-value="true"
        style="width: 100%"
        :clearable="false"
        filterable
        :init-param="{ params: {} }"
        v-model:id="searchParam.projectId"
        v-model:name="searchParam.projectName"
        :dataList='dataList'
        />
<!--        @change="handleChangeClick" />-->
        <!-- :request-api="lib.api.projectManageApi.list" -->
      </div>
    </div>
    <div class="text">智慧高速可视化大屏</div>
    <div class="right-com">
     <img :src="getWeatherIcon(weatherData.icon)" alt=""><span class="temperature">{{weatherData?.text||'多云'}} &nbsp&nbsp {{weatherData?.temp||'30°C'}}</span>{{ currentTime }}
     <!-- <img src="@/assets/weatherIcons/104.svg" :alt="weatherData?.text" width="20" height="20">&nbsp&nbsp<span class="temperature">{{weatherData?.text||'晴'}} &nbsp&nbsp {{weatherData?.temp||'30°C'}}</span>{{ currentTime }} -->
    </div>
  </div>
</template>

<script lang="ts" setup>
import { PropType, ref, getCurrentInstance } from 'vue';
import { api } from '@/api/api';
import { ElMessage, ElMessageBox } from 'element-plus';
import useStore from '@/store';
const { proxy }: any = getCurrentInstance();
import {sessionStorage} from "@/utils/storage";
import {useRouter} from "vue-router";
const router = useRouter()
import axios from 'axios';

const searchParam = ref({
  projectId:'',
  projectName:''
})
const dataList = ref([
  {
    name:'阳信高速',
    id:'1'
  },
  {
    name:'阳信高速2',
    id:'2'
  }
])
const handleBack = ()=>{
  router.back()
}
const currentTime = ref('');
let timeInterval: ReturnType<typeof setInterval> | null = null;
// 格式化时间为 年月日 时分秒 星期
const formatTime = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  const weekMap = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const week = weekMap[date.getDay()];
  return `${year}/${month}/${day} ${hours}:${minutes}:${seconds} ${week}`;
};
// 启动时间更新定时器
const startTimer = () => {
  timeInterval = setInterval(() => {
    const now = new Date();
    currentTime.value = formatTime(now);
  }, 1000);
};
onMounted(()=>{
   // 初始化当前时间
  currentTime.value = formatTime(new Date());
  // 启动定时器
  startTimer();
  // dataList.value = sessionStorage.get('projectList')
  // console.log(dataList.value,'88887')
  getWeather()// 获取天气
  setInterval(getWeather, 3600 * 1000);// 3600 * 1000每小时更新一次天气 60*1000一分钟更新一次天气
})
onUnmounted(() => {
  if (timeInterval) {
    clearInterval(timeInterval);
    timeInterval = null;
  }
});
const weatherData=ref({})
const API_KEY = '2d7274d3f3b94c3b8f0c57983ef218b6';
const CITY_NAME = '阳春';
const LOCATION = '111.80,22.28';
const getWeather=async ()=>{
  // const api = await proxy.$api();
  // const res = await api.api.docRest.uploadImg.request();
  // if (res.result) {
  //  weatherData.value=res.result
  // } else {
  //   ElMessage.error(res.message);
  // }
 try {
    // // 1. 获取阳春市的城市ID
    // const locationRes = await axios.get(`https://geoapi.qweather.com/v2/city/lookup`, {
    //   params: {
    //     location: CITY_NAME, // 指定查询阳春市
    //     key: API_KEY
    //   }
    // });
    // console.log(locationRes,'获取城市位置信息');
    // if (locationRes.data.code !== '200' || !locationRes.data.location?.length) {
    //   throw new Error(`未找到${CITY_NAME}的位置信息`);
    // }
    // // 提取阳春市的ID（确保获取的是广东阳春市）
    // const yangchunCity = locationRes.data.location.find(
    //   (city: any) => city.adm1 === '广东' && city.name === CITY_NAME
    // ) || locationRes.data.location[0]; // 如果没有找到精确匹配，使用第一个结果
    // const locationId = yangchunCity.id;
    // 2. 获取指定城市的实时天气
    const weatherRes = await axios.get(`https://nv7fbyewjb.re.qweatherapi.com/v7/weather/now`, {
      params: {
        // location: locationId,
        location:LOCATION,
        key: API_KEY
      }
    });
    if (weatherRes.data.code === '200') {
      weatherData.value = {
        text: weatherRes.data.now.text,  // 天气状况
        temp: weatherRes.data.now.temp,  // 温度
        icon: weatherRes.data.now.icon   // 天气图标代码
      };
    } else {
      throw new Error(`获取天气失败: ${weatherRes.data.code}`);
    }
  } catch (error: any) {
    ElMessage.error(`获取${CITY_NAME}天气信息失败，请稍后重试`);
    // 设置默认值
    weatherData.value = { text: '未知', temp: '--' };
  }
}
// 动态获取图标路径
const getWeatherIcon = (iconCode) => {
  try {
    return new URL(`/src/assets/weatherIcons/${iconCode}.svg`, import.meta.url).href
  } catch {
    return new URL('/src/assets/weatherIcons/104.svg', import.meta.url).href
  }
};
</script>

<style lang="scss" scoped>
.top-com-panel{
  width: 100%;
  height: 81px;
  border-radius: 0px 0px 0px 0px;
  background:url('@/assets/images/intelHighway/header/headerTopBg.png') no-repeat center;
  background-size: 100% 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  position: absolute;
  top: 0;
  .left-com{
    width: 400px;
    display: flex;
    align-items: center;
    img{
      display: inline-block;
      cursor: pointer;
      margin-right: 22px;
      z-index: 1;
    }
    .select-list{
      display: inline-block;
      width: 160px;
      // border:1px solid red;
      // height: 28px;
      line-height: 28px;
      margin-left: 8px;

    }
  }
  .text{
    position: absolute;
    display: inline-block;
    font-family: PangMenZhengDao, PangMenZhengDao;
    font-weight: 400;
    font-size: 52px;
    height: 59px;
    line-height: 59px;
    letter-spacing: 1px;
    text-shadow: 0px 4px 4px rgba(0,0,0,0.5);
    font-style: normal;
    text-transform: none;
    // margin: auto;
    text-align: center;
    left: 50%;
    transform: translateX(-50%);
    // background: linear-gradient(95.1735958483854deg, #FFFFFF 35%, #0099FF 100%);
  }
  .right-com{
    font-family: PingFang SC, PingFang SC;
    display: flex;
    align-items: center;
    .temperature{
      padding-right: 30px;
    }
     img {
      margin-right:10px;
      font-size: 18px; /* 调整图标大小 */
      width:22px ;
      height:22px;
      filter: invert(100%) brightness(1000%);
    }
  }
}
</style>
