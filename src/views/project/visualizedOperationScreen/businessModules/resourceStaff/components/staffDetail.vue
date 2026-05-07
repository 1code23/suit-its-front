<template>
  <!-- 工单详情 -->
  <!-- <div v-if="dialogVisible"> -->
  <el-dialog
    :model-value="dialogVisible"
    @update:model-value="emit('update:dialogVisible', $event)"
    title="人员信息详情"
    :append-to-body="true"
    :width="520"
    :before-close="handleClose"
    custom-class="operation-order-detail-dialog"
  >
    <div class="dialog-content">
      <div class="staff-title">
        基本信息
        <el-tag
          :color="WORK_STATUS[detailWorkOrder.status]"
          style="color: #ffffff"
        >
          {{ detailWorkOrder.status }}
        </el-tag>
      </div>
      <div class="staff-head">
        <img
          class="staff-image"
          style="width: 120px; object-fit: contain"
          :src="detailWorkOrder.photo"
        />
        <div class="staff-head-info">
          <div class="staff-head-m">
            <div><span>姓名:张三</span></div>
            <div><span>性别:男</span></div>
            <div><span>年龄:32</span></div>
          </div>
          <div><span>联系电话：18173837811</span></div>
          <div><span>人员类型：运营人员</span></div>
          <div><span>单位：xxxx运营公司</span></div>
          <div><span>当前位置：阳信高速xxx</span></div>
        </div>
      </div>
      <el-divider></el-divider>
      <div class="staff-title"><span>工单信息</span></div>
      <div class="staff-bottom">
        <div><span>今日工单：2起</span></div>
        <div><span>当前工单：猫兜岭隧道#11</span></div>
        <div><span>关联事件：猫兜岭隧道#11紧急养护</span></div>
        <div><span>当前进度：已结单</span></div>
        <div><span>同行人员：已结单</span></div>
        <div><span>当前进度：李四，王五</span></div>
        <div><span>使用车辆：粤B19283</span></div>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
      </span>
    </template>
  </el-dialog>
  <!-- </div> -->
</template>
  <script lang="ts" setup>
import type { TimelineItemProps } from 'element-plus';
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
//根据字典code获取字典值
const getDictName = (value, dict) => {
  return value ? app.dictMap[dict].find(item => item.code == value)?.name : '';
};
interface ActivityType extends Partial<TimelineItemProps> {
  content: string;
  people: string;
}
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  detailWorkOrder: {
    type: Object,
    required: true,
    default: () => {}
  }
});
const detailWorkOrder = ref();
watch(
  () => props.detailWorkOrder,
  newValue => {
    if (newValue) {
      detailWorkOrder.value = newValue;
    }
  },
  { immediate: true }
);
const dialogVisible=ref(false)
watch(
  () => props.dialogVisible,
  async newVal => {
    if (newVal) {
        dialogVisible.value= newVal
    }
  }
);
const WORK_STATUS = {
  空闲: '#15af15',
  工作中: '#ff0000'
};
const emit = defineEmits(['update:dialogVisible']);
const handleClose = () => {
  emit('update:dialogVisible', false);
  dialogVisible.value=false
};
</script>
  <style scoped lang="scss">
/* 移除 scoped，使样式全局生效 */
.operation-order-detail-dialog {
  width: 650px !important;
  max-height: 620px;
  background: #fff !important;
  :deep(.el-dialog__header) {
    padding: 13px 30px 13px 30px !important;
    background: #4f7aff;
    .el-dialog__headerbtn {
      top: 16px;
    }
  }
  .staff-image {
    width: 150px;
    height: 100px;
  }

  .el-dialog__body {
    padding: 0px 30px 20px 30px !important;
    max-height: max-content;
    overflow-y: auto;
    .el-row .el-col:first-child {
      margin-top: 0px !important;
    }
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
    }
  }

  .el-dialog__footer {
    padding: 10px 30px !important;
  }
}

/* 保持其他样式使用 scoped */
//.detail-dialog-wrapper {
.dialog-content {
  width: 100%;
  height: 100%;
}
.staff-head {
  display: flex;
  justify-content: space-between;
  .staff-head-info {
    background: #fafbff;
    width: 80%;
    padding: 10px;
    margin-left: 5px;
    > :nth-child(1) {
      padding-bottom: 5px;
    }
    > :nth-child(2) {
      padding-bottom: 5px;
    }
    > :nth-child(3) {
      padding-bottom: 5px;
    }
    > :nth-child(4) {
      padding-bottom: 5px;
    }
    .staff-head-m {
      display: flex;
      justify-content: space-between;
    }
  }
}
.staff-title {
  font-weight: bold;
  margin:5px 0;
}
.staff-bottom {
  background: #fafbff;
  width: 100%;
  padding: 10px;
  > :nth-child(1) {
    padding-bottom: 5px;
  }
  > :nth-child(2) {
    padding-bottom: 5px;
  }
  > :nth-child(3) {
    padding-bottom: 5px;
  }
  > :nth-child(4) {
    padding-bottom: 5px;
  }
}

.dialog-content {
  width: 100%;
  max-height: 620px !important;
  overflow-y: auto;

  /* 滚动条样式 */
  &::-webkit-scrollbar {
    width: 4px !important;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  &::-webkit-scrollbar-thumb {
    background: #c7c9cc !important;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #c7c9cc !important;
  }

  scrollbar-width: thin;
  scrollbar-color: #c7c9cc #f1f1f1 !important;
}
//}
</style>
  