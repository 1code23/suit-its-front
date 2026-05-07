<template>
  <el-scrollbar height="600px" class="presuppositional-card-scrollbar-custom">
    <div class="presuppositional-card" :class="{'presuppositional-card-2': isSecondWay}">
    <div class="setcion-item" style="border-bottom: 1px solid #ececec;">
      <div class="left-box">
        <div>
          <div class="title-box">
          <p class="title-box__title">{{ deviceInfo.name }}</p>
          <p class="title-box__code">{{ deviceInfo.code }}</p>
        </div>
        <div class="table-box">
          <div class="table-box-item">
            <div class="table-box-item__title">归属设施</div>
            <div class="table-box-item__content">{{ deviceInfo.structureName }}</div>
          </div>
          <div class="table-box-item">
            <div class="table-box-item__title">归属大类</div>
            <div class="table-box-item__content">{{ deviceInfo.deviceTypeName }}</div>
          </div>
          <div class="table-box-item">
            <div class="table-box-item__title">空间位置</div>
            <div class="table-box-item__content">
                {{ deviceInfo.structureName  }}&nbsp;{{deviceInfo.startMileage}}&nbsp;{{deviceInfo.endMileage}}
            </div>
          </div>
        </div>
        </div>
        <div v-if="deviceDetail.model2 && deviceDetail.model2.length > 0" style="margin-top: 24px;">
          <el-row :gutter="10">
          <el-col :span="12" v-for="(item,index) in deviceDetail.model2.filter(item => item.type === 'measure'||item.type === 'status')" :key="index">
            <div class="status-box">
              <p class="status-box__title">{{ item.name }}:</p>
              <p class="status-box__content">
                <span class="status-box__content-value">{{ getFormatValue(item) }}</span>
                <span class="status-box__content-unit">&nbsp;{{ item.unit }}</span>
                </p>
            </div>
          </el-col>
        </el-row>
        </div>
      </div>
      <div class="right-box">
        <div v-if="imageInfo.hasImages" class="demo-image__preview">
          <el-image
            style="width: 100%; height: 108px"
            :src="imageInfo.previewUrl"
            :zoom-rate="1.2"
            :max-scale="7"
            :min-scale="0.2"
            :preview-src-list="imageInfo.previewList"
            :preview-teleported="true"
            show-progress
            :initial-index="4"
            fit="cover"
          />
        </div>
        <div v-else class="demo-image__preview" style="background: rgba(255, 255, 255, .1);"></div>
        <div class="btn-box" style="margin-top: 8px;margin-bottom: 24px;" @click="handleCameraClick">现场摄像头</div>
        <div v-for="(item,index) in deviceDetail.controlRelationData" :key="index" class="btn-box btn-box-bg" :title="item.name" @click="handleControlActionClick(item)">{{ item.name }}</div>
      </div>
    </div>
    <div v-for="(item,index) in props.deviceDetail.monitorRelationData" :key="index" class="setcion-item section-item-info">
      <div class="left-box">
        <el-row v-if="item.modelData && item.modelData.length > 0" :gutter="10">
          <el-col :span="12" v-for="(childItem,childIndex) in item.modelData.filter(item => item.type === 'measure'||item.type === 'status')" :key="childIndex">
            <div class="status-box">
              <p class="status-box__title">{{ childItem.name }}:</p>
              <p class="status-box__content">
                <span class="status-box__content-value">
                  {{ getFormatValue(childItem.value) }}
                </span>
                <span class="status-box__content-unit">&nbsp;{{ childItem.unit }}</span>
              </p>
            </div>
          </el-col>
        </el-row>
      </div>
      <div class="right-box">
        <div class="btn-box btn-box-bg" @click="handleControlActionClick(item)" :title="item.name">{{ item.name }}</div>
      </div>
    </div>
    <template v-for="(item,index) in props.deviceDetail?.model2?.filter(it => it.type === 'adjustment')" :key="index">
        <div class="slider-box">
          <div style="flex: 1">
            <p class="demonstration">{{item.name}}</p>
            <div class="slider-demo-block">
              <el-slider v-model="item.controlValue" :min="item?.controlConfigList?.[0].minValue" :max="item?.controlConfigList?.[0].maxValue" />
            </div>
            <div class="slider-value-box">
              <span> {{item.minValue}} </span>
              <span class="blue-color">当前值：{{ item.controlValue }}</span>
              <span>{{item.maxValue}}</span>
            </div>
          </div>
          <div class="btn-box" @click="handleActionClick(item, 'adjustment')">确定</div>
        </div>

    </template>
    <template v-for="(item,index) in props.deviceDetail?.model2?.filter(it => it.type === 'control')" :key="index">
      <div class="control-box">
        <div class="control-title-box">{{item.name}}</div>
        <div class="footer-box">
          <div v-for="(item2,index2) in item.controlConfigList" :key="index2" class="btn-box" @click="handleActionClick(item2, 'control', item)">{{item2.name}}</div>
        </div>
      </div>
      <el-divider v-if="item.controlConfigList && item.controlConfigList.length > 0"  class="el-divider-custom" />
   </template>
  </div>
  <!--  图像视频  -->
  </el-scrollbar>
</template>
<script setup lang="ts">
import {ref, defineProps, defineEmits, computed, getCurrentInstance} from 'vue';
import {ElMessage, ElMessageBox} from "element-plus";
const { proxy }: any = getCurrentInstance();
const notifyVisualizedScreenWrap:any = inject('notifyVisualizedScreenWrap');
const props = defineProps({
  isSecondWay: {
    type: Boolean,
    required: false,
    default: false
  },
  // 遥测量：measure   遥信量：status   遥控量：control   遥调量：adjustment
  deviceDetail: {
    type: Object,
    required: false,
    default: () => ({})
  }
})
console.log('props.deviceDetail', props.deviceDetail);
watch(
  () => props.isSecondWay,
  newVal => {
    console.log('newVal深层监听', newVal);
  },
  { deep: true }
);
interface ControlConfig {
  id: number;
  maxValue: number;
  measurePointId: number;
  minValue: number;
  name: string;
  recordCreateDate: string;
  recordUpdateDate: string;
  resetState: boolean;
  resetValue: number;
  statusValue: string;
  type: string;
  controlConfigList?: ControlConfig[];
  controlValue: string
}

const handleActionClick = (action: any, type: string, context?:any) => {
  let value = ''
  let title = ''
  let channelId = ''
  if(type === 'adjustment') {value = action.controlValue;title = '"' + action.name + '"调节值' + value; channelId = action.id }
  if(type === 'control') {value = action.statusValue; title = '"' +action.name + '"命令'; channelId = context.id}
  ElMessageBox.confirm(`确定发送${title}么`, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  }).then(async() => {
    // 接口发送命令
    if(channelId && value) {
      const description = '机电综合管控/' + title
      sendControlCommand({channelId, value, description})
    }
  })
}

const sendControlCommand = async (params:any) => {
  try {
    const api = await proxy.$api();
    const res = await api.api.monitorRest.sendControlCommand.request(params);
    if(res?.success) {
      ElMessage.success('发送成功');
    } else {
      ElMessage.error('发送失败');
    }
  } catch (error) {
    console.error('获取测量点配置失败:', error);
  }
}

const emits = defineEmits(['handleControlAction','handleCameraClick']);
const handleControlActionClick = (item: any) => {
  emits('handleControlAction', item);
}
const getFormatValue = (item: any) => {
  let value = item.value;
  // 遥信值需要使用释义值展示内容
  if(item.type == 'status') {
    value = item.configList.find(it => it.value+'' === item.value+'')?.name;
  }

  if((typeof value === 'number' || isNumeric(value) ) && value.toString().includes('.')) {
    return value.toFixed(2);
  }
  return value;
}

const isNumeric = (str) => !isNaN(str) && !isNaN(parseFloat(str))

const handleCameraClick = (item) => {
  // emits('handleCameraClick', item);
  // notifyVisualizedScreenWrap('RoadSectionMonitoring',item);
  const viewviewRelationIds = props.deviceDetail.viewRelationData.map(it => it.id);

  notifyVisualizedScreenWrap('RoadSectionMonitoring',{deviceId:viewviewRelationIds});
}
const deviceInfo = computed(() => ({
  name: props.deviceDetail?.model1?.name || '',
  code: props.deviceDetail?.model1?.code || '',
  structureName: props.deviceDetail?.model1?.structureName || '',
  deviceTypeName: props.deviceDetail?.model1?.deviceTypeName || '',
  startMileage: props.deviceDetail?.model1?.startMileage || '',
  endMileage: props.deviceDetail?.model1?.endMileage || ''
}));
const imageInfo = computed(() => ({
  hasImages: props.deviceDetail?.imgList?.length > 0,
  previewUrl: props.deviceDetail?.imgList?.[0]?.url || '',
  previewList: props.deviceDetail?.imgList?.map(item => item.url) || []
}));
</script>
<style lang="scss" scoped>
.presuppositional-card-scrollbar-custom{
  padding: 15px 28px 24px 28px;
  width: 100%;
  height: 100%;
}
.presuppositional-card {
  width: 100%;
  height: 100%;
  .setcion-item {
    display: flex;
    &.section-item-info {
      margin-top: 10px;
      border-bottom: 1px solid #ececec;
    }
    &.controlRelationCustom:first-child{
      margin-top: 0;
      border-bottom: 0;
    }
  }
  .left-box {
    width: calc(100% - 134px - 15px);
    height: 100%;
    margin-right: 15px;
    .el-col {
      margin-bottom: 8px;
    }
  }
  .right-box {
    width: 134px;
    height: 100%;
  }
  .title-box {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding:10px;
    background-image: url('@/assets/images/project/realtimeMonitorControl/presuppositional-name-bg.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
    &__title {
      font-size: 14px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      text-align: left;
      color: #262626;
    }
    &__code {
      font-size: 12px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #73a2e1!important;
    }
  }
  .table-box {
    width: 100%;
    margin-top: 14px;
    border-radius: 4px;
    box-sizing: border-box;
    border: 1px solid #f2f2f2;
    .table-box-item {
      width: 100%;
      height: 31px;
      display: flex;
      justify-content: space-between;
      &__title {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 68px;
        height: calc(100% + 1px);
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        font-weight: 400;
        text-align: left;
        color: #6b6b6b;
        background: #f2f2f2;
      }
      &__content {
        display: flex;
        align-items: center;
        width: calc(100% - 68px);
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        font-weight: 400;
        text-align: left;
        color: #262626;
        background: #fbfbfb;
        padding: 0 10px;
        word-break: break-all;
      }
      &:last-child {
        height: 60px;
        .table-box-item__title {
          height: 100%;
        }
      }
    }
  }
  .demo-image__preview {
    width: 134px;
    height: 108px;
  }
  .btn-box {
    width: 134px;
    height: 30px;
    text-align: center;
    line-height: 29px;
    background: #4f7aff;
    border-radius: 2px;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #ffffff;
    cursor: pointer;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    padding: 0 8px;
    margin-bottom: 8px;
    &.btn-white{
      color: #262626;
      background: #ffffff;
      border: 1px solid #d9d9d9;
    }
  }
  .status-box {
    width: 100%;
    height: 30px;
    background: #e2e9ff;
    border-radius: 2px;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #262626;
    line-height: 17px;
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
  .green-color {
    color: #4fc54b;
  }
  .red-color {
    color: #d53b3b;
  }
  .blue-color {
    color: #07ddff;
  }
  .slider-box {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 5px 0;
    margin-top: 10px;
    background: #fbfbfb;
    border: 1px solid #f2f2f2;
    border-radius: 4px;
    .demonstration{
      font-size: 12px;
      padding: 0 10px;
      color: #262626;
    }
    .btn-box{
      width: 73px;
      margin-right: 5px;
      margin-bottom: 0;
    }
  }
  .slider-demo-block {
    display: flex;
    align-items: center;
    padding: 0 10px;
  }
  .slider-demo-block .el-slider {
    margin-top: 0;
    margin-left: 12px;
  }
  .slider-demo-block .demonstration {
    font-size: 14px;
    color: var(--el-text-color-secondary);
    line-height: 44px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin-bottom: 0;
  }
  .slider-demo-block .demonstration + .el-slider {
    flex: 1;
  }
  .slider-value-box {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #262626;
    margin-top: -5px;
    padding: 0 10px;
  }
  .footer-box {
    flex: 1;
    display: flex;
    justify-content: center;
    margin-top: 10px;
    .btn-box {
      width: 73px;
      margin-right: 10px;
    }
  }
  .el-divider-custom{
    margin: 0;
    border-color: #ececec;
  }
}
.presuppositional-card-2 {
  .title-box {
    background-image: url('@/assets/images/project/realtimeMonitorControl/presuppositional-name-bg-1.png');
  }
  .title-box__title {
    color: #ffffff!important;
  }
  .table-box-item__content {
    color: #9ff2ff!important;
  }
  .table-box {
    background: rgba(251, 251, 251, 0.07);
    border: 1px solid #07ddff;
    overflow: hidden;
    .table-box-item__title {
      color: #00dcff;
      background: rgba(53, 112, 141, 1);
    }
    .table-box-item__content {
      color: #ffffff;
      background-color: #396584;
    }
  }
  .status-box {
    color: #ffffff!important;
    background: linear-gradient(
      137deg,
      rgba(99, 182, 255, 0.39) 1%,
      rgba(40, 130, 190, 0.39) 98%
    ) !important;
  }
  .section-item-info {
    border-bottom: 1px solid #07ddff !important;
  }
  .slider-box {
    background: rgba(251, 251, 251, 0.07);
    border: 1px solid #07ddff;
    .slider-value-box{
      color: #ffffff;
    }
    .demonstration {
      color: #ffffff;
    }
  }
  .el-divider-custom{
    border-color: #07DDFF;
  }
  .title-box__code{
    color: #9ff2ff;
  }
  .btn-box{
    background: #07ddff;
    &.btn-white{
      background: transparent;
      border: 1px solid #07ddff;
      color: #ffffff;
    }
    &-bg{
      padding: 0 20px;
      background: none;
      background-image: url('@/assets/images/project/realtimeMonitorControl/btn.png');
      background-size: 100% 100%;
      background-repeat: no-repeat;
      background-position: center;
    }
  }
}
.control-box{
  padding: 5px 0;
  min-height: 59px;
  display: flex;
  justify-content: center;
  align-items: center;
  .control-title-box{
    font-size: 12px;
    padding-left:10px;
    white-space: nowrap; /* 不换行 */
    overflow: hidden;    /* 超出部分隐藏 */
    text-overflow: ellipsis; /* 用省略号表示被截断的文本 */
    width: 95px; /* 根据需要设置宽度 */
  }
}
</style>
