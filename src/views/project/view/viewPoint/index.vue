<template>
  <div class="viewPointContainer">
    <div class="flex title">
      <label class="titleLabel">视口</label>
    </div>
    <!-- 公开 -->
    <el-button plain class="btn selectBtn" :class="shareBtnVisible ? 'is_click' : ''" @click="shareSelectBtnClick();">
      <i class="icon iconfont icon-gongxiang2 iconLeft"></i>
      <span>共享视口</span>
      <i class="icon iconfont iconRight" :class="shareBtnVisible ? 'icon-a-lianhe101' : 'icon-a-lianhe100'"></i>
    </el-button>
    <el-button type="primary" class="btn" v-if="shareBtnVisible && type === 'config'" @click="shareBtnClick();">选择共享视口</el-button>
    <div class="shareContent" v-if="shareBtnVisible">
      <div v-for="(item, index) in shareViewPointData" :key="index" class="views">
        <div
          class="flex contentDiv"
          v-if="item.name"
          :key="index"
          @click="goView(item.camera)"
        >
          <div class="image" :style="{backgroundImage: 'url(' + app.fileUrl + 'img/' + item.pic + '?size=180*180' + ')'}">
            <div class="shareLable">
              <span>共享</span>
            </div>
          </div>
          <div class="right">
            <div class="name">
              <label class="flex1" :title="item.name">- {{ item.name }} -</label>
            </div>
            <span class="bimViewName" :title="item.bimViewName">{{ item.bimViewName }}</span>
          </div>
          <!-- 删除按钮 -->
          <i class="icon iconfont icon-a-zu18691 close" @click="postShareViewPoint(item, false)" v-if="type === 'config'"></i>
        </div>
      </div>
    </div>
    <!-- 当前视图可共享的视口列表 -->
    <div class="shareList" v-if="shareListVisible">
      <!-- 搜索 -->
      <el-input
        v-model="query"
        placeholder="请选择视口"
        @input="onQueryChanged"
        clearable
      >
        <template #prefix>
          <img src="@/assets/img/search.png" alt="" style="width: 14px; height: 14px; margin-right: 9px;">
        </template>
      </el-input>
      <div class="content">
        <div v-for="(item, index) in sharedViewPointList" :key="index" class="views">
          <div
            class="flex contentDiv"
            v-if="item.name"
            :key="index"
          >
            <div class="image" :style="{backgroundImage: 'url(' + app.fileUrl + 'img/' + item.pic + '?size=180*180' + ')'}">
              <div class="mask">
                <i class="icon iconfont" :class="item.isLink ? 'icon-a-lujing19023' : 'icon-a-lujing6720'" @click="postShareViewPoint(item, !item.isLink)"></i>
              </div>
              <div class="shareLable" v-if="item.isLink">
                <span>已选择</span>
              </div>
            </div>
            <div class="right">
              <div class="viewName">
                <label class="flex1" :title="item.name">- {{ item.name }} -</label>
              </div>
              <span :title="item.bimViewName">{{ item.bimViewName }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 私有 -->
    <el-button plain class="btn selectBtn privateBtn" :class="privateBtnVisible ? 'is_click' : ''" @click="privateBtnClick();">
      <i class="icon iconfont icon-a-zu18710 iconLeft"></i>
      私有视口
      <i class="icon iconfont iconRight" :class="privateBtnVisible ? 'icon-a-lianhe101' : 'icon-a-lianhe100'"></i>
    </el-button>
    <el-button type="primary" class="btn" v-if="privateBtnVisible && type === 'config'" @click="addViewPoint">
      <i class="icon iconfont icon-tianjia"></i>
      新建
    </el-button>
    <div class="privateContent" v-if="privateBtnVisible">
      <div v-for="(item, index) in viewPointData" :key="index" class="views">
        <div
          class="flex contentDiv"
          v-if="item.name"
          :key="index"
          @click="goView(item.camera)"
        >
          <div class="image" :style="{backgroundImage: 'url(' + app.fileUrl + 'img/' + item.pic + '?size=180*180' + ')'}"></div>
          <div class="right">
            <div class="name">
              <label class="flex1" :title="item.name">{{ item.name }}</label>
            </div>
            <div class="btnList" v-if="type === 'config'">
              <i class="icon iconfont icon-a-lujing6651" @click="updateViewPoint(item)"></i>
              <el-switch
                v-model="item.shared"
                inline-prompt
                size="small"
                active-text="公开"
                inactive-text="私有"
                :before-change="shareBeforeChange.bind(this, item)"
                >
              </el-switch>
            </div>
          </div>
          <!-- 删除按钮 -->
          <i class="icon iconfont icon-a-zu18691 close" @click="deleteViewPoint(item.id)" v-if="type === 'config'"></i>
        </div>
      </div>
    </div>
    <el-dialog
      :title='dialog.title'     
      :close-on-click-modal="false"
      class="viewPointDialog"
      v-model="dialog.visible"      
      draggable
    >
      <template #header>
        <div class="my-header">
          <h4>{{ dialog.title }}</h4>
          <ExtendInfoBtn v-if="dialog.type !== 'create'" :definition="app.definitionMap['BimViewpoint']" :currExampleObject="currExampleObject"/>
        </div>
      </template>
      <div class="imgBg">
        <img class="pic" :src="dataURL"/>
      </div>
      <el-form
        ref="viewPointForm"
        :model="viewForm"
        :rules="rules"
        label-position="top"      
        label-width="90px"
        requireAsteriskPosition="right"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="视口名称" prop="name">
              <el-input
                type="text"
                placeholder="请输入视口名称"
                v-model="viewForm.name"
              >
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" @click="saveViewPoint">保存</el-button>
        </div>
      </template>
    </el-dialog>   
  </div>
</template>
<script lang="ts">
export default {
  name: 'ViewPoint'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, reactive, ref, toRefs } from 'vue'
import { BimViewPointFormData, BimViewPointItem, BimViewPointPageResult, BimViewPointQueryParam, BimViewPointSharedQueryParam, Project, shareViewPointQueryParam, viewLinkQueryParam } from '@/types'
import { dataURLtoBlob } from '@/utils';
import { ElMessage, ElMessageBox } from 'element-plus';
import { sessionStorage } from '@/utils/storage';
import useStore from '@/store';
import { api } from '@/api/api';
import { bimViewpointSave } from '@/api/system/bimFolder';
import { useRoute } from 'vue-router';

const { cesium, app } = useStore();
const { proxy }:any = getCurrentInstance();
const route = useRoute();

const state = reactive({
  loading: false,
  viewPointData: [] as BimViewPointPageResult, // 私有
  shareViewPointData: [] as BimViewPointPageResult, // 公开
  shareViewPointIdList: [] as number[],
  sharedViewPointList: [] as BimViewPointPageResult, // 可共享的视口 - 展示（查询之后）
  sharedVPList: [] as BimViewPointPageResult, // 可共享的视口 - 接口里所有的
  dataURL: '',
  dialog: {
    title: '新建视口',
    visible: false,
    type: 'create'
  },
  queryParam: {
    currPage: 1,
    pageSize: 9999,
    params: {
      projectId: undefined,
      bimViewId: undefined
    }
  } as BimViewPointQueryParam,
  shareQueryParam: {
    bimViewId: undefined,
    projectId: undefined
  } as BimViewPointSharedQueryParam,
  shareViewQueryParam: {
    bimViewpointId: undefined,
    id: undefined,
    share: undefined
  } as shareViewPointQueryParam,
  viewForm: {} as BimViewPointFormData,
  rules: {
    name: [{ required: true, message: '请输入视口名称', trigger: 'blur' }]
  },
  project: {} as Project,
  bimView: {} as api.BimView,
  shareBtnVisible: false,
  privateBtnVisible: false,
  shareListVisible: false,
  query: "",
  bimViewObj: {} as any,
  type: 'config',
  viewPointNameList: [] as string[]
})

const {
  loading,
  viewPointData,
  shareViewPointData,
  shareViewPointIdList,
  sharedViewPointList,
  sharedVPList,
  dataURL,
  dialog,
  queryParam,
  shareQueryParam,
  shareViewQueryParam,
  viewForm,
  rules,
  project,
  bimView,
  shareBtnVisible,
  privateBtnVisible,
  shareListVisible,
  query,
  bimViewObj,
  type,
  viewPointNameList
} = toRefs(state)

  // 初始化
  onMounted(() => {
    state.project = sessionStorage.get('project');
    state.bimView = sessionStorage.get('bimView');
    state.bimViewObj = sessionStorage.get('bimViewObj');
    state.queryParam.params.bimViewId = state.shareQueryParam.bimViewId = state.bimView.id;
    state.queryParam.params.projectId = state.shareQueryParam.projectId = state.project.id;
    state.type = String(route.query.type);
  })

  // 获取已关联视口列表
  function shareSelectBtnClick() {
    state.shareBtnVisible = !state.shareBtnVisible;
    state.shareListVisible = false;
    if(state.shareBtnVisible) sharedViewpointList();
  }
  // 选择共享视口按钮事件
  function shareBtnClick() {
    state.shareListVisible = !state.shareListVisible;
    if(state.shareListVisible) {
      bimViewPointSharedList();
      state.privateBtnVisible = false;
    }
  }
  // 获取私有视口
  function privateBtnClick() {
    state.privateBtnVisible = !state.privateBtnVisible;
    if(state.privateBtnVisible) getViewPoint();
  }

  // 查询
  async function getViewPoint() {
    const api = await proxy.$api();
    const res = await api.api.bimViewpointRest.list.request(state.queryParam);
    if(res && res.success) {
      state.viewPointData = res.result.list.reverse();
      state.viewPointNameList = res.result.list.map((item: BimViewPointItem) => item.name);
    } else {
      ElMessage.error(res.message);
    }
  }

  // 新建视口
  function addViewPoint() {
    state.viewForm = {
      shared: false,
      bimViewId: state.bimView.id,
      projectId: state.project.id
    };
    state.dialog = {
      title: '新建视口',
      visible: true,
      type: 'create'
    }
    const viewPoint = cesium.suitCim.saveViewPoint()
    state.dataURL = viewPoint.dataURL;
    const camera = {
      destination: viewPoint.destination,
      orientation: viewPoint.orientation,
    }
    state.viewForm.camera = JSON.stringify(camera);
  }

  const viewPointForm = ref()
  // 保存视口
  function saveViewPoint() {
    viewPointForm.value.validate!(async (valid: any) => {
      if(valid) {
        if(state.viewForm.name && state.viewPointNameList.includes(state.viewForm.name)) {
          ElMessage.error('该视口名称已存在');
        } else {
          const api = await proxy.$api();
          // 先上传图片
          if(state.dialog.type === 'create') {
            const formData = new FormData();
            formData.append('attach', dataURLtoBlob(state.dataURL));
            formData.append('projectId', String(state.project.id))
            const res = await api.api.docRest.uploadImg.request(formData);
            if(res && res.success) {
              state.viewForm.pic = res.result;
              save();
            } else {
              ElMessage.error(res.message);
            }
          } else {
            save();
          }
        }
        
      }
    })
  }

  // 保存视口接口
  async function save() {
    const api = await proxy.$api();
    const response = await api.api.bimViewpointRest.save.request(state.viewForm);
    if(response && response.success) {
      state.dialog.visible = false;
      getViewPoint();
    } else {
      ElMessage.error(response.message);
    }
  }

  // 将视口设置为共享
  function shareBeforeChange(viewPoint: BimViewPointItem) {
    state.viewForm = { ...viewPoint };
    state.viewForm.shared = !state.viewForm.shared;
    const promise: Promise<boolean> = new Promise((resolve, reject) => {
      try{
        bimViewpointSave(state.viewForm)
          .then((response) => {
            if(response && response.success) {
              getViewPoint()
              return resolve(true)
            } else {
              reject(false)
              if(response) ElMessage.error(response.message);
            }
          })
          .catch(error => {
            reject(false)
          })
      }catch(err){
        reject(false)
      }
    })
    return promise
  }

  // 已关联视口列表
  async function sharedViewpointList() {
    const api = await proxy.$api();
    const response = await api.api.bimViewRest.sharedViewpointList.request({id: state.bimView.id});
    if(response && response.success) {
      response.result.forEach((item: BimViewPointItem) => {
        // 插入视图名称
        if(item.bimViewId) item.bimViewName = state.bimViewObj[item.bimViewId];
      })
      state.shareViewPointData = response.result;
      state.shareViewPointIdList = response.result.map((item: BimViewPointItem) => item.id);
    } else {
      ElMessage.error(response.message);
    }
  }

  // 共享/停止视口
  async function postShareViewPoint(viewPoint: BimViewPointItem, shared: boolean) {
    state.shareViewQueryParam.bimViewpointId = viewPoint.id;
    state.shareViewQueryParam.id = state.bimView.id;
    state.shareViewQueryParam.share = shared;
    const api = await proxy.$api();
    const response = await api.api.bimViewRest.postShareViewPoint.request(state.shareViewQueryParam);
    if(response && response.success) {
      await sharedViewpointList();
      if(shared) {
        ElMessage.success(response.message);
      } else {
        ElMessage.success("取消关联成功");
      }
      await bimViewPointSharedList();
    } else {
      ElMessage.error(response.message);
    }
  }

  // 获取当前视图可共享视口列表
  async function bimViewPointSharedList() {
    const api = await proxy.$api();
    const response = await api.api.bimViewpointRest.sharedList.request(state.shareQueryParam);
    if(response && response.success) {
      // sharedViewpointList();
      // 判断哪些是已经关联了的，哪些是没关联的
      response.result.forEach((item: BimViewPointItem) => {
        // 插入视图名称
        item.bimViewName = state.bimViewObj[item.bimViewId];
        if(state.shareViewPointIdList.includes(item.id)) {
          item.isLink = true;
        } else {
          item.isLink = false;
        }
      })
      state.sharedVPList = response.result;
      state.sharedViewPointList = [...response.result];
    } else {
      ElMessage.error(response.message);
    }
  }

  // 选择共享视口里面的查询
  function onQueryChanged() {
    state.sharedViewPointList = state.sharedVPList.filter(item => item.name.indexOf(state.query) !== -1);
  }

  // 编辑视口
  let currExampleObject = ref<any>({})
  function updateViewPoint(val: any) {
    state.viewForm = currExampleObject.value = { ...val }
    state.dataURL = app.fileUrl + 'img/' + val.pic;
    state.dialog = {
      title: '编辑视口',
      visible: true,
      type: 'update'
    }
  }

  // 渲染View
  function goView(camera: string) {
    cesium.suitCim.flyTo(JSON.parse(camera));
  }

  // 删除视口
  function deleteViewPoint(id: number) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.bimViewpointRest.remove.request({id: id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getViewPoint();
        } else {
          ElMessage.error(res.message);
        }
      })
  }
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/variables.module.scss' as *;
// @use '@/styles/elementVar.scss' as *;

.viewPointContainer {
  height: 100%;
  margin: 20px 20px;
  .title {
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
    .titleLabel {
      font-size: 16px;
      font-weight: 400;
      color: var(--el-text-color-primary);
    }
  }
  .viewList {
    height: calc(100% - 60px); // 46+14+16
    overflow: auto;
  }
  
  .btn {
    width: 100%;
    margin: 0 0 6px 0;
    line-height: 30px;
    height: 30px;
    background-color: var(--el-button-bg-color) !important;
    .icon-tianjia {
      font-size: 14px;
    }
  }
  .privateBtn {
    margin-top: 4px;
  }
  .selectBtn {
    justify-content: start !important;
    padding-left: 12px;
    padding-right: 12px;
    position: relative;   
    background: var(--el-bg-color);
    box-shadow: 0px 1px 2px 1px var(--box-shadow-primary);
    border-radius: 4px;
    border: 1px solid #FFFFFF;
    .iconLeft {
      font-size: 14px;
      color: var(--el-color-primary);
    }
    .iconRight {
      font-size: 12px;
      color: var(--el-text-color-disabled);
      float: right;
      position: absolute;
      right: 12px;
      transform: scale(0.5);
    }
  }
  .selectBtn:hover, .is_click {
    box-shadow: 0px 3px 3px 1px var(--box-shadow-button);
    border: 1px solid var(--el-color-primary);
  }

  .privateContent, .shareContent {
    width: 100%;
    max-height: calc(100% - 161px);
    overflow-y: auto;
    .views {
      width: 100%;
      height: 92px;
      background: var(--el-bg-color);
      margin-bottom: 14px;
      padding: 10px;
      box-shadow: 0px 1px 6px 1px var(--box-shadow-primary);
      border-radius: 4px;
      .contentDiv {
        cursor: pointer;
        border-radius: 5px;
        position: relative;
        .image {
          width: 72px;
          height: 72px;
          border-radius: 4px;
          cursor: pointer;
          background-size: cover;
          background-repeat: no-repeat;
          background-position: 50%;
          position: relative;
          .shareLable {
            width: 34px;
            height: 12px;
            background: var(--el-color-primary);
            border-radius: 0px 4px 0px 4px;
            position: absolute;
            top: 0;
            right: 0;
            text-align: center;
            line-height: 12px;
            span {
              display: inline-block;
              transform: scale(0.7);
              color: var(--el-text-color-base);
            }
          }
        }
        .right {
          margin-left: 10px;
          // padding-top: 6px;
          padding-bottom: 5px;
          width: 178px;
          height: 100%;
          .name {
            width: calc(100% - 12px);
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            .flex1 {
              font-size: 14px;
              font-weight: 400;
              color: var(--el-text-color-primary);
            }
          }
          .bimViewName {
            display: inline-block;
            width: 100%;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
          }
          .btnList {
            width: 178px;
            height: 22px;
            position: absolute;
            bottom: 10px;
            display: flex;
            justify-content: space-between;
            .icon {
              // color: map.get($icon-color, '');
              color: var(--icon-color-default);
              position: absolute;
              bottom: 0;
              font-size: 14px;
            }
          }
        }
        .close {
          position: absolute;
          right: -4px;
          top: -4px;
          // color: map.get($icon-color, '');
          color: var(--icon-color-default);
          cursor: pointer;
          display: none;
        }
        &:hover {
          .close {
            display: block;
          }
        }
        :deep(.el-switch) {
          position: absolute;
          right: 0;
        }
      }
      

      label {
        color: var(--el-color-primary);
      }
    }
  }

  .shareContent .right .flex1 {
    font-weight: 700 !important;
  }

  .shareList {
    width: 280px;
    max-height: 841px;
    background: var(--el-bg-color);
    box-shadow: 0px 3px 6px 1px var(--box-shadow-primary);
    border-radius: 4px;
    position: absolute;
    top: 127px;
    left: 20px;
    z-index: 1000;
    padding: 8px 10px 10px 10px;

    .content {
      max-height: 800px;
      overflow: scroll;
      .views {
        width: 100%;
        height: 92px;
        background: var(--el-bg-color);
        padding: 10px 0;
        border-radius: 4px;
        border-bottom: 1px solid var(--el-border-color-lighter);
        .contentDiv {
          cursor: pointer;
          border-radius: 5px;
          position: relative;
          .mask, .image {
            width: 72px;
            height: 72px;
            border-radius: 4px;
            cursor: pointer;
          }
          .image {
            background-size: cover;
            background-repeat: no-repeat;
            background-position: 50%;
            position: relative;
            &:hover {
              .mask {
                display: block;
              }
            }
            .shareLable {
              width: 72px;
              height: 15px;
              background: var(--el-color-primary);
              border-radius: 0 0 4px 7px;
              position: absolute;
              bottom: 0;
              right: 0;
              text-align: center;
              line-height: 15px;
              span {
                display: inline-block;
                transform: scale(0.7);
                color: var(--el-text-color-base);
              }
            }
          }
          .mask {
            background: rgba(0, 0, 0, 0.5);
            position: absolute;
            left: 0;
            top: 0;
            display: none;
            text-align: center;
            line-height: 72px;
            z-index: 10;
            .icon {
              font-size: 16px;
              color: var(--el-text-color-base);
            }
          }
          .right {
            margin-left: 10px;
            width: 178px;
            height: 100%;
            font-size: 14px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            .viewName, span {
              line-height: 20px;
              color: var(--el-text-color-primary);
              width: 100%;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
            .viewName {
              font-size: 14px;
              font-weight: bold;  
            }
            span {
              font-weight: 400;
            }
          }
        }
      }
    }
  }
}

.viewPointDialog {
  .imgBg {
    background-color: var(--el-bg-color-list);
    width: 100%;
    height: 120px;
    margin-bottom: 15px;
  }
  img {
    width: 204px;
    height: 120px;
    margin-left: calc(50% - 102px);
  }
}
</style>