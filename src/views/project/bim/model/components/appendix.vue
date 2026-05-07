<template>
  <div class="attach-container" v-if="bim.infoVisible">
    <div class="header">      
      <el-icon class="close" :size="20" @click="handleClose"><CloseBold /></el-icon>
    </div>
    <div class="top">
      <span class="title">附件列表</span>
      <el-button type="primary" size="small" @click="getBimAttachList">刷新</el-button>
      <el-button type="primary" size="small" class="uploadFile" @click="uploadVisible = true">上传</el-button>
    </div>
    <div class="content">
      <div v-for="(item, index) in bimAttachList" :key="index" class="itemAttach">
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
<!--            转换状态-->
            <el-row>
              <el-col :span="4">
                <el-tag size="small" :type="colorByStatus(item.sceneStatus)" style="cursor: pointer;" @click="showMsg(item)">{{ nameByCode(item.sceneStatus) }}</el-tag>
              </el-col>
              <el-col :span="15">
                <el-progress 
                v-if="item.sceneStatus==='ing'||item.sceneStatus==='failure'" 
                class="transformProgress" 
                :percentage="item.percent" 
                :stroke-width="5" 
                striped 
                striped-flow/>
              </el-col>
              <!-- <el-col :span="4">
                <span class="length">({{ item.consoleContent}})</span>
              </el-col> -->
            </el-row>
            <!-- <div class="bg-default"></div> -->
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
              <div v-if="item.sceneStatus === 'success'" @click="parameterConversion(item)">
                <i class="icon iconfont icon-a-zu20054"></i>
                <span>转换参数</span>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
    <!-- 上传附件弹框 -->
    <el-dialog title="上传附件" v-model="uploadVisible" @close="close">
      <el-form :model="form" :rules="rules" ref="formRef" label-position="top" requireAsteriskPosition="right">
        <el-row>
          <el-col :span="24">
            <el-form-item label="上传">
              <el-upload
                class="upload-demo"
                name="attach"
                ref="uploadId"
                drag
                action="string"
                :http-request="uploadBimAttache"                
                multiple
                :limit="1"
                :before-upload="beforeUpload"
                style="width: 95%;"
                :auto-upload="false"
              >
                <el-icon class="el-icon--upload"><upload-filled /></el-icon>
                <span class="el-upload__button">
                  将文件拖到此处，或 
                  <el-button type="primary" round size="small">点击上传</el-button>
                </span>
                <div class="el-upload__text">
                  注意：附件名称必须和文档名称保持一致
                </div>
                <!-- <template #tip>
                  <div class="el-upload__tip">
                    注意：附件名称必须和文档名称保持一致
                  </div>
                </template> -->
              </el-upload>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item prop="remark" label="备注">
              <el-input
                v-model="form.remark"
                maxlength="255"
                placeholder="请填写附件说明"
                show-word-limit
                type="textarea"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="uploadVisible=false">取 消</el-button>
          <el-button type="primary" @click="uploadAttach">上传</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 预览 -->
    <!-- <bimModelPreviewDialog v-model:visible="previewVisible" :currAttach="currAttach"/> -->
    <!-- 遮罩 -->
    <Mask v-if="maskVisible"/>
  </div>
</template>
<script lang="ts">
export default {
  name: 'appendix'
}
</script>
<script setup lang="ts">
import { onMounted, onUnmounted, reactive, toRefs, getCurrentInstance, watch, ref, computed } from 'vue'
import { BimAttachPageResult, BimAttachItem, bimAttachQueryParam, uploadForm, Project, ConvertRecord } from '@/types';
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus';
import { UploadFilled } from '@element-plus/icons-vue';
import { sessionStorage } from '@/utils/storage';
import { fileSizeChange, getNameByCode, parseTime } from '@/utils';
import useStore from '@/store';
import { useRouter } from 'vue-router';
import JsZip from 'jszip';

const { proxy }: any = getCurrentInstance();
const { bim, setting, app } = useStore();
const router = useRouter();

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
      bimInfoId: null
    }
  } as bimAttachQueryParam,
  bimAttachList: [] as BimAttachPageResult,
  currAttach: {} as BimAttachItem,
  uploadVisible: false,
  saveLoading: false,
  form: {
    remark: ''
  } as uploadForm,
  rules: {
    remark: [{ required: true, message: '请填写附件说明', trigger: 'blur' }]
  },
  project: {} as Project,
  percentage:0
})

const {
  loading,
  queryParams,
  bimAttachList,
  currAttach,
  uploadVisible,
  saveLoading,
  form,
  rules,
  project,
  percentage
} = toRefs(state)

  watch(
    () => props.bimInfo,
    (newVal) => {
      if(newVal && JSON.stringify(newVal) !== '{}') {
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
  onMounted(() => {
    state.project = sessionStorage.get('project');
    interVal= setInterval(() => {
      getBimAttachList();
    }, 30 * 1000)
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
    state.queryParams.params.bimInfoId = props.bimInfo.id;
    const api = await proxy.$api();
    const res = await api.api.bimAttachRest.list.request(state.queryParams);
    if(res && res.success) {
      state.bimAttachList = res.result.list.reverse();
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }
  // 关闭弹窗
  function close() {
    uploadId.value.clearFiles()
    state.form.remark = ''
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
          getBimAttachList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 展示附件msg
  const sysParamsList = JSON.parse(app.sysParamsMap['bimTypes'])
  const fileTypeList = sysParamsList.filter((item: string) => !item.includes('.zip'));
  let fileType = '';
  const zipTypeList = sysParamsList.filter((item: string) => item.includes('.zip'));
  function showMsg(item:any){
    emits('openShowMsg', item, true)
    item.sceneStatus === 'failure'?ElMessage.error(item.msg):1
  }
  let notify:any = ref()
  let maskVisible = ref<boolean>(false)
  // 上传文件前加判断
  async function beforeUpload(rawFile: any) {
    state.form.bimInfoId = props.bimInfo.id
    state.form.projectId = state.project.id
    let suffix = '';
    const rawFileName = rawFile.name.substring(0, rawFile.name.lastIndexOf("."));
    const lastSuffix = rawFile.name.substring(rawFile.name.lastIndexOf("."));
    const list = rawFile.name.split('.');
    if(lastSuffix === '.zip') {
      fileType = list[list.length - 2];
      suffix = '.' + list[list.length - 2] + '.' + list[list.length - 1];
    } else {
      suffix = '.' + list[list.length - 1];
    }
    
    if(!sysParamsList.some((item:any) => suffix === item)) {
      ElMessage.error('文件格式不符合要求，请上传' + fileTypeList.join('、') + '后缀的文件或' + zipTypeList.join('、') + '后缀的压缩包')
      return false
    } else if(rawFile.name !== props.bimInfo.name) {
      ElMessage.error('附件名称与文档名称不一致，请重新上传')
      return false
    } else if(zipTypeList.includes(suffix)) {
      await loadAsync(rawFile,rawFileName)
    } else if(state.form.remark === '') {
      ElMessage.error('备注不能为空')
    } else {    
      notify.value = ElNotification({
        title: '提示',
        message: '附件正在上传，请勿操作！！',
        duration: 0,
        type: 'warning',
      })
      maskVisible.value = true;
    }
  }
  // 解析上传文件
  function loadAsync(rawFile:any,rawFileName:any){
    return new Promise((resolve,reject)=>{
      const new_zip = new JsZip();
      new_zip.loadAsync(rawFile).then(function(file: any) {
        //----file压缩包里的内容----//
        // 获取zip文件中的文件列表
        const fileNames = Object.keys(file.files);
        let isObj = false;
        let isObjName = false;
        fileNames.forEach((fileName: string) => {
          let name = ''
          const list = fileName.split('/');
          if(list.length > 1) {
            name = list[list.length - 1];
          } else {
            name = fileName;
          }
          const postFix = name.substring(name.indexOf("."));
          if(postFix === '.' + fileType) {
            isObj = true;
            if(name === rawFileName) isObjName = true;
          }
        })
        if(!isObj) {
          ElMessage.error('该压缩包内没有' + fileType + '文件');
          reject(false)
        } else if(!isObjName) {
          ElMessage.error('该压缩包内没有与压缩包名称对应的' + fileType + '文件');
          reject(false)
        } else {
          resolve(true)    
          notify.value = ElNotification({
            title: '提示',
            message: '附件正在上传，请勿操作！！',
            duration: 0,
            type: 'warning',
          })
          maskVisible.value = true;
        }
      })

    })
   
  }

  // 上传附件
  const uploadId = ref();
  const formRef = ref();
  async function uploadAttach() {
    formRef.value.validate((valid: any) => {
      if(valid) {
        uploadId.value.submit()
      }
    })
  }

  // 上传附件调接口
  async function uploadBimAttache(params: any) {   
      state.saveLoading = true;
      const formData = new FormData();
      formData.append('attach', params.file);
      if(props.bimInfo.id) formData.append('bimInfoId', props.bimInfo.id);   
      const api = await proxy.$api();
      const res = await api.api.bimInfoRest.uploadBimAttache.request({remark: state.form.remark}, formData);
      if(res && res.success) {
        ElMessage.success(res.message);
        notify.value.close();
        maskVisible.value = false;
        state.saveLoading = false;
        state.uploadVisible = false;
        getBimAttachList();
      } else {
        notify.value.close();
        maskVisible.value = false;
      }
    }

  // 下载附件
  async function download(val:any) {
    window.open(app.fileUrl + 'doc/' + val.fileName)
  }

  // 模型转换
  async function bimTrans(val: any) {
      getBimAttachList();
      emits('openFileConversion', val, true)
  }
  
  // 模型预览
  function modelPreview(val: any) {
    // sessionStorage.set('currAttach', val);
    // state.currAttach = val
    // // router.push({path: '/projectBim/modelPreview'});
    // state.previewVisible = true

    emits('openModelPreview', val)
  }
  // 转换参数
  function parameterConversion(val:any) {
    emits('openFileConversion', val)
  }

const nameByCode = computed(()=>{
  return (sceneStatus:string)=>{
    return getNameByCode(sceneStatus,'scene_status');
  }
})
  // 根据状态获取标签颜色
const colorByStatus = computed(()=>{
  return (sceneStatus: string)=>{
    return getColorByStatus(sceneStatus);
  }
})
  function getColorByStatus(sceneStatus: string) {
    switch(sceneStatus) {
      case 'none':
        return 'primary'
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
      // position: absolute;
      overflow: hidden;
      cursor: pointer;
    }
  }

  .top {
    padding: 5px 20px;
    .title {
      font-size: 16px;
      font-weight: 800;
    }
    .el-button {
      float: right;
    }
    .uploadFile {
      margin-right: 10px;
    }
  }

  .content {
    height: calc(100vh - 141px);
    // border: 2px solid #ededed;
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
        color: var(--el-text-color-secondary);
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
          // margin-right: 5px;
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
        // width: 220px;
        display: flex;
        // justify-content: space-between;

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
        // padding: 20px 10px ;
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