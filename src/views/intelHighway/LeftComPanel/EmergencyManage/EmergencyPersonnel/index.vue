<!-- 应急人员 -->
<template>
    <CardBg class="card-bg" :icon='TitleIcon' title='应急人员'  height="186px">
      <template #right>
        <span>总数：{{dataList.length}}</span>
      </template>
      <template #con>
        <div class='emergency-personnel' v-if="dataList.length>0">
          <!-- <ul class="data-list">
            <li v-for="(item,index) in dataList" :key="index">
              <div class="list-item">
                <div class="img-left">
                  <img src='@/assets/images/intelHighway/leftComPanel/emergencyPersonnel/personIcon.png'/>
                </div>
                <div class="list-right">
                  <div class="name">{{item.name}}</div>
                  <div class="number">{{item.number}}</div>
                </div>
              </div>
            </li>
          </ul> -->
          <el-carousel height="140px" arrow="never" indicator-position="none" :interval="5000">
          <el-carousel-item v-for="(items, pageIndex) in pagedDataList" :key="pageIndex">
            <ul class="data-list">
              <li v-for="item in items" :key="item.name">
                <div class="list-item">
                  <div class="img-left">
                    <img src='@/assets/images/intelHighway/leftComPanel/emergencyPersonnel/personIcon.png' />
                  </div>
                  <div class="list-right">
                    <div class="name">{{ item.name }}</div>
                    <div class="number">{{ item.phoneNumber }}</div>
                  </div>
                </div>
              </li>
            </ul>
          </el-carousel-item>
        </el-carousel>
        </div>
        <!-- <noData v-if="dataList.length<=0"/> -->
      </template>
    </CardBg>
</template>

<script lang='ts' setup>
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import TitleIcon from '@/assets/images/intelHighway/leftComPanel/emergencyPersonnel/titleIcon.png'
import { ref,getCurrentInstance,onMounted } from 'vue'
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();
import { ElMessage } from 'element-plus';
import noData from '@/views/intelHighway/Components/NoData/index.vue'
// const dataList = ref([
//   {
//     name:'刘峰远',
//     number:"177889731984",
//   },
//   {
//     name:'刘峰远',
//     number:"177889731984",
//   },{
//     name:'刘峰远',
//     number:"177889731984",
//   },{
//     name:'刘峰远',
//     number:"177889731984",
//   },
// ])
// 计算属性：将数据列表分页，每页4条
// const pagedDataList = computed(() => {
//   const pages = []
//   for (let i = 0; i < dataList.value.length; i += 4) {
//     pages.push(dataList.value.slice(i, i + 4))
//   }
//   return pages
// })
const dataList=ref([])
const pagedDataList=ref([])
onMounted(()=>{
  getList()
})
const getList = async () => {
  try {
    const api = await proxy.$api();
    const res = await api.api.opPersonRest.list.request({
      params:{projectId: app.projectId},
    });

    if (res && res.success) {
      // 获取原始数据
      dataList.value = res.result.list || [];
      // 处理分页（每页4条）
      const pageSize = 4;
      const pages = [];
      for (let i = 0; i < dataList.value.length; i += pageSize) {
        pages.push(dataList.value.slice(i, i + pageSize));
      }
      pagedDataList.value = pages;
    } else {
      ElMessage.error(res?.message || '获取数据失败');
    }
  } catch (error) {
    ElMessage.error('网络请求失败');
  }
};
</script>

<style lang="scss" scoped>
.emergency-personnel{
  padding-top: 14px;
  .data-list{
    display: flex;
    flex-wrap: wrap;
    li{
      width: 50%;
      margin-bottom:7px;
      .list-item{
        padding-left: 9px;
        width: 208px;
        height: 52px;
        background: rgba(19,84,133,0.3);
        border-radius: 4px 4px 4px 4px;
        display: flex;
        align-items: center;
        .img-left{
          width: 33px;
          height: 33px;
          line-height:33px;
          text-align:center;
          background: #03284D;
          border-radius: 0px 0px 0px 0px;
          border-radius: 50%;
        }
        .list-right{
          padding-left: 15px;
          .name{
            font-family: PingFang SC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #FFFFFF;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
          .number{
            font-family: PingFang SC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #9FBBD3;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
        }
       
      }
    }
  }
}
</style>