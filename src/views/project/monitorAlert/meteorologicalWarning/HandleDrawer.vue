<template>
  <div>
    <el-drawer
      v-model="visible"
      size="50%"
      :destroy-on-close="true"
      @close="customClose({isRefresh:true})"
      class="lx-device-drawer"
    >
      <template #header="{ titleClass }">
        <div class="df">
          <div :class="[titleClass, 'color3', 'fw7']">
            {{ props.type == 'look' ? '气象预警查看' : '气象预警处置' }}
          </div>
        </div>
      </template>
      <template #default>
        <div class="container">
          <contentPage :dialogInfo='info' bgColor='#fff' :isShowDisposal="type!=='look'"/>
          <div class="m-title" v-if="type=='look'">
              <div class="disfr jsb ac fz14 color3 fw7">
                处置流程
              </div>
              <TimeLineCom @handleBtn="handleBtnTimeLine" :info="info"></TimeLineCom>
            </div>
        </div>
        <!-- <div class="container">
          <div>
            <div class="mb20 disfr ac jsb color3 fz14 fw7">
              基础信息：
              <div>
                <el-button
                  type="primary"
                  color="#4f7aff"
                  style="width: auto; font-size: 12px; font-weight: 800"
                   @click="lookVideoBtn(1)"
                  >路段监控</el-button
                >
              </div>
            </div>

            <div class="color26 mb10 fz14 fw4">
              <div class="disfr jsb ac mb20">
                <div class="disfr ac">
                  <div class="mr10">发布方：</div>
                  {{ props.info.name ? props.info.name : '---' }}
                </div>
                <div class="mr10">预警等级:{{ props.info.alertLevel }}</div>
              </div>
               <div class="disfr jsb ac mb20">
              <div class="disfr ac">
                <div class="mr10">影响路段:</div>
                {{ props.info.structureName ? props.info.structureName+'('+props.info.structureStartMileage+'~+'+props.info.structureEndMileage+')' : '---' }}
              </div>
              <div class="disfr ac">
                  <div class="mr10">预警类型：</div>
                  {{ props.info.alertType ? vehicleNmae : '---' }}
              </div>
               </div>
              <div class="disfr jsb ac mb20">
                <div class="mr10">
                  <div class="disfr ac">
                    <div class="mr10">预警开始时间：</div>
                    {{
                      props.info.startDate
                        ? moment(props.info.startDate).format(
                            'YYYY年MM月DD日 HH:mm:ss'
                          )
                        : '---'
                    }}
                  </div>
                </div>
                <div class="disfr ac">
                  <div class="mr10">预警结束时间：</div>
                  {{
                    props.info.endDate
                      ? moment(props.info.endDate).format(
                          'YYYY年MM月DD日 HH:mm:ss'
                        )
                      : '---'
                  }}
                </div>
              </div>
              <div class="disfr ac mb20">
                <div class="mr10">预警持续时长:</div>
                {{
                  props.info.endDate
                    ? msToTime(
                        new Date(props.info.endDate).getTime() -
                          new Date(props.info.startDate).getTime()
                      )
                    : '---'
                }}
              </div>
            </div>
            <div class="m-title mgt20">
              <div class="disfr jsb ac fz14 color3 fw7">
                预警处置
                <div>
                  <el-button
                  type="primary"
                  color="#4f7aff"
                  style="width: auto; font-size: 12px; font-weight: 800"
                  @click="DistributeWorkOrders"
                  >派发巡视工单</el-button
                >
                <el-button
                  type="primary"
                  color="#4f7aff"
                  style="width: auto; font-size: 12px; font-weight: 800"
                  @click="DistributeWorkOrders"
                  >信息发布</el-button
                >
                </div>
              </div>
            </div>
          </div>
        </div> -->
      </template>
      <template #footer>
        <!-- <el-button
          v-show="props.type != 'look'"
          color="#4f7aff"
          @click="handleClick(1)"
          >误报关闭</el-button
        > -->
        <el-button v-show="props.type != 'look'" color="#4f7aff" @click="handleActionButton('上报事件')"
          >上报事件</el-button
        >
        <el-button
          v-show="props.type != 'look'"
          color="#4f7aff"
          @click="handleClick(2)"
          >无需处置</el-button
        >
        <el-button @click="customClose({isRefresh:true})">取消</el-button>
      </template>
    </el-drawer>
    <!-- <el-dialog
      v-model="dialogVisible"
      title="新增巡视工单"
      :before-close="handleClose"
      width="800"
    >
      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        :rules="rules"
        label-width="auto"
        class="demo-ruleForm"
        :size="formSize"
        status-icon
      >
        <div class="disfr">
          <div class="w32 pr20">
            <el-form-item
              label="作业单名称"
              :label-position="itemLabelPosition"
              prop="name"
            >
              <el-input v-model="ruleForm.name" />
            </el-form-item>
            <el-form-item label="设备编码" :label-position="itemLabelPosition">
              <el-input v-model="ruleForm.name" />
            </el-form-item>
            <el-form-item label="设备编码" :label-position="itemLabelPosition">
              <el-select
                v-model="ruleForm.value"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="作业备注" :label-position="itemLabelPosition">
              <el-input
                v-model="ruleForm.name"
                style="width: 240px"
                :autosize="{ minRows: 2, maxRows: 4 }"
                type="textarea"
                placeholder="Please input"
              />
            </el-form-item>
          </div>
          <div class="w32 pr20">
            <el-form-item label="资产分类" :label-position="itemLabelPosition">
              <div style="width: 100%">
                <el-cascader
                  v-model="ruleForm.value1"
                  :options="options1"
                  @change="handleChange"
                />
              </div>
            </el-form-item>
            <el-form-item
              label="作业来源"
              :label-position="itemLabelPosition"
              prop="laiyuan"
            >
              <el-select
                v-model="ruleForm.laiyuan"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              label="结束时间"
              :label-position="itemLabelPosition"
              prop="date"
            >
              <el-date-picker
                v-model="ruleForm.date"
                type="datetime"
                placeholder="请选择结束时间"
              />
            </el-form-item>
            <el-form-item label="作业备注" :label-position="itemLabelPosition"
              ><el-button type="primary">选择位置</el-button>
            </el-form-item>
          </div>
          <div class="w32 pr20">
            <el-form-item label="所在空间" :label-position="itemLabelPosition">
              <el-input v-model="ruleForm.value2" />
            </el-form-item>
            <el-form-item
              label="责任班组"
              :label-position="itemLabelPosition"
              prop="ziben"
            >
              <el-select
                v-model="ruleForm.ziben"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              label="作业位置"
              :label-position="itemLabelPosition"
              prop="location"
            >
              <el-input v-model="ruleForm.location" />
            </el-form-item>
            <el-form-item
              label="缺陷图片/视频"
              :label-position="itemLabelPosition"
              prop="region"
              ><el-button type="primary">上传</el-button>
            </el-form-item>
          </div>
        </div>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submit">提交</el-button>
        </div>
      </template>
    </el-dialog> -->
    <div class="videoClass">
     <el-dialog
      v-model="videoVisible"
      title="路段监控"
      width="300"
      align-center
      :before-close="videoLookClose"
    >
      <VideoModal v-if="videoVisible" :id="selectedId" />
    </el-dialog>
   </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  reactive,
  toRefs,
  getCurrentInstance,
  watch,
  ref,
  onMounted,
} from 'vue';
import TimeLineCom from '@/views/project/monitorAlert/Components/TimeLineCom/index.vue'//处置流程
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { FormConfig } from '@/types';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue';
import { api } from '@/api/api';
import { getTimeFormat } from '@/utils';
import { ElMessage, ElForm, ElMessageBox } from 'element-plus';
import useStore from '@/store';
import moment from 'moment';
import func from 'vue-temp/vue-editor-bridge';
// import QueryComponent from './QueryComponent.vue';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const nowZero = new Date().setHours(0, 0, 0);
const nowLast = new Date().setHours(23, 59, 59);
import VideoModal from '@/views/project/monitorAlert/keyVehicleAlarm/components/videoModeal.vue';
import contentPage from '@/views/project/visualizedOperationScreen/businessModules/operationAlert/weatherWarningComponent/contentPage.vue'
import {useDetailDialog} from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/DetailDialog/useDetailDialog'
// let deviceAlarmLevel = app.dictMap['vehicle_alert_type'].map(item => {
  let deviceAlarmLevel = app.dictMap['meteorological_warning_level'].map(item => {
  return {
    ...item,
    leavel: item.code,
    classname: `alarm-level-${item.code}`
  };
});
import type {
  FormItemProps,
  FormProps,
  FormInstance,
  FormRules
} from 'element-plus';

interface Channel {
  label: string;
  value: number;
}
let channelList = reactive<Channel[]>([]);

const labelPosition = ref<FormProps['labelPosition']>('right');
const itemLabelPosition = ref<FormItemProps['labelPosition']>('top');
interface RuleForm {
  name: string;
  region: string;
  type: string;
  value: string;
}
// 定义表单的 ref，并明确类型为 ElForm
const ruleFormRef = ref<InstanceType<typeof ElForm>>();
const ruleForm = reactive({
  name: '', //作业单名称
  laiyuan: '', //作业来源
  date: '', //结束时间
  ziben: '', //责任班组
  location: '', //作业位置
  region: '1', //图片视频
  type: '',
  value: '',
  value1: '', //资产分类
  value2: '' //所在空间
});
const rules = reactive({
  name: [{ required: true, message: '请输入作业单名称', trigger: 'blur' }],
  laiyuan: [{ required: true, message: '请选择作业来源', trigger: 'change' }],
  ziben: [{ required: true, message: '请选择责任班组', trigger: 'change' }],
  date: [{ required: true, message: '请选择结束时间', trigger: 'change' }],
  location: [{ required: true, message: '请选择作业位置', trigger: 'change' }],
  region: [{ required: true, message: '请选择图片/视频', trigger: 'change' }]
});
const options = [
  {
    value: 'Option1',
    label: 'Option1'
  }
];
const options1 = [
  {
    value: 'guide',
    label: 'Guide',
    children: [
      {
        value: 'disciplines',
        label: 'Disciplines',
        children: [
          {
            value: 'consistency',
            label: 'Consistency'
          },
          {
            value: 'feedback',
            label: 'Feedback'
          },
          {
            value: 'efficiency',
            label: 'Efficiency'
          },
          {
            value: 'controllability',
            label: 'Controllability'
          }
        ]
      }
    ]
  }
];
const srcList = [
  'https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg',
  'https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg'
];
let imageUrl='https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg,https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg'
const alertLevelClass = computed(() => {
  // console.log(props.info,222222288888,deviceAlarmLevel);
  // const levelItem = deviceAlarmLevel.find(item => item.code.split('_')[1] == props.info.alertLevelNo);
  const levelItem = deviceAlarmLevel.find(
    item => item.code == props.info.alertLevelNo
  );
  return levelItem ? levelItem.classname : 'alarm-level-default';
});
const alertLevelName = computed(() => {
 const name =app.dictMap['meteorological_warning_level'].find(item => item.code == props.info.alertLevelNo).name;
  // const name =
  //   deviceAlarmLevel.find(item => item.code == props.info.alertLevelNo).name +
  //   '预警';
  return name;
});

const vehicleNmae = computed(() => {
  const name =
    app.dictMap['vehicle_alert_type'].find(item => item.code == props.info.alertType||1).name
  return name;
});
function msToTime(milliseconds) {
  // let minutes = Math.floor(milliseconds / 60000); // 将毫秒转换为分钟
  // if (minutes < 1) {
  //   return '0分钟'; // 不足1分钟时返回 "0分钟"
  // } else {
  //   return minutes + '分钟'; // 否则返回具体的分钟数
  // }
  var hours = Math.floor(milliseconds / 3600000);
  var minutes = Math.floor((milliseconds % 3600000) / 60000);
  var seconds = Math.floor(((milliseconds % 3600000) % 60000) / 1000);
  return (
    hours +
    '小时' +
    (minutes < 10 ? '0' + minutes : minutes) +
    '分钟' +
    (seconds < 10 ? '0' + seconds : seconds) +
    '秒'
  );
}
const props = defineProps({
  drawerVisible: {
    type: Boolean,
    default: false
  },
  id: {
    type: Number,
    default: 0
  },
  type: {
    type: String,
    default: 'look'
  },
  info: {
    type: Object,
    default: {}
  }
});
const emits = defineEmits(['update:drawerVisible', 'refreshData']);

const visible = computed(() => {
  return props.drawerVisible;
});
// 自定义关闭函数，保持与视频报警一致：关闭即支持刷新父列表
const customClose = (payload?: any) => {
  emits('update:drawerVisible', false);
  if (payload?.isRefresh && props.type != 'look') {
    emits('refreshData');
  }
};

// 拦截 useDetailDialog 内部的 closeDialog 事件
const customEmit = (event: string, ...args: any[]) => {
  if (event === 'closeDialog') {
    customClose(args[0]);
  } else {
    emits(event as any, ...args);
  }
};

const {handleClick,handleActionButton} = useDetailDialog({
  dialogInfo:props.info,
  dialogVisible:visible,
  emit: customEmit as any
})
function close() {
  customClose();
}
// function handleClick(type: number) {
//   let obj = {
//     id: props.info.id,
//     alertStatus: type == 1 ? false : true, // 1误报关闭  2无需处理
//     dealStatus: type == 1 ? 'processed' : 'unprocessed', // 处置类型 1误报关闭  2无需处理
//     dealType: type == 1 ? 'false_positives' : 'unneeded' // 处置方式 1误报关闭  2无需处理
//   };
//   let handeTyleString = type == 1 ? '误报关闭' : '无需处置';
//   ElMessageBox.confirm(`是否确定${handeTyleString}？`, '提示', {
//     confirmButtonText: '确定',
//     cancelButtonText: '取消',
//     type: 'warning'
//   }).then(() => {
//     // console.log(obj);
//      handleSubmit(obj)
//   });
// }
async function handleSubmit(obj) {
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.deal.request(obj);
  if (res && res.success) {
    emits('refreshData');
    close();
  } else {
    if (res) ElMessage.error(res.message);
  }
}
let dialogVisible = ref(false);
function DistributeWorkOrders() {
  dialogVisible.value = true;
}
async function submit() {
  if (!ruleFormRef.value) {
    console.error('表单引用未绑定');
    return;
  }
  try {
    await ruleFormRef.value.validate();
    console.log(ruleForm, 2222);
    dialogVisible.value = false;
  } catch (error) {
    ElMessage.error('请填写完整信息');
  }
  // dialogVisible.value = false;
}
// 处置流程按钮点击
const handleBtnTimeLine = (text:string)=>{

}
onMounted(async() => {
  await channels()
})
async function channels() {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    startTime: nowZero,
    endTime: nowLast,
    pageNum: 1,
    pageSize: 1000,
    deviceType: '1'
  });
  if (res && res.success) {
    // const channels = res.result.list.map(item => {
    //   return {
    //     label: item.name,
    //     value: item.id
    //   };
    // });
    // channelList = channels;
   channelList=res.result.list||[]
  }else{
   channelList=[]
   if(res) ElMessage.error(res.message);
  }
  // channelList=[{label:'超速',value:1},{label:'压线',value:2},{label:'急加速',value:3}]
}
// 视频监控相关
const selectedId = ref<number>(0);
const videoVisible = ref<boolean>(false);
function lookVideoBtn(id){
  selectedId.value = id;
  videoVisible.value = true;
}
const videoLookClose = (done: () => void) => {
  done(); // 关闭弹框
};
</script>

<style scoped lang="scss">
@import 'src/styles/mods/roadMonitor';
@import 'src/styles/mods/common';
.alarm-level {
  background-color: #ffb800;
  width: 80px;
  height: 20px;
  border: 1px solid #ffb800;
  color: #fff;
}
:deep .el-dialog {
  width: 90% !important;
}
.videoClass{
  :deep .el-dialog {
  width: 600px !important;
  }
}
:deep(.el-drawer.rtl){
  top:50px!important;
  height: calc(100% - 50px);
}
</style>
