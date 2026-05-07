<template>
  <div class="attach-container" v-if="bim.stateInfoVisible">
    <div class="header">      
      <el-icon class="close" :size="20" @click="handleClose"><CloseBold /></el-icon>
    </div>
    <div class="top">
      <el-select
        v-model="searchConfig"
        value-key="id"
        placeholder="转换状态"
        filterable
        clearable
        class="selectBox"
        >
        <el-option
          v-for="item in statusOptions"
          :key="item.id"
          :label="item.name"
          :value="item"
        />
      </el-select>
      <el-button type="primary" @click="getBimAttachList"> 查询 </el-button>
    </div>
    <div class="content">
      <div v-for="(item, index) in  bimAttachList" :key="index" class="itemAttach">
        <el-row>
          <el-col :span="4">
            <img src="../../../../../assets/img/attach.jpg" alt="">
          </el-col>
          <el-col :span="20">
            <el-row>
              <el-col :span="20">
                <span v-if="item.sceneStatus === 'success'" class="version">【版本V{{item.sceneVersion}}.0】</span>
                <span class="name">{{item.name}}</span>
              </el-col>
              <el-col :span="4">
                <span class="length">({{ fileSizeChange(item.length) }})</span>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="4">
                <el-tag size="small" :type="getColorByStatus(item.sceneStatus)" style="cursor: pointer;" @click="showMsg(item)">{{ getNameByCode(item.sceneStatus, 'scene_status') }}</el-tag>
              </el-col>
              <el-col :span="15">
                <el-progress 
                v-if="getNameByCode(item.sceneStatus, 'scene_status')==='转换中'||getNameByCode(item.sceneStatus, 'scene_status')==='转换失败'" 
                class="transformProgress" 
                :percentage="item.percent" 
                :stroke-width="5" 
                striped 
                striped-flow/>
              </el-col>
            </el-row>
            <div class="user">
              <el-icon><UserFilled /></el-icon>
              <span class="time">{{ parseTime(item.uploadDate) }}</span>
              <span class="come">来自于{{item.uploadUser}}创建</span>
            </div>
            <div class="btnList">
              <div @click="download(item)">
                <i class="icon iconfont icon-xiazai"></i>
                <span>下载</span>
              </div>
              <div v-if="item.sceneStatus !== 'ing' && item.sceneStatus !== 'success'" @click="deleteAttach(item)">
                <i class="icon iconfont icon-shanchu1"></i>
                <span>删除</span>
              </div>
              <div v-if="item.sceneStatus !== 'ing' && item.sceneStatus !== 'success'" @click="bimTrans(item)">
                <i class="icon iconfont icon-zhuanhuan"></i>
                <span>转换</span>
              </div>
              <div v-if="item.sceneStatus === 'success'" @click="modelPreview(item)">
                <i class="icon iconfont icon-yulan1"></i>
                <span>预览</span>
              </div>
              <div v-if="item.sceneStatus === 'success'||item.sceneStatus ==='failure'" @click="parameterConversion(item)">
                <i class="icon iconfont icon-a-zu20054"></i>
                <span>参数转换</span>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
    <!-- 遮罩 -->
    <Mask v-if="maskVisible"/>
  </div>
</template>
<script lang="ts">
export default {
  name: 'StateAppendix'
}
</script>
<script setup lang="ts">
import { onMounted, onUnmounted, reactive, toRefs, getCurrentInstance, watch, ref, computed } from 'vue'
import { BimAttachPageResult, BimAttachItem, bimAttachQueryParam, uploadForm, Project, FormConfig } from '@/types';
import { ElMessage, ElMessageBox} from 'element-plus';
import { sessionStorage } from '@/utils/storage';
import { fileSizeChange, getNameByCode, parseTime } from '@/utils';
import useStore from '@/store';

const { proxy }: any = getCurrentInstance();
const { bim, setting, app } = useStore();

const props = defineProps({
  bimInfo: {
    required: true,
    default: {} as any
  }
})
const emits = defineEmits(['openModelPreview','openFileConversion','openShowMsg'])

const state = reactive({
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10000,
    params: {
      name: null,
      bimInfoId: null,
      sceneStatus:null
    }
  } as bimAttachQueryParam,
  bimAttachList: [] as BimAttachPageResult,
  currAttach: {} as BimAttachItem,
  uploadVisible: false,
  saveLoading: false,
  form: {
    remark: ''
  } as uploadForm,
  project: {} as Project,
  percentage:0,
  searchConfig: 
    {
      id:'',
      name:''
    }
})

const {
  loading,
  queryParams,
  bimAttachList,
  currAttach,
  uploadVisible,
  saveLoading,
  form,
  project,
  percentage,
  searchConfig
} = toRefs(state)

const statusOptions=[
  {
    id:'failure',
    name:"转换失败",
  },
  {
    id:'ing',
    name:"转换中",
  },
  {
    id:'wait',
    name:"等待转换",
  }]
  watch(
    () => props.bimInfo,
    (newVal) => {
      if(newVal) {
        getBimAttachList();
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  const theme = computed(() => setting.theme);

  // 初始化
  let interVal = null as any
  onMounted(async() => {
    state.project = sessionStorage.get('project');
    await getBimAttachList();
    interVal= setInterval(async() => {
      await getBimAttachList();
    }, 30* 1000)
  })
  
  onUnmounted(() => {
    if(interVal) {
      clearInterval(interVal);
    }
  })

  // 关闭面板
  function handleClose() {
    bim.setMoveVisible(false)
    bim.setInfoVisible(false)
  }
  // 获取附件列表
  async function getBimAttachList() {
    state.loading = true;
    state.queryParams.params.sceneStatus = searchConfig.value.id ? searchConfig.value.id : null
    const api = await proxy.$api();
    const res = await api.api.bimAttachRest.list.request(state.queryParams);
    if(res && res.success) {
      if (!searchConfig.value.id) {
        state.bimAttachList = res.result.list.reverse().filter((item:any)=> item.sceneStatus !== 'none' && item.sceneStatus !== 'success')
      } else { state.bimAttachList = res.result.list.reverse()}
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }
  
  // 删除附件
  function deleteAttach(val:any) {
    ElMessageBox.confirm('确认删除已选中的附件?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async() => {
        const api = await proxy.$api();
        const res = await api.api.bimAttachRest.remove.request({id: val.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          await getBimAttachList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 展示附件msg
  function showMsg(item:any){
    emits('openShowMsg', item, true)
    item.sceneStatus === 'failure'?ElMessage.error(item.msg):1
  }

  let maskVisible = ref<boolean>(false)


  // 下载附件
  async function download(val:any) {
    window.open(app.fileUrl + 'doc/' + val.fileName)
  }

  // 模型转换
  async function bimTrans(val: any) {
    // const api = await proxy.$api();
    // const res = await api.api.bimAttachRest.startBimTrans.request({id: val.id});
    // if(res && res.success) {
    //   ElMessage.success(res.message);
      await getBimAttachList();
      emits('openFileConversion', val, true)
    // } else {
    //   ElMessage.error(res.message);
    // }
  }
  
  // 模型预览
  function modelPreview(val: any) {
    emits('openModelPreview', val)
  }
  // 转换参数
  function parameterConversion(val:any) {
    emits('openFileConversion', val)
  }

  // 根据状态获取标签颜色
  function getColorByStatus(sceneStatus: string) {
    switch(sceneStatus) {
      case 'none':
        return ''
      case 'ing':
        return 'info'
      case 'failure':
        return 'danger'
      case 'success':
        return 'success'
      case 'wait':
        return 'warning'
    }
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.attach-container {
  position: absolute;
  height: 100%;
  width: 100%;
  right: 0;
  z-index: 9;
  background: var(--el-bg-color);
  border-left: 1px solid #e8eaec;
  box-shadow: inset 0px 5px 10px -7px var(--box-shadow-tab);
  .header {
    height: 40px;
    width: 100%;
    padding: 10px;

    .close {
      z-index: 1;
      font-size: 14px;
      margin-right: 10px;
      float: right;
      color: var(--el-text-color-placeholder);
      overflow: hidden;
      cursor: pointer;
    }
  }

  .top {
    padding: 5px 20px;
    padding-right: 90px;
    .selectBox{
      float: left;
      width: calc(100% - 80px);
    }
    .el-button {
       width:80px;
       float: right;
    }
  }

  .content {
    height: calc(100vh - 141px);
    padding: 10px 20px;
    overflow-y: auto;
    width: 100%;

    .itemAttach {
      border: 1px solid #ededed;
      padding: 10px;
      margin-bottom: 20px;
      img {
        width: 57px;
      }
      .version {
        font-size: 14px;
        font-weight: bold;
        color:#979797
      }

      .name {
        font-size: 14px;
        font-weight: bold;
        color: var(--el-text-color-click);
      }
      .length {
        display: inline-block;
        font-size: 12px;
        font-weight: 400;
        color: var(--el-text-color-placeholder);
        -webkit-transform:scale(0.8);
        transform: scale(0.8);
      }

      .el-tag {
        margin-top: 5px;
      }
      .el-progress{
        margin-top: 7px;
        margin-left: 15px;
      }

      .user {
        line-height: 22px;
        color: var(--el-text-color-placeholder);
        font-size: 12px;
        .el-icon {
          color: var(--el-text-color-disabled);
        }
        .time {
          display: inline-block;
          font-weight: 400;
          color: var(--el-text-color-placeholder);
          -webkit-transform:scale(0.8);
          transform: scale(0.8);
          margin-right: 10px;
        }
        .come {
          display: inline-block;
          font-weight: 400;
          color: var(--el-text-color-placeholder);
          -webkit-transform:scale(0.8);
          transform: scale(0.8);
          margin-left: -20px;
        }
      }

      .btnList{
        display: flex;

        div {
          cursor: pointer;
          width: 55px;
          .icon {
            color: var(--el-color-primary);
            margin-left: 3px;
          }
          span {
            font-weight: 400;
            color: var(--el-text-color-click);
          }
        }
        div:last-child{
          width: 80px;
        }
        .icon {
          font-size: 14px;
          font-weight: 500;
          margin-right: 3px;
          color: v-bind(theme);
        }
      }
    }
  }

  .el-dialog {
    .upload-demo {
      width: 420px !important;
      min-height: 104px !important;
      :deep(.el-upload) {
        width: 420px !important;
        height: 104px !important;
        border-radius: 5px;
      }
      :deep(.el-upload-list) {
        margin: 0;
        .el-upload-list__item:hover {
          .el-upload-list__item-name {
            color: var(--el-color-primary);
            .el-icon {
              color: var(--el-color-primary);
            }
          }
        }
        .el-upload-list__item {
          margin-bottom: 0;
          margin-top: 20px;
          background: var(--el-bg-color-input);
          border-radius: 4px 4px 4px 4px;
          .el-upload-list__item-name {
            line-height: 36px;
            .el-icon {
              font-size: 15px;
            }
            color: var(--el-text-color-regular);
          }
          .el-icon--close {
            font-size: 15px;
            color: var(--el-color-primary);
          }
        }
      }
      :deep(.el-upload__button) {
        font-size: 14px;
        color: var(--el-text-color-disabled);
        .el-button {
          width: 64px;
          height: 22px;
          background-color: linear-gradient(180deg, #319CFF 0%, #0080F9 95%, #0080F9 100%);
          box-shadow: 0px 3px 6px 1px var(--box-shadow-button);
          border-radius: 11px 11px 11px 11px;
          margin-left: 5px;
          span {
            font-size: 12px;
          }
        }
      }

      :deep(.el-upload-dragger) {
        height: 104px !important;
        border-radius: 5px;
        padding-top: 20px;
        padding-bottom: 25px;
        background-color: transparent;
        border: none;
        .el-upload__text {
          line-height: 15px;
          color: var(--el-text-color-disabled);
        }
      }
      :deep(.el-icon--upload) {
        font-size: 15px;
        color: var(--el-color-primary);
        margin-right: 5px;
      }
    }
  }
}
</style>