<template>
  <div class="app-container">
    <div class="disfr jsb ac titleBox">
      <span class="fz22 color26">机电综合管控</span>
      <el-radio-group v-model="type" @change="changeType">
        <el-radio-button
          v-for="item in typeList"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        />
      </el-radio-group>
    </div>
    <div class="disfr jsb ac">
      <div class="dropdown-group">
        <el-menu
          :ellipsis="secondListMenu.length>5?true:false"
          class="el-menu-popper-demo"
          mode="horizontal"
          :popper-offset="16"
          @select="handleSelect"
          style="width: 60%;"
          :default-active="activeIndex"
        >
          <template v-for="(item, index) in secondListMenu" :key="index">
            <el-sub-menu
              v-if="item.children && item.children.length > 0"
              :index="String(index)"
              :class="{
                'has-children': item.children && item.children.length > 0
              }"
            >
              <template #title> <div class="menuNameClass"> <el-tooltip
        class="box-item"
        style="position: relative;"
        effect="dark"
        :content="item.name "
        placement="top-start"
      >{{ item.name }}</el-tooltip><span class="flagFirlstNum flagClass" v-if="item.countAlert">{{item.countAlert>99?'99+':item.countAlert}}</span></div></template>
              <template v-for="child in item.children" :key="child.id">
                <el-sub-menu
                  v-if="child.children && child.children.length > 0"
                  :index="`${index}-${child.id}`"
                  :popper-offset="20"
                  :class="{
                    'has-children': child.children && child.children.length > 0
                  }"
                >
                  <template #title>{{ child.name }}</template>
                  <el-menu-item
                    v-for="subChild in child.children"
                    :key="subChild.id"
                    :index="`${index}-${child.id}-${subChild.id}`"
                  >
                    {{ subChild.name }}
                  </el-menu-item>
                </el-sub-menu>
                <el-menu-item v-else :index="`${index}-${child.id}`">
                  {{ child.name }} <span class="flagChildNum flagClass" v-if="item.countAlert">{{child.countAlert>99?'99+':child.countAlert}}</span>
                </el-menu-item>
              </template>
            </el-sub-menu>
            <el-menu-item v-else :index="String(index)">
              <div style="position: relative;">
              <div class="menuNameClass"> <el-tooltip
        class="box-item"
        effect="dark"
        :content="item.name "
        placement="top-start"
      >{{ item.name }} </el-tooltip></div> <span class="flagNum flagClass" v-if="item.countAlert">{{item.countAlert>99?'99+':item.countAlert}}</span>
      </div>
            </el-menu-item>
          </template>
        </el-menu>
      </div>
      <div class="disfr ac">
         <!-- <el-button @click="channelBtn('presuppositionalStructure')">预设结构图</el-button> -->
<!--        <el-button-->
<!--          type="primary"-->
<!--          style="margin-left: 5px"-->
<!--          @click="channelBtn('presuppositionalStructure')"-->
<!--          >预设结构图</el-button-->
<!--        >-->
        <el-button
          type="primary"
          :style="realTimeAlert.PoliceCount
    ? { 'margin-left': '5px', 'height': '35px', 'margin-top': '-26px', 'width': '100px' }
    : { 'margin-left': '5px', 'height': '35px', 'margin-top': '-26px' }"
          @click="channelBtn('police')"
          >实时报警 <span class="realTimeFLag flagClass" v-if="realTimeAlert.PoliceCount">{{realTimeAlert.PoliceCount>99?'99+':realTimeAlert.PoliceCount}}</span> </el-button
        >
        <el-button
          type="primary"
          :style="realTimeAlert.EventCount
    ? { 'margin-left': '5px', 'height': '35px', 'margin-top': '-26px', 'width': '100px' }
    : { 'margin-left': '5px', 'height': '35px', 'margin-top': '-26px' }"
          @click="channelBtn('event')"
          >实时事件 <span class="realTimeFLag flagClass" v-if="realTimeAlert.EventCount">{{realTimeAlert.EventCount>99?'99+':realTimeAlert.EventCount}}</span> </el-button
        >
        <el-button
          type="primary"
          style="margin-left: 5px; height: 35px; margin-top: -26px"
          @click="channelBtn('control')"
          >批量控制</el-button
        >
        <el-button
          type="primary"
          style="margin-left: 5px; height: 35px; margin-top: -26px"
          @click="channelBtn('reset')"
          >待复位</el-button
        >
        <el-button
          type="primary"
          style="margin-left: 5px; height: 35px; margin-top: -26px"
          @click="channelBtn('record')"
          >控制记录</el-button
        >
        <div style="height: 30px;width:2px;margin:-26px 2px 0 7px;background:#3763ea"></div>
        <!-- <el-button
          type="primary"
          style="margin-left: 5px; height: 35px; margin-top: -26px"
          @click="channelBtn('controlStrategy')"
          >管控策略</el-button
        > -->
        <el-button
          type="primary"
          style="margin-left: 5px; height: 35px; margin-top: -26px"
          @click="channelBtn('inspection')"
          >智能巡检</el-button
        >
      </div>
      <!-- <el-radio-group v-model="menu">
        <el-radio-button
          v-for="item in menuList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
         <div class="flag">{{item.label}}
          <div class="numFlag" v-if="['1','3'].includes(item.value)">{{item.value}}</div>
        </div>
      </el-radio-button>
      </el-radio-group> -->
    </div>
    <div class="presetStructure">
      <MyCard title="" class="mgt20">
        <div class="menuTitle disfr ac">
          {{ typeName }}<span v-if="showMenuName">>{{ showMenuName }}</span>
          <span v-if="structuralDiagram"> > {{ structuralDiagram }}</span>
        </div>
        <div class="conmainBox">
          <div class="changeBtn">
            <div class="leftChangeBtn" @click="changeEvent(1)">
              <el-icon color="#fff"><DArrowLeft /></el-icon>
            </div>
          </div>
          <div class="framBox">
            <!-- 这里是要切换的内容{{showStructuralSrc}}  -->
            <iframe
              ref="iframeRef"
              v-if="showStructuralSrc"
              :src="showStructuralSrc"
              :key="showStructuralSrc"
              width="100%"
              height="100%"
              frameborder="0"
            ></iframe>
            <div
              v-if="!showStructuralSrc"
              style="
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
              "
            >
              <img src="../../../../assets/6498.png" alt="" srcset="" />
            </div>
          </div>
          <div class="changeBtn absoluteRight">
            <div class="leftChangeBtn" @click="changeEvent(2)">
              <el-icon color="#fff"><DArrowRight /></el-icon>
            </div>
          </div>
        </div>
      </MyCard>
    </div>
   <!-- <div class="contentBox mt20 disfr jsb ac">
     <div style="width: 49%">
       <MyCard title="" class="mgt20">
         <div class="menuTitle">
           <div class="topClass">实时报警</div>
           <div>
             <div class="mt10">
               <el-radio-group v-model="alarm">
                 <el-radio-button
                   v-for="item in alarmList"
                   :key="item.value"
                   :label="item.label"
                   :value="item.value"
                 >
                   <div class="flag">
                     {{ item.label }}
                     <div
                       class="numFlag"
                       v-if="['1', '3'].includes(item.value)"
                     >
                       {{ item.value }}
                     </div>
                   </div>
                 </el-radio-button>
               </el-radio-group>
             </div>
             <div class="mt10">
               <table-list
                 :columns="columns"
                 :data="rankingList"
                 :loading="false"
                 :tooltip-effect="'light'"
                 stripe
               />
               <Pagination
                 :total="total"
                 :limit="queryParams.pageSize"
                 :page="queryParams.currPage"
                 :pageSizes="pageSizes"
                 @pagination="currentChange"
               ></Pagination>
             </div>
           </div>
         </div>
       </MyCard>
     </div>
     <div style="width: 49%">
       <MyCard title="" class="mgt20">
         <div class="menuTitle">
           <div class="topClass">实时事件</div>
           <table-list
             :columns="columns"
             :data="rankingList"
             :loading="false"
             :tooltip-effect="'light'"
             stripe
           />
         </div>
         <Pagination
           :total="total"
           :limit="queryParams.pageSize"
           :page="queryParams.currPage"
           :pageSizes="pageSizes"
           @pagination="currentChange"
         ></Pagination>
       </MyCard>
     </div>
   </div> -->
    <PoliceDialog
      :dialogVisible="PoliceVisible"
      :selectMenuInfo='selectSecondMenu'
      :presetStructuralDiagramStructureIdList='presetStructuralDiagramStructureIdList'
      @update:dialogVisible="(data) => updateRecord(data, 'police')"
    />
    <EventDialog
      :dialogVisible="EventVisible"
      :presetStructuralDiagramStructureIdList='presetStructuralDiagramStructureIdList'
      @update:dialogVisible="(data) => updateRecord(data, 'event')"
    />
    <ControlDialog
      :dialogVisible="ControlVisible"
      :selectMenuInfo='selectSecondMenu'
      @update:dialogVisible="(data) => updateRecord(data, 'control')"
    />
    <ResetDialog
      :dialogVisible="ResetVisible"
      :selectMenuInfo='selectSecondMenu'
      :presetStructuralDiagramStructureIdList='presetStructuralDiagramStructureIdList'
      @update:dialogVisible="(data) => updateRecord(data, 'rest')"
    />
    <RecordDialog
      :dialogVisible="RecordVisible"
      :selectMenuInfo='selectSecondMenu'
      :presetStructuralDiagramStructureIdList='presetStructuralDiagramStructureIdList'
     @update:dialogVisible="(data) => updateRecord(data, 'record')"
    />
    <PresuppositionalStructureDialog
      :dialogVisible="PresuppositionalStructureVisible"
      :deviceId="deviceId"
      @closeDialog="presuppositionalCloseDialog"
      @handleCameraClick="handleCameraClick"
      @recordBtnMaintenance="recordBtnMaintenance"
    />
    <!--  图像视频  -->
    <ImageVideo
      v-if="imageVideoVisible"
      :info="imageVideoInfo"
      :isShowImage="false"
      :isShowPictureRecording="false"
      @close-dialog="imageVideoVisible = false"
    ></ImageVideo>
    <!-- 维修记录详情 -->
    <div class="diseaseClass">
      <el-dialog
        width="650"
        v-model="diseaseDetailDialogVisible"
        :show-header='false'
        :show-close='false'
        class="custom-dialog"
      >
        <WorkOrderDiseaseDetail
          v-if="diseaseDetailDialogVisible"
          :dialogVisible="diseaseDetailDialogVisible"
          :dialogInfo="diseaseDetailWorkOrder"
          name='详情'
          @closeDialog='diseaseDetailDialogVisible=false'>
        </WorkOrderDiseaseDetail>
      </el-dialog>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, getCurrentInstance, ref, toRefs, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import ImageVideo from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/ImageVideo.vue'; // 图像视频
import {
  FilePageResult,
  FormConfig,
  FormRef,
  modelMoveForm,
  paginationObject,
  Privilege,
  Project,
  ProjectItem,
  ProjectPageResult
} from '@/types';
import useStore from '@/store';
import { api } from '@/api/api';
import { async } from 'fast-glob';
import ControlDialog from './components/control.vue';
import ResetDialog from './components/reset.vue';
import RecordDialog from './components/record.vue';
import PoliceDialog from './components/police.vue';
import EventDialog from './components/event.vue';
import PresuppositionalStructureDialog from './PresuppositionalStructureDialog.vue';
import WorkOrderDiseaseDetail from '@/views/project/visualizedOperationScreen/businessModules/operationOrder/diseaseDetail.vue';
import { transformTozTreeFormat } from '@/utils';
import { url } from 'inspector';
import {useRouter} from 'vue-router'
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const router = useRouter();
const menuNewList = ref([]);
const secondListMenu = ref([]);
const allList = ref([]);
const typeList = ref([
  // { label: '隧道', value: '1' },
  // { label: '桥梁', value: '2' },
  // { label: '边坡', value: '3' },
  // { label: '变电站', value: '4' },
  // { label: '泵房', value: '5' },
  // { label: '排水系统', value: '6' },
  // { label: '紧急电话及广播', value: '7' }
]);
const menuList = ref([
  // {
  //   label: '飞安隧道',
  //   value: '1',
  //   children: [
  //     { label: '通风控制系统', value: '11',src: [{name:'K103+800-K104+463段',link:'https://tech.suitbim.com/suitV-view/#/chart/preview/70'},{name:'K104+200-K107+525段',link:'https://tech.suitbim.com/suitV-view/#/chart/preview/68'}]},
  //     { label: '电力系统', value: '12',src: []},
  //   ],
  // },
  // {
  //   label: '一级菜单名称2',
  //   value: '2',
  //   children: [
  //     { label: '二级菜单3', value: '21',src: [{name:'360浏览器',link:'https://browser.360.cn/'},{name:'预设结构图名称2',link:'https://tech.suitbim.com/suitV-view/#/chart/preview/68'}]},
  //     { label: '二级菜单4', value: '22',src: [{name:'预设结构图名称2',link:'https://tech.suitbim.com/suitV-view/#/chart/preview/68/'},{name:'360搜索',link:'https://www.so.com/'}]},
  //     { label: '二级菜单5', value: '23',src: [{name:'360浏览器',link:'https://browser.360.cn/'},{name:'360搜索',link:'https://www.so.com/'}]},
  //   ],
  // },
  //  {
  //   label: '一级菜单名称3',
  //   value: '3',
  //   children: [
  //     { label: '二级菜单6', value: '31',src: [{name:'预设结构图名称1',link:'https://tech.suitbim.com/suitV-view/#/chart/preview/70'},{name:'预设结构图名称2',link:'https://tech.suitbim.com/suitV-view/#/chart/preview/68'}]},
  //     { label: '二级菜单7', value: '32',src: [{name:'360浏览器',link:'https://browser.360.cn/'},{name:'预设结构图名称2',link:'https://tech.suitbim.com/suitV-view/#/chart/preview/68'}]},
  //     { label: '二级菜单8', value: '33',src: [{name:'预设结构图名称1',link:'https://tech.suitbim.com/suitV-view/#/chart/preview/70'},{name:'360搜索',link:'https://www.so.com/'}]},
  //     { label: '二级菜单9', value: '34',src:  [{name:'360浏览器',link:'https://browser.360.cn/'},{name:'预设结构图名称2',link:'https://www.so.com/'}]},
  //   ],
  // },
]);
const showMenuName = ref(''); //当前显示的菜单名称
const typeName = ref(''); //当前显示的一级菜单名称
const structuralDiagram = ref(''); //当前显示的结构图名称
const showMenuIndex = ref(0); //当前轮播的下标
const showMenuArray = ref([{ name: '', link: '' }]); //轮播的数组
const selectSecondMenu = ref({}); //当前选中的最内层的菜单
const presetStructuralDiagramStructureIdList= ref({}); //当前选择预设结构
const realTimeAlert=ref({PoliceCount:0,EventCount:0})
let showStructuralSrc = ref(''); //当前预设结构图名称//https://baidu.com
const changeMenu = (secoendMenu: object, firstMenu: object, index: number) => {
  menu.value = firstMenu.value;
  // showMenuName.value = firstMenu.label + '>' + secoendMenu.label;
  showMenuIndex.value = 0;
  showMenuArray.value = secoendMenu.src || [];
  showStructuralSrc.value =
    secoendMenu.src.length > 0 ? secoendMenu.src[0].link : '';
  structuralDiagram.value =
    secoendMenu.src.length > 0 ? secoendMenu.src[0].name : '';
};
const changefirstMenu = (firstMenu: object) => {
  menu.value = firstMenu.value;
  // showMenuName.value = firstMenu.label;
  showMenuIndex.value = 0;
  showMenuArray.value =
    firstMenu.children.length > 0 ? firstMenu.children[0].src : [];
  showStructuralSrc.value =
    firstMenu.children.length > 0
      ? firstMenu.children[0].src.length > 0
        ? firstMenu.children[0].src[0].link
        : ''
      : '';
  structuralDiagram.value =
    firstMenu.children.length > 0
      ? firstMenu.children[0].src.length > 0
        ? firstMenu.children[0].src[0].name
        : ''
      : '';
};
const alarmList = ref([
  { label: '视频报警', value: '1' },
  { label: '重点车辆', value: '2' },
  { label: '交通态势', value: '3' },
  { label: '设备故障', value: '4' },
  { label: '气象环境', value: '5' },
  { label: '边坡安全', value: '6' },
  { label: '电力系统', value: '7' }
]);
const PoliceVisible = ref(false);//实时报警弹框
const EventVisible = ref(false);//实时事件弹框
const PresuppositionalStructureVisible = ref(false);
const state = reactive({
  type: '',
  menu: '1',
  alarm: '1',
  columns: [
    {
      label: '',
      render(scope: any) {
        // return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '类型',
      prop: 'indexName'
    },
    {
      label: '名称',
      prop: 'name'
    },
    {
      label: '位置',
      prop: 'deviceName'
    },
    {
      label: '现场情况',
      prop: 'deviceTypeId'
    },
    {
      label: '报警时间',
      prop: 'startDate',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '报警处置状态',
      prop: 'dealStatus',
      render(scope) {
        return app.dictMap['processing_state'].find(item => {
          return item.code == scope.row.dealStatus;
        })?.name;
      }
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      width: 120,
      list: [
        {
          class: 'icon-a-lianhe135',
          label: '详情',
          click(scope: any) {
            lookBtn(scope);
          }
        }
      ]
    }
  ],
  rankingList: [{}],
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      orgId: ''
    }
  },
  deviceId: 15082
});
const {
  type,
  menu,
  columns,
  rankingList,
  total,
  pageSizes,
  queryParams,
  alarm,
  deviceId
} = toRefs(state);
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  fetchData();
}
onMounted(async () => {
  await getSubTree();
  // fetchData();
  window.addEventListener('message', event => {
    if (event.origin !== 'https://tech.suitbim.com') return;
    if(!event.data) {
      ElMessage.warning('未绑定设备'); return
    }
    deviceId.value = event.data;
    PresuppositionalStructureVisible.value = true;
  });
});
interface PresetStructure {
  name: string;
  id: number | string;
  link: string;
}
const presetStructure = ref<PresetStructure[]>([]); //预设结构图
const presetStructureIndex = ref(0); //预设结构图下标
const activeRadio = ref(0); // 当前选中的radio
const selectedValues = ref<(string | number)[]>([]); // 为每个选择器创建独立的选中值
// 定义数据结构
const defaultProps = {
  label: 'name', // 显示的标签
  value: 'id', // 选中后的值
  children: 'children' // 子节点
};
const handleValueChange = (value: string | number, index: number) => {
  // if (value && index === activeRadio.value) {
  //   // console.log('选中值发生变化111:', {
  //   //   value,
  //   //   index,
  //   //   activeRadio: activeRadio.value,
  //   //   item: secondListMenu.value[index]
  //   // });
  getPresetStructure(value);
  // }
  typeName.value = typeList.value.find(item => item.id == type.value)?.name;
};
// 获取节点的第一个可选值
const getFirstSelectableValue = (node: any): string | number | null => {
  // 如果当前节点是叶子节点，返回其 id
  if (node.leaf) {
    return node.id;
  }

  // 如果有子节点，递归查找第一个叶子节点
  if (node.children && node.children.length > 0) {
    for (const child of node.children) {
      const value = getFirstSelectableValue(child);
      if (value !== null) {
        return value;
      }
    }
  }

  return null;
};
// 处理 radio 变化
const handleRadioChange = (index: number) => {
  const currentItem = secondListMenu.value[index];
  if (currentItem) {
    // 如果当前选项还没有选择值，自动选择第一个可选值
    if (!selectedValues.value[index]) {
      const firstValue = getFirstSelectableValue(currentItem);
      if (firstValue !== null) {
        selectedValues.value[index] = firstValue;
        handleValueChange(firstValue, index); // radio 改变导致的值变化，也需要触发 handleValueChange
      }
    } else {
      handleValueChange(selectedValues.value[index], index); // 如果已有选中值，也需要触发 handleValueChange
    }
  }
};
// 在数据加载完成后初始化 selectedValues 数组
watch(
  () => secondListMenu.value,
  newVal => {
    if (newVal) {
      selectedValues.value = new Array(newVal.length).fill(null);
      // 初始化时为当前激活的选项设置默认值
      handleRadioChange(activeRadio.value);
    }
  },
  { immediate: true }
);
const getDropdownOptions = (item: any) => {
  const getLeafNodes = (node: any): any[] => {
    if (!node.children || node.children.length === 0) {
      return [{ id: node.id, name: node.name }];
    }
    return node.children.flatMap(child => getLeafNodes(child));
  };

  return getLeafNodes(item);
};
// 处理下拉菜单项点击
const handleDropdownCommand = (
  command: string | number,
  index: number,
  item: any
) => {
  // activeRadio.value = index;
  selectedValues.value[index] = command;
  showMenuName.value = item.name;
  handleValueChange(command, index);
  // console.log('选中的值:', {
  //   command,
  //   index,
  //   item,
  //   activeRadio: activeRadio.value
  // });
};
const activeIndex = ref('0');
// 处理菜单选择
const handleSelect = (index: string) => {
  const indexParts = index.split('-');
  const menuIndex = Number(indexParts[0]);
  const commandId = indexParts[indexParts.length - 1]; // 获取最后一个ID
  const item = secondListMenu.value[menuIndex];
  let id;
  if (item.children) {
    id = commandId;
  } else {
    id = item.id;
    showMenuName.value = item.name;
  }
  handleDropdownCommand(id, menuIndex, item);
  activeIndex.value = indexParts[0]; // 只取一级菜单的index作为高亮标识
  if(selectedValues.value.length>0){//切换二级菜单 处理角标显示
    let obj=countAlertByPresetList.value.find(item=>item.sysCategoryId==id)||{PoliceCount:0,EventCount:0}
    realTimeAlert.value={PoliceCount:obj.alertCount,EventCount:obj.emergencyCount}
  }
};
const getSubTree = async () => {
  // await getCountAlertByPreset(438)
  let pageCategoryId = app.rootSysCategoryMap.get('page_category')?.id;
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.subTree.request({
    id: pageCategoryId
  });
  if (res && res.success) {
    allList.value = res.result;
    // let treeData = transformTozTreeFormat(res.result);
    // 添加报警数量字段start
    let showDataList=transformTozTreeFormat(res.result);
    let treeData = updateCountAlert(showDataList,countAlertByPresetList.value)
    // 添加报警数量字段end
    typeList.value = treeData;
    // console.log(treeData,11111111,res.result,countAlertByPresetList.value);
    state.type = typeList.value[0].id;
    secondListMenu.value = treeData[0].children;
    selectSecondMenu.value = secondListMenu.value.length > 0 ? (secondListMenu.value[0].children?secondListMenu.value[0].children[0]:secondListMenu.value[0]):[]
  } else {
    ElMessage.error(res.message);
  }
  if(secondListMenu.value.length>0){//初始化 处理角标显示
    let obj=countAlertByPresetList.value.find(item=>item.sysCategoryId==secondListMenu.value[0].id)||{PoliceCount:0,EventCount:0}
    realTimeAlert.value={PoliceCount:obj.alertCount,EventCount:obj.emergencyCount}
  }
};
const getPresetStructure = async (id: string | number) => {
  let obj = { type: 'sys_category', id: id };
  const api = await proxy.$api();
  const res = await api.api.presetStructureRest.getListByCategoryId.request(
    obj
  );
  if (res && res.success) {
    showMenuName.value =
      res.result[0].treeLevel == 4
        ? allList.value.find(item => item.id == res.result[0].parentId).name +
          '>' +
          res.result[0].name
        : res.result[0].name;
    let arr: PresetStructure[] = [];
    let url = import.meta.env.VITE_APP_NGINX + '/suitV-view/#/chart/preview/';
    if (res.result.length > 0 && res.result[0].presetStructureList.length > 0) {
      for (let i = 0; i < res.result[0].presetStructureList.length; i++) {
        arr.push({
          name: res.result[0].presetStructureList[i].name,
          id: res.result[0].presetStructureList[i].id,
          link: url + res.result[0].presetStructureList[i].id
        });
      }
      showStructuralSrc.value = arr[0].link;
      presetStructure.value = arr;
      presetStructureIndex.value = 0;
      structuralDiagram.value = arr[0].name;
    } else {
      presetStructure.value = [];
      showStructuralSrc.value = '';
      structuralDiagram.value = '';
    }
    selectSecondMenu.value=res.result[0]
  } else {
    ElMessage.error(res.message);
  }
};
const iframeRef = ref(null);
// 获取报警数量列表
const countAlertByPresetList = ref([])
const getCountAlertByPreset = async (id) => {
  const api = await proxy.$api();
  const res = await api.api.opControlRealTimeDevice.countAlertByPreset.request({
    projectId:app.projectId,
    // sysCategoryId:438
    sysCategoryId:id
  })
  if(res && res.success){
    countAlertByPresetList.value = res.result || []
  }else{
    ElMessage.error(res.message);
  }
  return res;
}
// 处理数据添加报警数量字段 arr为原数据  alertList报警数据列表
function updateCountAlert(arr, alertList) {
  if (!alertList || alertList.length === 0) return arr; // 数据为空时直接返回原数组
  // 预处理：将alertList转换为以sysCategoryId为键的对象，方便快速查询
  const alertMap = alertList.reduce((acc, item) => {
    acc[item.sysCategoryId] = item.alertCount+item.emergencyCount;
    return acc;
  }, {});
  // 递归处理每个节点
  function processNode(node) {
    // 初始化当前节点的countAlert为匹配值或0
    const directAlertCount = alertMap[node.id] || 0;
    // 处理子节点并计算子节点的总和
    let childrenSum = 0;
    if (node.children && node.children.length > 0) {
      node.children.forEach(child => {
        processNode(child);
        childrenSum += child.countAlert;
      });
    }
    // 当前节点的countAlert为直接匹配值加上子节点的和
    node.countAlert = directAlertCount + childrenSum;
  }
  // 遍历顶级节点并处理
  arr.forEach(node => processNode(node));
  return arr;
}
const fetchData = () => {
  state.rankingList = [
    {
      indexName: '隧道',
      name: '隧道1',
      deviceName: 'k100+100（上行）',
      deviceTypeId: '现场情况1',
      startDate: '2022-01-01 10:00:00',
      dealStatus: 'unprocessed'
    },
    {
      indexName: '隧道',
      name: '隧道2',
      deviceName: 'k100+100（上行）',
      deviceTypeId: '现场情况2',
      startDate: '2022-01-01 10:00:00',
      dealStatus: 'unprocessed'
    },
    {
      indexName: '隧道',
      name: '隧道3',
      deviceName: 'k100+100（上行）',
      deviceTypeId: '现场情况3',
      startDate: '2022-01-01 10:00:00',
      dealStatus: 'processed'
    }
  ];
};
// 详情按钮
const lookBtn = (scope: any) => {
  console.log(sopce);
};
// 切换类型
const changeType = async (val: string) => {
  // await getCountAlertByPreset(val)
  secondListMenu.value = typeList.value.find(item => item.id == val)
    ?.children || [{ children: [] }];
  // activeRadio.value = 0; // 重置 activeRadio 为第一个选项
  selectedValues.value = new Array(secondListMenu.value.length).fill(null); // 重置 selectedValues
  handleRadioChange(0); // 为第一个选项设置默认值
  activeIndex.value='0'
  if(selectedValues.value.length>0){//一级切换  处理角标显示
    let obj=countAlertByPresetList.value.find(item=>item.sysCategoryId==selectedValues.value[0])||{PoliceCount:0,EventCount:0}
    realTimeAlert.value={PoliceCount:obj.alertCount,EventCount:obj.emergencyCount}
  }
};
// // 控制按钮
let ControlVisible = ref(false);
// const updateControl = (value: boolean) => {
//   ControlVisible.value = value;
// };
// 记录按钮
let RecordVisible = ref(false);
const updateRecord = (value: boolean,type:string) => {
 if(type=='police'){
  PoliceVisible.value = value;
 }else if(type=='event'){
  EventVisible.value = value;
 }else if(type=='rest'){
  ResetVisible.value = value;
 }else if(type=='control'){
  ControlVisible.value = value;
 }else{
  RecordVisible.value = value;
 }
};
// 复位按钮
let ResetVisible = ref(false);
// const updateReset = (value: boolean) => {
//   ResetVisible.value = value;
// };
const channelBtn = (type: string) => {
  if(type=='inspection'){//跳转到智能巡检页面
    router.push({
      path: '/electromechanicalEquipment/intelligentInspection'
    });
  }else if(type=='controlStrategy'){//跳转到管控策略页面
    router.push({
      path: '/projectManage/intelligenceBoardPlan'
    });
  }
  if(!selectSecondMenu.value.id){
    ElMessage.warning('请选择菜单')
    return
  }
  const hasValidList = selectSecondMenu.value?.presetStructureList && selectSecondMenu.value.presetStructureList.length > 0;
  // presetStructuralDiagramStructureIdList.value = hasValidList? selectSecondMenu.value.presetStructureList[presetStructureIndex.value] ||{}:{};
  presetStructuralDiagramStructureIdList.value = hasValidList? processStructureList(selectSecondMenu.value.presetStructureList):{};
  if (type === 'control') {
    ControlVisible.value = true;
  } else if (type === 'reset') {
    ResetVisible.value = true;
  } else if (type === 'record') {
    RecordVisible.value = true;
  } else if (type === 'presuppositionalStructure') {
    PresuppositionalStructureVisible.value = true;
  }else if (type === 'police') {
    PoliceVisible.value = true;
  }else if (type === 'event') {
    EventVisible.value = true;
  }
};
interface PresetStructureItem {
  structureIdList: number[];
  id: number;
  [key: string]: any;
}
// 定义处理后结果的类型接口
interface ProcessedResult {
  structureIdList: number[];
  ids: number[];
}
const processStructureList=(presetStructureList: PresetStructureItem[]) => {
  const result: ProcessedResult = {
    structureIdList: [],
    ids: []
  };
  presetStructureList.forEach(item => {
    result.ids.push(item.id);
    if (item.structureIdList && item.structureIdList.length > 0) {
      result.structureIdList.push(...item.structureIdList);
    }
  });
  return result;
}
const changeEvent = (num: number) => {
  if (presetStructure.value.length <= 0) {
    ElMessage.warning('没有可切换的结构图');
    return;
  }
  if (num === 1) {
    if (presetStructureIndex.value == 0) {
      ElMessage.warning('已经是第一个结构图了');
      return;
    } else {
      presetStructureIndex.value = presetStructureIndex.value - 1;
      showStructuralSrc.value =
        presetStructure.value[presetStructureIndex.value].link || '';
      structuralDiagram.value =
        presetStructure.value[presetStructureIndex.value].name || '';
    }
  } else {
    if (presetStructureIndex.value == presetStructure.value.length - 1) {
      ElMessage.warning('已经是最后一个结构图了');
      return;
    } else {
      presetStructureIndex.value = presetStructureIndex.value + 1;
      showStructuralSrc.value =
        presetStructure.value[presetStructureIndex.value].link || '';
      structuralDiagram.value =
        presetStructure.value[presetStructureIndex.value].name || '';
    }
  }
};
const presuppositionalCloseDialog = () => {
  PresuppositionalStructureVisible.value = false;
};
const imageVideoVisible = ref(false);
const imageVideoInfo = ref<any>({});
const handleCameraClick = item => {
  console.log('handleCameraClick-----', item);
  //  imageVideoInfo.value = item;
  imageVideoVisible.value = true;
  console.log('执行了么', imageVideoVisible.value);
};
// 维修记录详情数据
const diseaseDetailDialogVisible = ref(false);
const diseaseDetailWorkOrder = ref<any>({});
const recordBtnMaintenance = item => {
  // console.log('维修记录详情-----', item);
  diseaseDetailWorkOrder.value = item;
  diseaseDetailDialogVisible.value = true;
};
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
.app-container {
  position: relative;
  .titleBox {
    padding: 10px 0px;
    margin: 0 0 10px 0;
  }
  .presetStructure {
    height: calc(100% - 145px);
    :deep .el-card__body {
      padding: 0 !important;
    }
    :deep .mxCard {
       height: calc(88vh - 125px);
    }
    .menuTitle {
      background-color: #3e65de;
      padding-left: 10px;
      font-size: 12px;
      color: #fff;
      height: 40px;
    }
    .conmainBox {
      position: relative;
      height: calc(100% - 40px);
      //display: flex;
      //justify-content: space-between;
      padding: 0 10px 10px 10px;
      .changeBtn {
        position: absolute;
        top: calc(50% - 46px);
        display: flex;
        align-items: center;
        justify-content: center;
        .leftChangeBtn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 92px;
          background: #4f7aff;
          border-radius: 11px;
          cursor: pointer;
        }
      }
      .absoluteRight{
        right: 10px
      }

      .framBox {
        flex-grow: 1;
        height: 100%;
      }
    }
  }
  .contentBox {
    width: 100%;
    :deep .el-card {
      //height: 400px !important;
      width: 100%;
      overflow-y: auto;
    }
    .topClass {
      color: #262626;
      border-left: 4px solid #3e65de;
      padding-left: 5px;
      line-height: 17px;
    }
  }
}
.flag {
  position: relative;
  .numFlag {
    position: absolute;
    top: -9px;
    right: -16px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background-color: #f5222d;
    color: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 10px;
  }
}
.dropdown-group {
  margin-top: -26px;
  :deep .el-button {
    width: 180px !important;
    color: #fff !important;
    background-color: #1890ff !important;
    border-color: #999 !important;
    border-radius: 0px !important;
  }
}
:deep .el-menu--horizontal > .el-menu-item {
  background-color: #1890ff !important;
  color: #fff !important;
  border-radius: 0px !important;
  border-color: #fff !important;
  border: 0.1px solid #fff !important;
  height: 35px !important;
}
:deep .el-menu--horizontal > .el-sub-menu .el-sub-menu__title {
  background-color: #1890ff !important;
  color: #fff !important;
  border-radius: 0px !important;
  border-color: #fff !important;
  border: 0.1px solid #fff !important;
  height: 35px !important;
}
:deep .el-radio-button__inner {
  line-height: 20px !important;
  height: 35px !important;
}
:deep.el-menu--horizontal.el-menu {
  margin-top: 26px !important;
}
:deep .el-menu--horizontal.el-menu {
  border-bottom: none !important;
}
.menuNameClass{
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: 100px;
  margin-right: 5px;
}
:deep .el-sub-menu__title {
  padding: 0 0px 0 10px;
}

.el-menu-item{
  padding: 0 20px 0 10px;
}
.flagClass{
  display: inline-block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #f5222d;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 9px;
}
.flagNum{
  position: absolute;
  top: 5px;
  right: -20px;
}
.flagFirlstNum{
  position: absolute;
  top: 0px;
  right: 0px;
}
.realTimeFLag{
  margin: -12px -12px 0 0;
}
.flagChildNum{
  margin-left: 10px;
}
.diseaseClass{
:deep .el-dialog__body{
  max-height: 650px;
  padding: 0 !important;
}
:deep .el-dialog__header{
  padding: 0 !important;
  height: 0 !important;
}
// .custom-dialog .el-dialog__content {
//   padding: 0 !important; /* 完全移除默认内边距 */
// }
}
/* 未选中的菜单项样式 */
:deep .el-menu--horizontal > .el-menu-item,
:deep .el-menu--horizontal > .el-sub-menu .el-sub-menu__title {
  background-color: #fff !important; /* 未选中时的背景色 */
  color: #333 !important; /* 未选中时的文字色 */
  border: 0.1px solid #d9d9d9 !important;
  height: 35px !important;
}

/* 选中的菜单项样式（通过default-active匹配的项会有is-active类） */
:deep .el-menu--horizontal > .el-menu-item.is-active,
:deep .el-menu--horizontal > .el-sub-menu.is-active .el-sub-menu__title {
  background-color: #4f7aff !important; /* 选中时的高亮背景色（比未选中深） */
  color: #fff !important; /* 选中时的文字色（可加深或保持白色） */
  font-weight: bold; /* 选中时文字加粗（可选） */
  border-color: #4f7aff !important; /* 选中时边框色（可选） */
}

/* 鼠标悬停样式（可选，区分悬停和选中） */
:deep .el-menu--horizontal > .el-menu-item:hover:not(.is-active),
:deep .el-menu--horizontal > .el-sub-menu:hover:not(.is-active) .el-sub-menu__title {
  background-color: #40a9ff !important; /* 悬停但未选中时的背景色 */
}
</style>
