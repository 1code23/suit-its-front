<!-- 智慧感知 -->
<template>
  <CardBg class="card-bg" title='智慧感知' :icon="perception"  height="472px">
    <template #con>
      <div class="perception-com">
        <el-carousel indicator-position="none" trigger="click" :autoplay="false" height="150px">
          <el-carousel-item v-for="(item,index) in  Math.ceil(perceptionList.length /6)" :key="item">
            <ul class="perception-list">
              <li  :key="item">
                <div :class="`perception-item ${(tabActive==index * 6)?'active':''}`" @click='handleClick(index * 6,perceptionList[index * 6])'>
                  <div class="left-con">
                    <div class="name">{{ perceptionList[index * 6]?.title }}</div>
                    <div class="num">{{ perceptionList[index * 6]?.count}}</div>
                  </div>
                  <div class="right-con">
                    <img :src="getAssetsFile(`images/intelHighway/perception/icon${index * 6+1}.png`)"/>
                  </div>
                </div>
              </li>
              <li  :key="item" v-if="perceptionList[index * 6+1]">
                <div :class="`perception-item ${(tabActive==index * 6+1)?'active':''}`" @click='handleClick(index * 6+1,perceptionList[index * 6+1])'>
                  <div class="left-con">
                    <div class="name">{{ perceptionList[index * 6+1]?.title }}</div>
                    <div class="num">{{ perceptionList[index * 6+1]?.count}}</div>
                  </div>
                  <div class="right-con">
                    <img :src="getAssetsFile(`images/intelHighway/perception/icon${index * 6+2}.png`)"/>
                  </div>
                </div>
              </li>

              <li  :key="item" v-if="perceptionList[index * 6+2]">
                <div :class="`perception-item ${(tabActive==index * 6+2)?'active':''}`" @click='handleClick(index * 6+2,perceptionList[index * 6+2])'>
                  <div class="left-con">
                    <div class="name">{{ perceptionList[index * 6+2]?.title }}</div>
                    <div class="num">{{ perceptionList[index * 6+2]?.count}}</div>
                  </div>
                  <div class="right-con">
                    <img :src="getAssetsFile(`images/intelHighway/perception/icon${index * 6+3}.png`)"/>
                  </div>
                </div>
              </li>
              <li  :key="item" v-if="perceptionList[index * 6+3]">
                <div :class="`perception-item ${(tabActive==index * 6+3)?'active':''}`" @click='handleClick(index * 6+3,perceptionList[index * 6+3])'>
                  <div class="left-con">
                    <div class="name">{{ perceptionList[index * 6+3]?.title }}</div>
                    <div class="num">{{ perceptionList[index * 6+3]?.count}}</div>
                  </div>
                  <div class="right-con">
                    <img :src="getAssetsFile(`images/intelHighway/perception/icon${index * 6+4}.png`)"/>
                  </div>
                </div>
              </li>
              <li  :key="item" v-if="perceptionList[index * 6+4]">
                <div :class="`perception-item ${(tabActive==index * 6+4)?'active':''}`" @click='handleClick(index * 6+4,perceptionList[index * 6+4])'>
                  <div class="left-con">
                    <div class="name">{{ perceptionList[index * 6+4]?.title }}</div>
                    <div class="num">{{ perceptionList[index * 6+4]?.count}}</div>
                  </div>
                  <div class="right-con">
                    <img :src="getAssetsFile(`images/intelHighway/perception/icon${index * 6+5}.png`)"/>
                  </div>
                </div>
              </li>
              <li  :key="item" v-if="perceptionList[index * 6+5]">
                <div :class="`perception-item ${(tabActive==index * 6+5)?'active':''}`" @click='handleClick(index * 6+5,perceptionList[index * 6+5])'>
                  <div class="left-con">
                    <div class="name">{{ perceptionList[index * 6+5]?.title }}</div>
                    <div class="num">{{ perceptionList[index * 6+5]?.count}}</div>
                  </div>
                  <div class="right-con">
                    <img :src="getAssetsFile(`images/intelHighway/perception/icon${index * 6+6}.png`)"/>
                  </div>
                </div>
              </li>
            </ul>
          </el-carousel-item>
        </el-carousel>
        <ListCon ref="refListCon" :requestApi='getListApi' :activeTitle="activeTitle"></ListCon>
      </div>
    </template>
  </CardBg>
</template>

<script lang='ts' setup>
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import ListCon from '@/views/intelHighway/LeftComPanel/perceptionCom/listCon.vue'
import perception from '@/assets/images/intelHighway/perception/perception.png'//智慧感知
import useStore from '@/store';
import {getAssetsFile} from '@/utils/index'
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const refListCon = ref<any>(null)
const tabActive = ref(0)
const perceptionList = ref<any>([])

// 报警来源类型
const activeTitle = ref('视频报警')
const sourceTypeList = ref<Array<any>>(app.dictMap['alert_source_type']);
const sourceTypeListMap = {};

sourceTypeList.value.forEach((item: any) => {
  sourceTypeListMap[item.name] = item.code;
});
sourceTypeListMap['交通态势'] = sourceTypeListMap['拥堵报警'];
//选中tab
const handleClick = (index:number,item:any)=>{
  activeTitle.value = item.title
  tabActive.value = index
  refListCon.value?.getListApi(1, item.title)
}


const getListApi = async(value:number, title?: string)=>{
  let sourceType = sourceTypeListMap[activeTitle.value]
  let exclSourceTypes:any = []
  if(title && title === '设备指标') {
    sourceType = "channel"
    exclSourceTypes = ["channel:fault","channel:BDS","channel:BP","channel:QXZ"]
  }
  const params = {
    currPage:value,
    pageSize:10,
    params: {
      projectId: app.projectId,
      dealStatus: 'unprocessed',
      alertCategory: "now",
      sourceType,
      exclSourceTypes
    }
  }
  try{
    const api = await proxy.$api();
    const res = await api.api.opAlertRest.list.request(params)
    return {res,page:params.currPage}
  }catch(err){
    console.log(err)
  }
}

// 获取头部列表
const getTabList = async()=>{
  const alertSourcetypeMap = {};
  [...app.dictMap['alert_source_type'],{name:"设备指标",code:"channel"}].forEach((item: any) => {
    alertSourcetypeMap[item.code] = item.name;
    if (item.name === '拥堵报警') {
      alertSourcetypeMap[item.code] = '交通态势';
    }
  });
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.countBySourceType.request({
    projectId: app.projectId,
    exclSourceTypes: ["channel:QL", "channel:SD", "channel:YB", "channel:ZD"],
    alertCategory: 'now'
  });

  const res1 = await api.api.opAlertRest.countAlertStatus.request({
    exclSourceTypes: ["channel:fault","channel:BDS","channel:BP","channel:QXZ"],
    sourceType: "channel",
    projectId: app.projectId,
    alertCategory: 'now'
  });

  if(res && res.success&&res1&&res1.success){
    let arr=[...res.result,...[{...res1.result,sourceType:"channel"}]]
    const list = arr.map(
      // state.operationAlarmTypeList = res.result.map(
      (item: any, index: number) => ({
        id: index + 1,
        title: alertSourcetypeMap[item.sourceType],
        status: '报警中',
        count: item.unprocessedCount || 0
      })
    ).filter((item: any) => item.title !== '边坡安全');
    perceptionList.value = list
    const titles = ['视频报警', '交通态势', '气象环境', '重点车辆', '设备故障', '边坡安全', '电力系统','设备指标']
    const orderMap = titles.reduce((acc, name, index) => {
        acc[name] = index;
        return acc;
    }, {});
    // 排序
    perceptionList.value.sort((a:any, b:any) => orderMap[a.title] - orderMap[b.title]);
  }
}
onMounted(()=>{
  getTabList()//头部tab
})
</script>

<style lang='scss' scoped>
*{
  margin: 0;
  padding: 0;
}
ul,li{
  list-style: none;
}
.perception-com{
  .perception-list{
    display: flex;
    flex-wrap: wrap;
    padding-bottom: 20px;
    li{
      margin-top: 18px;
      width: 33.33%;
      .perception-item{
        width: 136px;
        height: 55px;
        background: url('@/assets/images/intelHighway/perception/tab.png') no-repeat center;
        padding: 9px 10px;
        display: flex;
        justify-content: space-between;
        cursor: pointer;
        .left-con{
          .name{
            font-family: PingFang SC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #87C7F5;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
          .num{
            font-family: PangMenZhengDao, PangMenZhengDao;
            font-weight: 400;
            font-size: 20px;
            color: #F5E74F;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
        }
        .right-con{
        }
        &.active{
          background: url('@/assets/images/intelHighway/perception/tabActive.png') no-repeat center;
          .left-con{
            .name{
              color: #FFFFFF;
            }
          }
        }
      }
    }
  }
}
</style>
