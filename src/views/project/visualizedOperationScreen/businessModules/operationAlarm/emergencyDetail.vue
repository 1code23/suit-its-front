<template>
  <div v-if="dialogVisible" class="dialog-content">
    <span class="dialog-title">基础信息</span>
    <el-form ref="ruleFormRef" label-width="auto" class="demo-ruleForm">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="病害单名称：">
            <div class="item-content">{{ dialogInfo.name }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="病害单号：">
            <div class="item-content">{{ dialogInfo.sourceNum }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="病害类型：">
            <div class="item-content">{{ dialogInfo.opDiseaseTypeName }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="紧急程度：">
            <div class="item-content">{{ dictTypeChange('disease_level', dialogInfo.diseaseLevel) }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="病害描述：">
            <div class="item-content">{{ dialogInfo.description }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="发生路段名称：">
            <div class="item-content">{{ dialogInfo.structureName }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="构件类型：">
            <div class="item-content">{{ dialogInfo.sysCategoryName }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="病害构件：">
            <div class="item-content" v-if="dialogInfo.deviceList&&dialogInfo.deviceList.length>0">
              <el-tooltip class="item-tooltip" effect="dark" :content="deviceNames" placement="top">
                <template #content>
        <div v-html="deviceNames"></div> <!-- 使用 v-html 渲染 HTML 内容 -->
      </template>
                <span>{{ dialogInfo.deviceList.length  }}</span>
              </el-tooltip>
            </div>
            <div class="item-content" v-else>{{ dialogInfo.deviceList ? dialogInfo.deviceList.length : 0 }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="位置描述：">
            <div class="item-content">{{ dialogInfo.positionName }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="病害范围：">
            <div class="item-content">{{ dialogInfo.defectRange }}{{ dictTypeChange('disease_defect_range_unit', dialogInfo.defectRangeUnit) }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="评价等级：">
            <div class="item-content">{{ dialogInfo.opDiseaseTypeLevelName }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="病害来源：">
            <div class="item-content">{{ dictTypeChange('order_source_type', dialogInfo.sourceType) }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="实施班组：">
            <div class="item-content">{{ dialogInfo.opWorkingTeamName }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="地图定位：">
            <div class="item-content">{{ dialogInfo.mapPositionInfo }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="上报人：">
            <div class="item-content">{{ dialogInfo.reporterName }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="上报时间：">
            <div class="item-content">{{ formatEmergencyStartTime(dialogInfo.recordCreateDate) }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="现场照片/视频：">
            <MediaComponent :mediaItems="sceneImgList"></MediaComponent>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <span class="dialog-title">维修信息</span>
    <el-form ref="ruleFormRef" label-width="auto" class="demo-ruleForm">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="维修状态：">
            <div class="item-content">{{ dictTypeChange('disease_repair_status', dialogInfo.diseaseRepairStatus) }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="维修开始时间：">
            <div class="item-content">{{ formatEmergencyStartTime(dialogInfo.diseaseRepairStartTime) }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="维修结束时间：">
            <div class="item-content">{{ formatEmergencyStartTime(dialogInfo.diseaseRepairEndTime) }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="维修单位：">
            <div class="item-content">{{ dialogInfo.diseaseRepairOrg }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="维修方式：">
            <div class="item-content">{{ dialogInfo.diseaseRepairWay }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="维修措施：">
            <div class="item-content">{{ dialogInfo.diseaseRepairMeasure }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="维修中照片：">
            <MediaComponent :mediaItems="maintenanceMiddleImgList"></MediaComponent>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="维修后照片：">
            <MediaComponent :mediaItems="maintenanceEndImgList"></MediaComponent>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import type { TimelineItemProps } from 'element-plus';
import { ClickOutside as vClickOutside } from 'element-plus';
import MediaComponent from '@/components/MediaComponent/index.vue';
import { formatEmergencyStartTime } from '@/utils/date';
import useStore from '@/store';

const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: true
  },
  dialogInfo: {
    type: Object,
    required: true,
    default: () => ({})
  }
});
// 计算属性，用于生成设备名称的换行字符串
const deviceNames = computed(() => {
  return props.dialogInfo.deviceList.map(device => device.name).join('<br/>'); // 使用 <br/> 进行换行
});
const emit = defineEmits(['update:dialogVisible']);

const handleClose = () => {
  emit('update:dialogVisible', false);
};

const dictTypeChange = (type: string, value: string) => {
  if (!value) return '';
  const foundItem = app.dictMap[type].find((item: any) => item.code === value);
  return foundItem ? foundItem.name : '';
};

const sceneImgList = ref<any[]>([]); // 现场照片/视频列表
const maintenanceMiddleImgList = ref<any[]>([]); // 维修中照片列表
const maintenanceEndImgList = ref<any[]>([]); // 维修后照片列表

// watch(
//   () => props.dialogVisible,
//   async (newVal) => {
//     if (newVal) {
//       // 根据 dialogInfo 中的 ID 获取相关图片
//       if (props.dialogInfo.diseaseDocInfoId) {
//         sceneImgList.value = await getattachList(props.dialogInfo.diseaseDocInfoId);
//       }
//       if (props.dialogInfo.inRepairDocInfoId) {
//         maintenanceMiddleImgList.value = await getattachList(props.dialogInfo.inRepairDocInfoId);
//       }
//       if (props.dialogInfo.afterRepairDocInfoId) {
//         maintenanceEndImgList.value = await getattachList(props.dialogInfo.afterRepairDocInfoId);
//       }
//     }
//   }
// );
onMounted(async()=>{
  if (props.dialogInfo.diseaseDocInfoId) {
    sceneImgList.value = await getattachList(props.dialogInfo.diseaseDocInfoId);
  }
  if (props.dialogInfo.inRepairDocInfoId) {
    maintenanceMiddleImgList.value = await getattachList(props.dialogInfo.inRepairDocInfoId);
  }
  if (props.dialogInfo.afterRepairDocInfoId) {
    maintenanceEndImgList.value = await getattachList(props.dialogInfo.afterRepairDocInfoId);
  }
})
// 根据 docId 获取图片列表
async function getattachList(docId) {
  const api = await proxy.$api();
  const res = await api.api.docRest.attachList.request({ docId: docId });
  if (res && res.success) {
    return res.result.map((item: any) => app.fileUrl + 'img/' + item.fileName);
  }
  return [];
}
</script>

<style lang="scss" scoped>
.dialog-content{
  max-height: 700px;
  // overflow-y: auto;
   width: 100%; /* 或者设置为具体的宽度 */
  max-width: 900px; /* 设置最大宽度 */
  overflow: auto; /* 根据需要设置 overflow */
  padding: 20px; /* 确保 padding 不会导致溢出 */
  box-sizing: border-box; /* 确保 padding 包含在宽度内 */
}
.operation-order-detail-dialog {
  width: 80px !important;
  max-height: 700px;
  background: #fff !important;

  .el-dialog__header {
    padding: 13px 30px 13px 30px !important;
    background: #fafafa;
  }

  .el-dialog__body {
    padding: 0px 30px 20px 30px !important;
    max-height: max-content;
    overflow-y: auto;

    .el-form-item--default {
      margin-top: 10px !important;
      .el-form-item__label {
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        color: #8c8c8c;
      }
    }

    .item-content {
      width: 100%;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      color: #262626;
      .item-tooltip {
  cursor: pointer; /* 鼠标悬停时显示手型光标 */
}
    }
  }

  .el-dialog__footer {
    padding: 10px 30px !important;
  }
}
</style>