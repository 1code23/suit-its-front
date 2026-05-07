<template>
  <div>
    <div v-if="ctrlViewDialogVisible" class="ctrlViewDialog">
      <el-dialog
        title="设备在线控制预览"
        v-model="ctrlViewDialogVisible"
        class="el-dialog_two"
        @close="closeDialog"
      >
        <div class="link_Device">
          <!-- 设备列表【默认为空，搜索之后才显示设备】 -->
          <el-table
            :data="deviceList"
            stripe
            :loading="loading"
            max-height="400px"
          >
            <el-table-column label="序号" width="70">
              <template #default="scope">{{ scope.$index + 1 }}</template>
            </el-table-column>
            <el-table-column label="设备名称" prop="deviceName">
              <template #default="scope"
                ><span class="blue">{{ scope.row.deviceName }}</span></template
              >
            </el-table-column>
            <el-table-column label="设备编码" prop="deviceCode">
            </el-table-column>
            <el-table-column label="里程号" prop="mileage"> </el-table-column>
            <el-table-column label="当前工作状态">
              <!-- <template #default="scope"> {{ scope.row.channelData ? scope.row.channelData.name : '无数据' }}</template> -->
              <template #default="scope">
                {{
                  scope.row.channelData
                    ? channelControlName(scope.row.channelData)
                    : '---'
                }}</template
              >
            </el-table-column>
            <el-table-column label="目标工作状态" prop="controlName" />
            <el-table-column label="操作" width="150">
              <template #default="scope">
                <span
                  class="btn-delete"
                  style="margin-right: 10px"
                  v-if="scope.row.isPreview"
                  @click="previewBoard(scope.row)"
                  >预览</span
                >
                <span class="btn-delete" @click="handleDelete(scope.row)"
                  >移出</span
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
        <template #footer>
          <div class="dialog-footer dialog-footer_center">
            <el-button @click="closeDialog">取 消</el-button>
            <el-button type="primary" @click="issuingOrders"
              >下发控制指令</el-button
            >
          </div>
        </template>
      </el-dialog>
    </div>
    <el-dialog v-model="boardVisible" title="情报板命令预览" @close="closeBoardDialog" width="1100px" style="height: 240px">
      <effectDisplay
        v-if="boardList.length>0"
        :effect-show="effectShow"
        :board-list="boardList"
        :board-form="boardForm">
      </effectDisplay>
      <div v-else>
        暂无数据
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'ctrlViewDialog'
};
</script>
<script setup lang="ts">
import { getCurrentInstance, h, onMounted, ref, inject } from 'vue';
import {
  paginationObject,
  ProjectDeviceQueryParam,
  ProjectItem
} from '@/types';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import useStore from '@/store';
import { ElMessage, ElMessageBox } from 'element-plus';
import { api } from '@/api/api';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
// 情报板设备类型
const boardEquipmentTypeCodes = app.dictMap['board_control_equipment_type'].map((i: any) => i.code);
const boardVisible = ref<boolean>(false);
const boardList = ref([])
const boardForm = ref({
  showtype: '1',//显示方式 字典 display_mode
  showtime: 10,//显示时间默认10s
})
const effectShow = ref(true)

const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  itemInfos: {
    type: Array,
    required: true,
    default: null
  }
});
onMounted(() => {
  // getDeviceList();
});

const total = ref<number>(0);
const queryParams = ref<ProjectDeviceQueryParam>({
  currPage: 1,
  pageSize: 10,
  params: {
    projectId: undefined,
    structureId: undefined,
    deviceTypeId: undefined,
    deviceParentTypeId: undefined,
    name: ''
  }
});
let loading = ref<boolean>(false);
let deviceList = ref([]);
// 获取设备列表
async function getDeviceList() {
  console.log(props);
  let obj = {
    projectId: app.projectId,
    sourceType: 'op_strategy_control',
    businessIdList: props.itemInfos ? props.itemInfos.map((item:any) => item.id): null // 策略opStrategyBody.id
  };
  const api = await proxy.$api();
  const res = await api.api.opControlQueueRest.listAll.request(obj);
  if (res && res.success) {
    // 判读是否是情报板设备
    deviceList.value = res.result.map((item: any) => {
      let isPreview = false;
      if (boardEquipmentTypeCodes.includes(item.deviceTypeCode)) {
        isPreview = true;
      }
      item = { ...item, isPreview };
      return item;
    });
  } else {
    ElMessage.error(res.message);
  }
}

// 情报板设备预览逻辑
function previewBoard(item) {
  boardVisible.value = true;
  getDetailApi(item.ctrlcmdTemplatePublishId)
}

const getDetailApi = async(controlValue)=>{
  boardList.value = []
  if(controlValue) {
    const params = {
      params:{
        parentId:controlValue
      }
    }
    const api = await proxy.$api()
    const res = await api.api.opCtrlcmdTemplatePublishRest.list.request(params)
    if(res.success){
      await setObj(res.result.list)
    }
  }
}

async function setObj(list:any){
  for(let i=0;i<list.length;i++){
    const item = list[i]
    if(item?.content){
      const paramsValue =JSON.parse(item.paramsValue)
      const list = paramsValue.slice(0,-2)
      const afterList = paramsValue.slice(-2)//最后两个参数是显示方式和显示时间
      boardForm.value.showtype = afterList[0]
      boardForm.value.showtime = afterList[1]

      const content = JSON.parse(item.content)
      const listContent = content.materialTxt.split('\\')
      const fsStrings = listContent.filter(item => typeof item === 'string' && item.startsWith('F'))
      const TColor = listContent.filter(item => typeof item === 'string' && item.startsWith('T'))
      const obj:any = {
        id:item.id,
        code:item.code*1,//命令内容
        commandType:item.businessType,//命令类型
        // content:JSON.parse(item.content),
        // content:item.content,
        content:item,
        textObj:{
          textSize:fsStrings[0].slice(2,fsStrings[0].length),
          textFont:setFontSize(fsStrings[0][1]),
          textColor:strToRgba(TColor[0].slice(1))
        }
      }
      await getParamsList(obj,obj.code)
      await setImg(list,obj)
      boardList.value.push(obj)
      console.log(boardList.value,'boardList.value')
    }
  }
}

//获取参数列表 传命令内容id
async function getParamsList(obj:any,code:any){
  const params = {
    params:{
      controlCommandTemplateId:code,
    }
  }
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplateParamRest.list.request(params)
  if(res.success){
    const list = res.result.list.slice(0,-2)//除去最后两个参数 显示方式 显示时间的参数
    obj.parameterScopeList = list
  }
}

// 文字字体
function setFontSize (value:any){
  switch(value){
    case 'h'://黑体
      return '黑体'
    case 'k'://楷体
      return '楷体'
    case 'f'://仿宋
      return '仿宋'
    case 's'://宋体
      return '宋体'
    default:
      return
  }
}

// 文字颜色
function strToRgba(str:string) {
  if (str.length !== 12) return
  // if (str.length !== 12) throw new Error('字符串长度应为12');
  const r = parseInt(str.slice(0, 3), 10);
  const g = parseInt(str.slice(3, 6), 10);
  const b = parseInt(str.slice(6, 9), 10);
  // const a = parseInt(str.slice(9, 12), 10) / 255;
  // , ${a}
  return `rgba(${r}, ${g}, ${b})`;
}
async function setImg(list:any[],obj:any){
  for(let i=0;i<list.length;i++){
    const item = list[i]
    const index = i
    obj[`parameter${index}`] = item
    await getOneParamsApiece([item],index,obj)
  }
}

// 获取单个参数下拉 获取图片
async function getOneParamsApiece(list:any[],index:number,obj:any){
  if(!list.length) return
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplatePicRest.getPics.request(list)
  if(res&&res.success){
    obj['fileName'+index] = `${app.fileUrl}img/${res.result[0]?.name}`
  }
}

function closeBoardDialog(){
  boardVisible.value = false;
}

// 获取当前表格中选中的数据
let currSelection = ref<any>([]);
function getLinkList() {
  return currSelection.value;
}

const ctrlViewDialogVisible = ref(false);
watch(props, (value: any) => {
  ctrlViewDialogVisible.value = value.dialogVisible;
  if (value.dialogVisible) {
    getDeviceList();
  }
});
const emit = defineEmits<{
  (e: 'update:ctrlAllViewDialogVisible', value: object): void;
  (e: 'detailDialogCallback', value: string): void;
}>();
const channelControlName = (channelData: any) => {
  if (channelData && channelData.data && channelData.configList) {
    const foundItem = channelData.configList.find(
      item => item.value == channelData.data.value
    );
    if (foundItem) {
      return foundItem.name;
    } else {
      return '---'; // 或者可以返回一个默认值，如 '未找到'
    }
  } else {
    return '---';
  }
};

//移除项目
const handleDelete = async scope => {
  console.log(scope.id);
  const api = await proxy.$api();
  const res = await api.api.opControlQueueRest.remove.request([scope.id]);
  if (res && res.success) {
    deviceList.value.splice(scope.$index, 1);
  } else {
    if (res) ElMessage.error(res.message);
  }
};
const removeSubmit = async (id: Array<number>) => {
  if (id.length == 0) {
    emit('update:ctrlAllViewDialogVisible', {
      ctrlViewDialogVisible: false,
      type: 'update'
    });
    return;
  }
  const api = await proxy.$api();
  const res = await api.api.opControlQueueRest.remove.request(id);
  if (res && res.success) {
    emit('update:ctrlAllViewDialogVisible', {
      ctrlViewDialogVisible: false,
      type: 'update'
    });
  } else {
    if (res) ElMessage.error(res.message);
  }
};
//预览图片
const previewPictures = scope => {};
//关闭弹窗
const closeDialog = () => {
  let id = deviceList.value.map(item => item['id']);
  // emit('update:ctrlViewDialogVisible', {ctrlViewDialogVisible:false,type:'close'});
  removeSubmit(id);
};
//下发指令
const issuingOrders = async () => {
  try {
    await ElMessageBox.confirm('是否确认下发指令？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
    const api = await proxy.$api();
    let ctrlTaskPromises:any[] = []

    // 获取有控制设备的策略id,去重数据
    const tempBusinessIds= deviceList.value.map((item:any) => item.businessId)
    const businessIds = Array.from(new Set(tempBusinessIds));
    const effectiveItems = props.itemInfos?.filter((item:any) => businessIds.includes(item.id))

    effectiveItems?.forEach((item:any) => {
      let obj = {
        projectId: app.projectId,
        businessId: item.id,
        businessType: 'op_strategy_body',
        controlObjectType: item.ruleConfig
          ? JSON.parse(item.ruleConfig).control_object_type
          : '',
        name:item.content,
        sourceType: 'op_strategy_control',
        scene: 'ex2_emergency'
      };

      ctrlTaskPromises.push(api.api.opControlTaskRest.save.request(obj))
    })

    const result = await Promise.all(ctrlTaskPromises)
    if(result && result.length > 0) {
      emit('update:ctrlAllViewDialogVisible', {
        ctrlViewDialogVisible: false,
        type: 'update'
      });
    }else {
      if (result) ElMessage.error(result.message);
    }
  } catch (error) {
    // console.log('用户取消操作');
  }
};
defineExpose({
  getLinkList
});
</script>
<style lang="scss" scoped>
.ctrlViewDialog {
  :deep(.el-dialog) {
    width: 1000px !important;
    max-height: max-content;
    background: #fff !important;
  }
}
// 调整多选框的位置
:deep(.el-table--border .el-table__inner-wrapper) {
  tr td:first-child .cell,
  tr:first-child th:first-child .cell {
    padding: 0 12px 0 25px !important;
  }
}

:deep(
    .searchBarWrapper
      > .flex:last-child
      > div
      .el-button:first-child
      span:before
  ) {
  background: none;
}
.btn-delete {
  color: #1890ff;
  cursor: pointer;
}
.blue {
  color: #1890ff;
}
</style>
