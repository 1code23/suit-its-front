<template>
    <div v-if="dialogVisible" :style="dialogStyle" class="video-alarm-dialog">
      <div class="my-header">
        <div class="my-header-left">
          <!-- <el-icon color="#ffffff" size="20"><Tickets /></el-icon> -->
          <span class="dialog-title">{{ dialogInfo.cardType   }}</span>
          <!-- <el-tag
            :color="WORK_STATUS[dialogInfo.workStatus].color"
            style="color: #ffffff;margin-left:10px;border:none"
          >
            {{ WORK_STATUS[dialogInfo.workStatus].label }}
          </el-tag> -->
        </div>
        <div class="my-header-right">
          <div class="tag-box" @click="lookVideoBtn(dialogInfo,'RealVideo')">视频监控</div>
          <el-icon
            @click="closeDialog(false)"
            color="#ffffff"
            size="24"
            class="el-icon--left"
            ><Close
          /></el-icon>
        </div>
      </div>
      <!-- 中间内容 -->
      <div class="form-content">
        <div class="center-cont">

          <div class="staff-head">
            <div class="staff-head-info">
             <div class="info-item">
        <strong
          >{{ dialogInfo.title == '摄像头' ? '摄像头' : '设备' }}名称：</strong
        >{{ dialogInfo.name }}
      </div>
      <div class="info-item">
        <strong>所在位置：</strong>{{processedCameraName}}
      </div>
      <div class="info-item">
        <strong>距离事件位置：</strong>
        <span v-if="dialogInfo.content && dialogInfo.content.length > 0"
          >{{ dialogInfo.content[0].label
          }}{{ dialogInfo.content[0].value }}</span
        >
      </div>
      <div class="info-item">
        <strong>设备状态：</strong> {{ dialogInfo.status }}
      </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
        <script setup lang="ts">
  import { Tickets } from '@element-plus/icons-vue';
  const mapDialogTwo:any = inject('mapDialogTwo')
  const { app } = useStore();
  const { proxy }: any = getCurrentInstance();
  import { ElMessage } from 'element-plus';
  import useStore from '@/store';
  const WORK_STATUS = {
    '0': {color:'#15af15',label:"空闲中"},
    '1':  {color:'#ff0000',label:"工作中"}
  };
  const props = defineProps({
    dialogStyle: {
      type: Object,
      required: true
    },
    dialogInfo: {
      type: Object,
      required: true
    }
  });
  onMounted(() => {});
  //根据code返回name
  const getNameByCode = (val,dictType) => {
    if (!val) return;
    const findObj = app.dictMap[dictType].find(item => {
      return item.code == val;
    });
    return findObj?findObj.name:val;
  };
  // 计算属性处理摄像头名称
const processedCameraName = computed(() => {
  const name = props.dialogInfo.name;
   return name ? name.split('-')[0] : ''; // 返回默认值
});
  //故障缺陷弹框展示
  const dialogVisible = ref<boolean>(true);
  const handleSearch = () => {};
  const emit = defineEmits(['closeDialog']);
  const closeDialog = (isRefresh: boolean = false) => {
    dialogVisible.value = false;
    emit('closeDialog', { type: 'close', isRefresh: isRefresh });
  };

  const lookVideoBtn=(data:any,ComponentTypeName:string)=>{
    mapDialogTwo({
      source: ComponentTypeName,
      data:data,
    });
  }

  onBeforeUnmount(()=>{
    // 关闭当前页面时关闭视频监控弹框
    mapDialogTwo({
      source: '',
      data:'',
    });
  })
  </script>
  <style scoped lang="scss">
  .video-alarm-dialog {
    width: 600px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    padding: 20px;
    background-color: white;
    .staff-head {
      display: flex;
      justify-content: space-between;
      .staff-head-info {
        background: #fafbff;
        width: 97%;
        padding: 10px;
        margin-left: 5px;
        div{
        margin-bottom: 8px;
      }
      }
    }
    .staff-title {
      font-weight: bold;
      margin: 5px 0;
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
    .my-header {
      height: 40px;
      width: 100%;
      line-height: 40px;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      padding-left: 26px;
      background: #4f7aff;
      border-radius: 4px 4px 0px 0px;
      .dialog-title {
        font-size: 16px;
        color: #ffffff;
        margin-left: 4px;
        line-height: 1px;
      }
      .el-icon--left {
        cursor: pointer;
      }
      .my-header-left {
        display: flex;
        align-items: center;
      }
      .my-header-right {
        display: flex;
        align-items: center;
      }
      .tag-box {
        background: #1e6ace;
        border-radius: 5px;
        color: #ffffff;
        font-size: 12px;
        width: 70px;
        height: 22px;
        line-height: 22px;
        text-align: center;
        margin-right: 10px;
        cursor: pointer;
      }
    }
  }
  .form-content {
    min-height: 200px !important;
    overflow-y: auto;
    padding: 0px 20px;
    font-size: 14px;
    .content-title {
      margin: 10px 0px 5px 0px;
    }
    .center-cont{
      padding: 20px 0 0 0;
    }
    .search-com {
      width: 100%;
      // height: 100%;
      .search-input-wrapper {
        margin-top: 16px;
        display: flex;
        justify-content: flex-start;
        gap: 10px;
      }
      .search-button {
        background: #4f7aff;
        color: #fff;
        width: 48px;
        padding: 0;
        border-top-left-radius: 0px;
        border-bottom-left-radius: 0px;
        :deep(.el-icon) {
          font-size: 20px;
        }
      }
      :deep(.el-icon.el-table--default .cell) {
        padding: 0 5px;
      }
      :deep(.el-table__empty-block) {
        min-height: 150px;
      }
      .other-button {
        background: #4f7aff;
        color: #fff;
        width: 48px;
        height: 32px;
        border-radius: 4px;
        margin-left: 8px;
        outline: none;
        border: none;
      }
      .horizontal-line {
        height: 1px;
        background: #bfbfbf;
        margin-top: 16px;
        margin-bottom: 14px;
      }
    }
    &::-webkit-scrollbar {
      width: 4px !important; /* 滚动条宽度 */
    }

    &::-webkit-scrollbar-track {
      background: #f1f1f1; /* 滚动条轨道背景颜色 */
    }

    &::-webkit-scrollbar-thumb {
      background: #c7c9cc !important; /* 滚动条滑块的颜色 */
      border-radius: 4px; /* 滑块圆角 */
    }

    &::-webkit-scrollbar-thumb:hover {
      background: #c7c9cc !important; /* 滑块悬停时的颜色 */
    }

    /* Firefox */
    scrollbar-width: thin; /* 滚动条宽度 */
    scrollbar-color: #c7c9cc #f1f1f1 !important; /* 滑块颜色 轨道颜色 */
  }
.disfrAcJsb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap; /* 允许换行 */
  width: 100%; /* 确保容器宽度为100% */
}

.disfrAcJsb > div {
  flex: 1; /* 使右侧 div 占据剩余空间 */
  min-width: 0; /* 允许内容在超出时换行 */
}

.disfrAcJsb span {
  white-space: normal; /* 允许文本换行 */
  overflow-wrap: break-word; /* 在单词边界处换行 */
}
.colorBlue{
  color: #1e6ace;
}
  </style>
