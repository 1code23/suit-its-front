<template>
  <div class="bimPathContainer">
    <div class="flex title">
      <label class="titleLabel">漫游</label>
    </div>
    <!-- 公开 -->
    <el-button plain class="btn selectBtn" :class="shareBtnVisible ? 'is_click' : ''" @click="shareSelectBtnClick();">
      <i class="icon iconfont icon-gongxiang2 iconLeft"></i>
      <span>共享漫游</span>
      <i class="icon iconfont iconRight" :class="shareBtnVisible ? 'icon-a-lianhe101' : 'icon-a-lianhe100'"></i>
    </el-button>
    <el-button type="primary" class="btn" v-if="shareBtnVisible && type === 'config'" @click="shareBtnClick();">选择共享漫游</el-button>
    <div class="shareContent" v-if="shareBtnVisible">
      <div v-for="(item, index) in shareBimPathData" :key="index" :loading="loading" class="views">
        <div
          class="contentDiv"
          v-if="item.name"
          :key="index"
        >
          <div class="name">
            <label :title="item.name">- {{ item.name }} -</label>
            <div class="shareLable">
              <span>共享</span>
            </div>
          </div>
          <span :title="item.bimViewName" class="bimViewName">{{ item.bimViewName }}</span>
          <div class="icons">
            <div class="left">
              <el-popover placement="top" :width="200" trigger="click" title="漫游路径配置">
                <el-form :model="form" requireAsteriskPosition="right">
                  <el-form-item label="起点" prop="startIndex">
                    <el-select size="small" v-model="form.startIndex">
                      <el-option
                        v-for="(itm, idx) in JSON.parse(item.path)"
                        :key="idx"
                        :label="itm.name"
                        :value="idx"
                      />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="终点" prop="endIndex">
                    <el-select size="small" v-model="form.endIndex">
                      <el-option
                        v-for="(itm, idx) in JSON.parse(item.path)"
                        :key="idx"
                        :label="itm.name"
                        :value="idx"
                      />
                    </el-select>
                  </el-form-item>
                </el-form>
                <template #reference>
                  <i class="icon iconfont icon-a-zu18847" @click="visiblePopover(JSON.parse(item.path).length, index)"></i>
                </template>
              </el-popover>
              <!-- <i class="icon iconfont icon-a-jianqu468" :class="item.pathVisible ? 'is-active' : ''" v-if="type === 'config'" @click="item.pathVisible = !item.pathVisible"></i> -->
              <i class="icon iconfont icon-a-lujing18521" v-if="item.playIconVisible" @click="play(item, index)"></i>
              <i class="icon iconfont icon-a-lujing18522" v-if="!item.playIconVisible" @click="pause(item, index)"></i>
              <i class="icon iconfont icon-a-jianqu470" v-if="item.stopIconVisible" @click="stop(item, index);"></i>
            </div>
          </div>
          <!-- 删除按钮 -->
          <i class="icon iconfont icon-a-zu18691 close" @click="postShareBimPath(item, false)" v-if="type === 'config'"></i>
        </div>
      </div>
    </div>
    <!-- 当前视图可共享的视口列表 -->
    <div class="shareList" v-if="shareListVisible">
      <!-- 搜索 -->
      <el-input
        v-model="query"
        placeholder="请选择漫游"
        @input="onQueryChanged"
        clearable
      >
        <template #prefix>
          <img src="@/assets/img/search.png" alt="" style="width: 14px; height: 14px; margin-right: 9px;">
        </template>
      </el-input>
      <div class="content">
        <div v-for="(item, index) in sharedBimPathList" :key="index" class="views">
          <div
            class="flex contentDiv"
            v-if="item.name"
            :key="index"
          >
            <div class="image">
              <div class="mask" v-if="type === 'config'">
                <i class="icon iconfont" :class="item.isLink ? 'icon-a-lujing19023' : 'icon-a-lujing6720'" @click="postShareBimPath(item, !item.isLink)"></i>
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
      私有漫游
      <i class="icon iconfont iconRight" :class="privateBtnVisible ? 'icon-a-lianhe101' : 'icon-a-lianhe100'"></i>
    </el-button>
    <el-button type="primary" class="btn" v-if="privateBtnVisible && type === 'config'" @click="addBimPath">
      <i class="icon iconfont icon-tianjia"></i>
      新建
    </el-button>
    <div class="privateContent" v-if="privateBtnVisible">
      <div v-for="(item, index) in bimPathList" :key="index" :loading="loading" class="views">
        <div
          class="contentDiv"
          v-if="item.name"
          :key="index"
        >
          <div class="name">
            <el-input v-model="item.activeName" v-if="item.isVisible" clearable></el-input>
            <label :title="item.name" style="width: 95%;" v-else @click="item.isVisible = !item.isVisible">{{ item.name }}</label>
          </div>
          <div class="icons">
            <div class="left">
              <el-popover placement="top" :width="200" trigger="click" title="漫游路径配置">
                <el-form :model="form" requireAsteriskPosition="right">
                  <el-form-item label="起点" prop="startIndex">
                    <el-select size="small" v-model="form.startIndex">
                      <el-option
                        v-for="(itm, idx) in JSON.parse(item.path)"
                        :key="idx"
                        :label="itm.name"
                        :value="idx"
                      />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="终点" prop="endIndex">
                    <el-select size="small" v-model="form.endIndex">
                      <el-option
                        v-for="(itm, idx) in JSON.parse(item.path)"
                        :key="idx"
                        :label="itm.name"
                        :value="idx"
                      />
                    </el-select>
                  </el-form-item>
                </el-form>
                <template #reference>
                  <i class="icon iconfont icon-a-zu18847" @click="visiblePopover(JSON.parse(item.path).length, index)"></i>
                </template>
              </el-popover>
              <i class="icon iconfont icon-a-jianqu468" :class="item.pathVisible ? 'is-active' : ''" v-if="type === 'config'" @click="item.pathVisible = !item.pathVisible"></i>
              <i class="icon iconfont icon-a-jianqu469" @click="addCameraTrack(item)" v-if="type === 'config'"></i>
              <i class="icon iconfont icon-a-lujing18521" v-if="item.playIconVisible" @click="play(item, index)"></i>
              <i class="icon iconfont icon-a-lujing18522" v-if="!item.playIconVisible" @click="pause(item, index)"></i>
              <i class="icon iconfont icon-a-jianqu470" v-if="item.stopIconVisible" @click="stop(item, index);"></i>
            </div>
            <div class="right" v-if="type === 'config'">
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
          <div v-if="item.pathVisible && item.path && item.pathList">
            <div class="pathList" v-for="(path, idx) in item.pathList" :key="idx">
              <div class="path">
                <span>{{ path.name }}</span>
                <el-input-number
                  v-model="path.time"
                  :step="0.5"
                  :min="0"
                  size="small"
                  controls-position="right"
                />
                <span>s</span>
                <i class="icon iconfont icon-close" @click="deletePath(item, idx)"></i>
                <i class="icon iconfont icon-a-jianqu473" style="margin-right: 10px;" :class="item.currIndex === idx ? 'path_click' : ''" @click="goView(path, idx, item)"></i>
              </div>
            </div>
          </div>
          <div class="footer" v-if="item.pathVisible || item.isVisible">
            <el-button @click="cancel(item)">取消</el-button>
            <el-button type="primary" @click="updatePath(item, true)">保存</el-button>
          </div>
          <!-- 删除按钮 -->
          <i class="icon iconfont icon-a-zu18691 close" @click="deleteBimPath(item.id)" v-if="type === 'config'"></i>
        </div>
      </div>
    </div>

    <!-- 新建 -->
    <el-dialog 
      :title='dialog.title'     
      :close-on-click-modal="false"
      v-model="dialog.visible"
      draggable
    >
      <el-form
        ref="bimPFormRef"
        :model="bimPathFormData"
        :rules="rules"
        label-position="top"        
        label-width="90px"
        requireAsteriskPosition="right"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="漫游名称" prop="name">
              <el-input
                type="text"
                placeholder="请输入漫游名称"
                v-model="bimPathFormData.name"
              >
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" @click="save" :loading="saveLoading">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Roam'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, onUnmounted, reactive, toRefs } from 'vue'
import { bimPath, bimPathForm, bimPathPageResult, bimPathQueryParam, BimPathSharedQueryParam, Project, shareBimPathQueryParam } from '@/types';
import { ElMessage, ElMessageBox, FormInstance } from 'element-plus';
import useStore from '@/store';
import { api } from '@/api/api';
import { bimPathSave } from '@/api/system/bimFolder';
import { sessionStorage } from '@/utils/storage';
import { useRoute } from 'vue-router';

const { proxy }:any = getCurrentInstance();
const { user, cesium } = useStore();
const route = useRoute();

const state = reactive({
  loading: false,
  saveLoading: false,
  queryParams: {
    currPage: 1,
    pageSize: 9999,
    params: {
      createUserId: undefined,
      projectId: undefined,
      bimViewId: undefined
    }
  } as bimPathQueryParam,
  shareQueryParam: {
    bimViewId: undefined,
    projectId: undefined
  } as BimPathSharedQueryParam,
  shareViewQueryParam: {
    bimPathId: undefined,
    id: undefined,
    share: undefined
  } as shareBimPathQueryParam,
  bimPathList: [] as bimPathPageResult, // 私有
  shareBimPathData: [] as bimPathPageResult, // 公开
  shareBimPathIdList: [] as number[],
  sharedBimPathList: [] as bimPathPageResult, // 可共享的漫游 - 展示（查询之后）
  sharedBPList: [] as bimPathPageResult, // 可共享的漫游 - 接口里所有的
  dialog: {
    title: '新建',
    visible: false,
    type: 'create'
  },
  bimPathFormData: {} as bimPathForm,
  bimPFormRef: {} as FormInstance, 
  rules: {
    name: [{ required: true, message: '请输入漫游名称', trigger: 'blur' }]
  },
  pathList: [{index: 1}],
  currIndex: null,
  visibles: [] as Array<boolean>,
  form: {
    startIndex: 0,
    endIndex: null as any
  },
  shareBtnVisible: false,
  privateBtnVisible: false,
  shareListVisible: false,
  query: "",
  project: {} as Project,
  bimView: {} as api.BimView,
  bimViewObj: {} as any,
  type: 'config',
  roamNameList: [] as string[],
  oldName: "",
  currPath: {} as bimPath
})

const {
  loading,
  saveLoading,
  queryParams,
  shareQueryParam,
  shareViewQueryParam,
  bimPathList,
  shareBimPathData,
  shareBimPathIdList,
  sharedBimPathList,
  sharedBPList,
  dialog,
  bimPathFormData,
  bimPFormRef,
  rules,
  currIndex,
  visibles,
  form,
  shareBtnVisible,
  privateBtnVisible,
  shareListVisible,
  query,
  bimViewObj,
  type,
  roamNameList,
  oldName,
  currPath
} = toRefs(state)

  // 初始化
  let cameraTrackControls = null as any;
  onMounted(() => {
    state.project = sessionStorage.get('project');
    state.bimView = sessionStorage.get('bimView');
    state.bimViewObj = sessionStorage.get('bimViewObj');
    state.shareQueryParam.bimViewId = state.queryParams.params.bimViewId = state.bimView.id;
    state.shareQueryParam.projectId = state.queryParams.params.projectId = state.project.id;
    state.type = String(route.query.type);

    // 漫游结束监听
    let cameraTrackControls = cesium.suitCim.getViewerAndCameraControl();
    cameraTrackControls.stopEvent.addEventListener(function(e: any) {
      if(e) {
        if(JSON.stringify(state.currPath) !== '{}') {
          state.currPath.playIconVisible = true;
          state.currPath.stopIconVisible = false;
        }
      }
    })
  })

  onUnmounted(() => {
    cameraTrackControls?.stopEvent.removeEventListener();
  })

  // 获取已关联漫游列表
  function shareSelectBtnClick() {
    state.shareBtnVisible = !state.shareBtnVisible;
    state.shareListVisible = false;
    if(state.shareBtnVisible) sharedPathList();
  }
  // 选择共享漫游按钮事件
  function shareBtnClick() {
    state.shareListVisible = !state.shareListVisible;
    if(state.shareListVisible) {
      bimPathSharedList();
      state.privateBtnVisible = false;
    }
  }
  // 获取私有漫游
  function privateBtnClick() {
    state.privateBtnVisible = !state.privateBtnVisible;
    if(state.privateBtnVisible) getBimPathList();
  }

  function visiblePopover(length: number, index: number) { 
    for(let i=0; i < length; i++){
      if(i != index){
        state.visibles.splice(i, 1, false);
      }else{
        state.visibles.splice(index, 1, true);
      }
    }
    if(!state.form.endIndex) {
      if(length > 0) {
        state.form.endIndex = length - 1;
      } else {
        state.form.endIndex = 0;
      }
    }
  }

  // 获取漫游列表
  async function getBimPathList() {
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.bimPathRest.list.request(state.queryParams);
    if(res && res.success) {
      state.bimPathList = res.result.list.reverse();
      state.bimPathList.forEach((item: bimPath) => {
        item.playIconVisible = true;
        item.stopIconVisible = false;
        item.pathVisible = false;
        item.isVisible = false;
        item.currIndex = undefined;
        item.activeName = item.name;
        if(item.path) item.pathList = JSON.parse(item.path)
      })
      state.roamNameList = res.result.list.map((item: bimPath) => item.name);
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }

  // 添加
  function addBimPath() {
    state.bimPathFormData = {
      shared: false,
      bimViewId: state.bimView.id,
      projectId: state.project.id,
      createUserId: user.user.id,
      createUser: user.user.name,
      path: JSON.stringify([])
    }
    state.dialog = {
      title: '新建',
      visible: true,
      type: 'create'
    }
    state.oldName = "";
  }

  // 取消
  function cancel(item: any) {
    if(item.path) item.pathList = JSON.parse(item.path);
    item.activeName = item.name;
    item.pathVisible = false;
    item.isVisible = false;
  }

  // 保存
  function save() {
    state.bimPFormRef.validate!(async(valid:any) => {
      if(valid) {
        if(state.bimPathFormData.name && state.bimPathFormData.name !== state.oldName && 
          state.roamNameList.includes(state.bimPathFormData.name)) {
          ElMessage.error('该漫游名称已存在');
        } else {
          state.saveLoading = true;
          const api = await proxy.$api();
          const res = await api.api.bimPathRest.save.request(state.bimPathFormData);
          if(res && res.success) {
            state.saveLoading = false;
            state.dialog.visible = false;
            ElMessage.success(res.message);
            getBimPathList();
          } else {
            state.saveLoading = false;
            // state.dialog.visible = false;
            if(res) ElMessage.error(res.message);
          }
        }
        
      }
    })
  }

  // 添加漫游停驻点
  async function addCameraTrack(item: bimPath) {
    item.pathVisible = true;
    // 获取当前视口
    const viewPoint = cesium.suitCim.saveViewPoint();
    // 组织漫游数据
    let path = {
      destination: viewPoint.destination,
      orientation: viewPoint.orientation,
      time: 3,
      name: ''
    }
    // 将视口数据插入漫游路径中
    const pathList = item.pathList; // const pathList = JSON.parse(item.path);
    if(item.currIndex === undefined) {
      path.name = '路径' + (pathList.length + 1);
      pathList.push(path);
    } else {
      // 插入路径点  
      pathList.splice(item.currIndex + 1, 0, path);
      // 更新后面的路径点名称
      for(let i = item.currIndex + 1; i < pathList.length; i++) {
        pathList[i].name = '路径' + (i + 1);
      }
    }
    item.pathList = [...pathList]; 
    // item.path = JSON.stringify(pathList);
  }

  // 修改路径
  async function updatePath(item: bimPath, isChange?: boolean ) {
    state.oldName = item.name;
    if(item.currIndex !== undefined) {
      // 获取当前视口
      const viewPoint = cesium.suitCim.saveViewPoint();
      // 更新当前路径点
      item.pathList[item.currIndex].destination = viewPoint.destination;
      item.pathList[item.currIndex].orientation = viewPoint.orientation;
    }
    if(isChange) {
      item.path = JSON.stringify(item.pathList)
    }
    if(item.activeName === '') {
      ElMessage.error('名称不能为空');
    } else if(item.activeName !== state.oldName && state.roamNameList.includes(item.activeName)) {
      ElMessage.error('该漫游名称已存在');
    } else {
      item.name = item.activeName;
      state.bimPathFormData = { ...item };
      const api = await proxy.$api();
      const res = await api.api.bimPathRest.save.request(state.bimPathFormData);
      if(res && res.success) {
        item.pathVisible = false;
        item.isVisible = false;
        getBimPathList();
      } else {
        ElMessage.error(res.message);
      }
    } 
    
  }

  // 播放
  function play(path: bimPath, index: number) {
    path.playIconVisible = false;
    path.stopIconVisible = true;
    if(state.currPath  && state.currPath.id !== path.id) {
      state.currPath.playIconVisible = true;
      state.currPath.stopIconVisible = false;
    }
    state.currPath = path;
    if(path && path.path) {
      let pathList = [] as any[];
      if(!state.form.endIndex) {
        pathList = path.pathList;
      } else {
        if(state.form.startIndex <= state.form.endIndex) {
          pathList = path.pathList.slice(state.form.startIndex, state.form.endIndex + 1);
        } else {
          pathList = path.pathList.slice(state.form.endIndex, state.form.startIndex + 1).reverse();
        }
      }
      if(pathList.length > 0) {
        // 播放结束后回到待播放状态
        // viewer.scene.postRender.addEventListener(function () {
        //   if(cameraTrackControls.cameraKeys.length > 0) {
        //     if(cameraTrackControls.currentKey === -1) {
        //       cameraTrackControls.cameraKeys = [];
        //       path.playIconVisible = true;
        //       path.stopIconVisible = false;
        //       viewer.scene.postRender.removeEventListener();
        //     }
        //   }
        // })
        cesium.suitCim.start(pathList, true);
      }
    }
  }

  // 暂停
  function pause(path: bimPath, index: number) {
    path.playIconVisible = true;
    path.stopIconVisible = true;
    cesium.suitCim.pause()
  }

  // 结束
  function stop(path: bimPath, index: number) {
    path.playIconVisible = true;
    path.stopIconVisible = false;
    cesium.suitCim.stop();
  }

  // 视角飞到当前路径点
  function goView(path: any, idx: number, bimPath: bimPath) {
    bimPath.currIndex = bimPath.currIndex === idx ? undefined : idx;
    cesium.suitCim.flyTo({destination: path.destination, orientation: path.orientation});
  }

  // 删除单个停驻点
  function deletePath(item: any, index: number) {
    let pathList = item.pathList; // let pathList = JSON.parse(item.path);
    pathList.splice(index, 1)
    item.pathList = [...pathList]
    item.pathList.forEach((path: any, idx: number) => {
      path.name = '路径' + (idx + 1);
    })
    // item.path = JSON.stringify(pathList)
  }

  // 选择共享视口里面的查询
  function onQueryChanged() {
    state.sharedBimPathList = state.sharedBPList.filter(item => item.name.indexOf(state.query) !== -1);
  }

  // 将漫游设置为共享
  function shareBeforeChange(bimPath: bimPath) {
    state.bimPathFormData = { ...bimPath };
    state.bimPathFormData.shared = !state.bimPathFormData.shared;
    const promise: Promise<boolean> = new Promise((resolve, reject) => {
      try{
        bimPathSave(state.bimPathFormData)
          .then((response) => {
            if(response && response.success) {
              getBimPathList()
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

  // 已关联漫游列表
  async function sharedPathList() {
    const api = await proxy.$api();
    const response = await api.api.bimViewRest.sharedPathList.request({id: state.bimView.id});
    if(response && response.success) {
      response.result.forEach((item: bimPath) => {
        item.playIconVisible = true;
        item.stopIconVisible = false;
        item.pathVisible = false;
        // 插入视图名称
        if(item.bimViewId) item.bimViewName = state.bimViewObj[item.bimViewId];
        if(item.path) item.pathList = JSON.parse(item.path)
      })
      state.shareBimPathData = response.result;
      state.shareBimPathIdList = response.result.map((item: bimPath) => item.id);
    } else {
      ElMessage.error(response.message);
    }
  }

  // 共享/停止视口
  async function postShareBimPath(bimPath: bimPath, shared: boolean) {
    state.shareViewQueryParam.bimPathId = bimPath.id;
    state.shareViewQueryParam.id = state.bimView.id;
    state.shareViewQueryParam.share = shared;
    const api = await proxy.$api();
    const response = await api.api.bimViewRest.shareViewPoint.request(state.shareViewQueryParam);
    if(response && response.success) {
      await sharedPathList();
      if(shared) {
        ElMessage.success(response.message);
      } else {
        ElMessage.success("取消关联成功");
      }
      await bimPathSharedList();
    } else {
      ElMessage.error(response.message);
    }
  }

  // 获取当前视图可共享漫游列表
  async function bimPathSharedList() {
    const api = await proxy.$api();
    const response = await api.api.bimPathRest.sharedList.request(state.shareQueryParam);
    if(response && response.success) {
      // 判断哪些是已经关联了的，哪些是没关联的
      response.result.forEach((item: bimPath) => {
        // 插入视图名称
        item.bimViewName = state.bimViewObj[item.bimViewId];
        if(state.shareBimPathIdList.includes(item.id)) {
          item.isLink = true;
        } else {
          item.isLink = false;
        }
      })
      state.sharedBPList = response.result;
      state.sharedBimPathList = [...response.result];
    } else {
      ElMessage.error(response.message);
    }
  }

  // 删除
  function deleteBimPath(id: number) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async() => {
        const api = await proxy.$api();
        const res = await api.api.bimPathRest.remove.request({id: id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getBimPathList();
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

:deep(.el-popover__title) {
  font-size: 16px !important;
  font-weight: bold !important;
  color: var(--el-text-color-primary) !important;
}
:deep(.el-popover) {
  :deep(.el-form-item--default) {
    margin-top: 0;
  }
}
.bimPathContainer {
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
    &:hover { // , &:focus
      box-shadow: 0px 3px 3px 1px var(--box-shadow-button);
      border: 1px solid var(--el-color-primary);
    }
  }
  .is_click {
    box-shadow: 0px 3px 3px 1px var(--box-shadow-button);
    border: 1px solid var(--el-color-primary);
  }



  .privateContent, .shareContent {
    width: 100%;
    max-height: calc(100% - 161px);
    overflow-y: auto;
    .views {
      width: 100%;
      min-height: 100px;
      background: var(--el-bg-color);
      margin-bottom: 14px;
      padding: 15px 12px;
      box-shadow: 0px 1px 6px 1px var(--box-shadow-primary);
      border-radius: 4px;

      .contentDiv {
        cursor: pointer;
        border-radius: 5px;
        position: relative;

        .name {
          width: 100%;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          margin-right: 5px;
          label {
            margin-top: 5px;
            font-size: 14px;
            font-weight: bold;
            color: var(--el-text-color-primary);
            width: 100%;
            cursor: pointer;
          }
          .shareLable {
            width: 34px;
            height: 14px;
            background: var(--el-color-primary);
            border-radius: 4px;
            text-align: center;
            line-height: 14px;
            display: inline-block;
            position: absolute;
            right: 0;
            top: 2px;
            span {
              display: inline-block;
              transform: scale(0.7);
              color: var(--el-text-color-base);
            }
          }
        }
        .bimViewName {
          display: inline-block;
          margin-top: 5px;
          width: 100%;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
        .icons {
          width: 100%;
          margin-top: 30px;
          line-height: 24px;

          .icon {
            cursor: pointer;
            font-size: 28px;
            // color: map.get($icon-color, '');
            color:var(--icon-color-default);
          }

          .left {
            display: inline-block;
            margin-top: 5px;
            i {
              font-size: 16px;
              margin-right: 12px;
              // color: map.get($icon-color, '');
              color:var(--icon-color-default)
            }

            :deep(.el-form-item--default) {
              margin-bottom: 10px !important;
            }
            .is-active {
              color: var(--el-color-primary);
            }
          }

          .right {
            float: right;
            display: inline-block;

            img {
              margin-right: 10px;
              transform: scale(0.9);
            }
            img:last-child {
              margin-right: 0;
            }

            :deep(.el-switch) {
              position: absolute;
              right: 0;
            }
          }
        }

        .pathList {
          margin-top: 20px;

          .path {
            height: 24px;
            vertical-align:middle;
            span {
              display: inline-block;
            }
            span, .el-input-number, .icon {
              vertical-align:middle;
            }
            .el-input-number {
              margin: 0 5px 0 10px;
              width: 140px;
            }

            .icon {
              float: right;
              margin-top: 5px;
              font-size: 16px;
              // color: map.get($icon-color, '');
              color: var(--icon-color-default);
            }
            .icon-close {
              font-size: 12px;
              margin-top: 6px;
            }
            .path_click {
              color: var(--el-color-primary);
            }
          }
        }

        .footer {
          margin-left: 117px;
          margin-top: 15px;
          .el-button {
            width: 60px;
            height: 22px;
            line-height: 22px;
          }
        }

        .close {
          position: absolute;
          right: -7px;
          top: -10px;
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
      }
    }
  }

  .shareContent .name{
    // font-weight: 900;
    width: 85% !important;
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
        border-bottom: 1px solid var(--el-border-color-light);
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
            background-image: url('../../../../assets/img/cesium/roam.png');
            // background-size: cover;
            background-repeat: no-repeat;
            // background-position: 50%;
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



  

  &::-webkit-scrollbar {
    width: 0px;
    height: 0px;
  }
  &::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background: rgba(0,0,0,0.1);
  }
  &::-webkit-scrollbar-track {
    border-radius: 0;
    background: rgba(0,0,0,0);
  }

}    
</style>