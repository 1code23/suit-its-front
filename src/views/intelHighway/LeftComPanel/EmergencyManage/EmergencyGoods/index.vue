<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-23 17:30:21
 * @Description: 应急车物资
 * @FilePath: \suit-its-front\src\views\intelHighway\LeftComPanel\EmergencyManage\EmergencyGoods\index.vue
 * @LastEditTime: 2025-05-28 15:21:01
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<!-- 应急车物资 -->
<template>
  <div class='emergency-goods'>
    <!-- :icon="item.icon"  -->
    <CardBg class="card-bg" :icon='TitleIcon' title='应急物资'  height="250px">
      <template #con>
        <!-- <noData style="margin-top:40px"/> -->
        <TableCon :is-show-index="true" height='150px' :table-header="tableHeader" marginbottom="2px"
        :table-data="tableData"></TableCon>
      </template>
      <!-- <template #con>
        <component  v-if='!intelHighway.leftExpandButtonIsExpand' :is="item.component"/>
      </template> -->
    </CardBg>
  </div>
</template>

<script lang='ts' setup>
// import TableCon from '@/views/intelHighway/Components/TableCon/index.vue'
import TableCon from './TableCon.vue'

import noData from '@/views/intelHighway/Components/NoData/index.vue'
import CardBg from '@/views/intelHighway/Components/CardBg/index.vue'
import TitleIcon from '@/assets/images/intelHighway/leftComPanel/emergencyGoods/titleIcon.png'
import { ref,getCurrentInstance,onMounted } from 'vue'
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();
import { ElMessage } from 'element-plus';
const tableHeader = ref([
  {
    label: '序号',
    width:'50px',
    prop: 'CustomSerialNumberField'
  },
  {
    label: '物资名称',
    prop: 'name'
  },
  {
    label: '库存数量',
    prop: 'selectSum',
  },
  {
    label: '计量单位',
    prop: 'unit',
  },
  {
    label: '归属基地',
    prop: 'stationName',
  }
])
const tableData = ref([
  // {
  //   name:"反光桶",
  //   selectSum:'99',
  //   unit:'个',
  //   stationName:"主岗管理中心"
  // },
  // {
  //   name:"反光衣",
  //   selectSum:'99',
  //   unit:'个',
  //   stationName:"主岗管理中心"
  // },{
  //   name:"反光桶",
  //   selectSum:'99',
  //   unit:'个',
  //   stationName:"主岗管理中心"
  // },{
  //   name:"反光桶",
  //   selectSum:'99',
  //   unit:'个',
  //   stationName:"主岗管理中心"
  // },
  // {
  //   name:"反光桶",
  //   selectSum:'99',
  //   unit:'个',
  //   stationName:"主岗管理中心"
  // },
  // {
  //   name:"反光衣",
  //   selectSum:'99',
  //   unit:'个',
  //   stationName:"主岗管理中心"
  // },{
  //   name:"反光桶",
  //   selectSum:'99',
  //   unit:'个',
  //   stationName:"主岗管理中心"
  // },{
  //   name:"反光桶",
  //   selectSum:'99',
  //   unit:'个',
  //   stationName:"主岗管理中心"
  // }
])
onMounted(() => {
  getList()
})
const getList = async () => {
  const api = await proxy.$api();
  const res = await api.api.opWarehousingMaterialsRest.list.request({
    params:{projectId: app.projectId},
  });
  if (res && res.success) {
    tableData.value=res.result.list||[]
  } else {
    ElMessage.error(res?.message || '获取数据失败');
  }
}
</script>

<style lang="scss" scoped>
.emergency-goods{

}
</style>