<template>
  <div class="attrContainer">
    <!-- <label class="titleLabel">属性</label>
    <label class="noLabel" v-if="data.length < 1">未获取到属性信息</label>  -->
    <div class="attribute">
      <div class="attr" v-for="item in attr" :key="item.id" @click="switchtab(item.id)" :class="{attrbg: item.id === attrId}">
        <img :src="item.active ? item.activeSrc : item.inactiveSrc" alt="" style="height:24px;">
      </div>
    </div>
    <el-divider class="divider"/>
    <div class="attrname">
      <span>{{ attr.filter(item => item.id === attrId)[0].name}}</span>
      <span v-if="modelId">({{ modelId }})</span>
      <span v-else>(未选中任何模型)</span>
    </div>
    <div class="attrlist" v-if="modelId">
      <div v-for="(item, index) in data" :key="index" class="attrTree">
        <!-- <div class="ico" > -->
          <i class="iconfont icon-yousanjiao" @click="appear(index)" ref="arrow"></i>
        <!-- </div> -->
        <div class="title" ref="title">{{ item[0] }}</div>
        <div ref="child" class="child">
          <div v-for="(itm, idx) in item[1]" :key="idx" class="atrritem">
            <label class="labelname">{{ idx }}</label>
            <div class="attrvalue">{{ itm }}</div>
            <!-- <div v-if="item[0] === '常规' && idx.toString() === '名称'" style="margin-top: 15px">
              <label class="labelname">二维码</label>
              <div class="attrvalue">
                <VueQr :margin="5" :size="113" :text="item[1]['ID']"></VueQr>
              </div>
            </div> -->
          </div>
        </div>
        <el-divider class="divider"/>
      </div>
      <div v-if="attrId === 3">
        <!-- todo: 看下按钮权限这里 -->
        <el-button type="primary" v-buttonPrivilege="'P_bimReduce'" v-if="canReduce" @click="optimize">减面</el-button>
        <el-button type="primary" v-if="isReduced" @click="view">查看</el-button>
        <el-button type="primary" v-if="isReduced" v-buttonPrivilege="'P_bimunreduced'" @click="unOptimize">撤销减面</el-button>
      </div>
    </div>
  </div>
  <gltf-compare :visible = gltfvisible :oldUrl="oldUrl" :url="url" @close="closeviewer"></gltf-compare>
  <el-dialog v-model="isOptimizeVisible"
      title="减面"
      append-to-body
      draggable>
      <el-form
        ref="reductionFormRef"
        :rules="state.rules"
        :model="reductionForm"
        requireAsteriskPosition="right"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="参数" prop="arguments">
              <el-select-v2
                v-model="reductionForm.arguments"
                filterable
                placeholder="请选择减面参数"
                :options="argsList"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="isOptimizeVisible = false">取消</el-button>
          <el-button type="primary" @click="startReuction">减面</el-button>
        </div>
      </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'Attribute'
}
</script>
<script setup lang="ts">
import useStore from '@/store';
import { getCurrentInstance, onMounted, reactive, ref, toRefs, watch } from 'vue'
import { getSimpleModelInfo, getFamilyTypePropertyInfo, getModelReductionInfo, getReduceStatus } from '@/api/system/bimFolder';
import { ReductionInfo } from './reduction';
import { Project, RedctionArg } from '@/types';
import { ElMessageBox, ElMessage } from 'element-plus';
import { sessionStorage } from '@/utils/storage'
const { proxy }: any = getCurrentInstance();


const tabs = { 
  typeActive: new URL('../../../../assets/img/typeattr.png', import.meta.url).href,
  typeInactive: new URL('../../../../assets/img/typeattr1.png', import.meta.url).href,
  instanceActive: new URL('../../../../assets/img/instanceattr1.png', import.meta.url).href,
  instanceInactive: new URL('../../../../assets/img/instanceattr.png', import.meta.url).href,
  optimizeActive: new URL('../../../../assets/img/optimizeattr1.png', import.meta.url).href,
  optimizeInactive: new URL('../../../../assets/img/optimizeattr.png', import.meta.url).href,
}
const { bim, app } = useStore();
let bimrunProjectId: number;
const props = defineProps({
  type: {
    type: String,
    default: ''
  }
})
const state = reactive({
  data: [] as any[],
  modelId: 0,
  select: false,
  // 模型预览时的tab
  tabsWithoutOverview: [
    { id: 1, name: '实例属性', activeSrc: tabs['typeActive'], inactiveSrc: tabs['typeInactive'], active: true },
    { id: 2, name: '类型属性', activeSrc: tabs['instanceActive'], inactiveSrc: tabs['instanceInactive'], active: false },
  ],
  // 非模型预览时的tab
  attr:[
    { id: 1, name: '实例属性', activeSrc: tabs['typeActive'], inactiveSrc: tabs['typeInactive'], active: true},
    { id: 2, name: '类型属性', activeSrc: tabs['instanceActive'], inactiveSrc: tabs['instanceInactive'], active: false},
    { id: 3, name: '减   面', activeSrc: tabs['optimizeActive'], inactiveSrc: tabs['optimizeInactive'], active: false},
  ],
  attrId: 1,
  oldUrl: '',
  url: '',
  gltfvisible: false,
  reductionInfos: new ReductionInfo(),
  // 是否已减面
  isReduced: false,
  canReduce: false,
  // 是否打开减面弹框
  isOptimizeVisible: false,
  reductionForm: {arguments: '-xod -sx 1 -f'} as RedctionArg,
  rules: {
    arguments: [{ required: true, message: '请选择减面参数', trigger: 'change' }]
    },
  argsList: [
    {
      label: '一般模型',
      value: '-xod -sx 1 -f'
    },
    {
      label: '长模型',
      value: '-xod -sx 0.1 -v 10000'
    },
  ],
  project: {} as Project,
  infoTimer: null as any
})
const {
  data,
  modelId,
  select,
  attr,
  attrId,
  oldUrl,
  url,
  gltfvisible,
  reductionInfos,
  isReduced,
  canReduce,
  isOptimizeVisible,
  reductionForm,
  argsList,
  tabsWithoutOverview,
  infoTimer

} = toRefs(state)

watch(
  () => bim.currentSelectModelId,
  async (newVal) => {
    if (!newVal) {
      state.select = false
      state.data = []
    } else { 
      state.modelId = newVal.id
      state.select = newVal.select
    }
    if(state.select === false) {
      state.modelId = 0
    }
    if(state.modelId) {
      switch(state.attrId) {
      case 1:
        await getSimpleModelInfos()
      break;
      case 2:
        await getFamilyTypePropertyInfos()
      break;
      case 3:
        await getModelReductionInfos()
      break;
    }
    }
  },
  {
    immediate: true,
    deep: true
  }
)

onMounted(() => {
  if (props.type !== 'overview') { 
    attr.value = tabsWithoutOverview.value
  }
  state.modelId = bim.currentSelectModelId.id || 0
  bimrunProjectId = sessionStorage.get('bimProjectId')
  state.project = sessionStorage.get('project');
})

// 获取类型属性
async function getSimpleModelInfos() {
  getSimpleModelInfo(state.modelId)
    .then((res) => {
      state.data = Object.entries(res)
      sort(state.data)
    })
    .catch((error) => {
      console.log("error: ", error);
    })
}

// 获取实列属性
async function getFamilyTypePropertyInfos() {
  getFamilyTypePropertyInfo(state.modelId)
    .then((res) => {
      state.data = Object.entries(res)
      sort(state.data)
    })
    .catch((error) => {
      console.log("error: ", error);
    })
}
async function getModelReductionInfos() {
  const res: any = await getModelReductionInfo(state.modelId)
  if (!res) return;
  reductionInfos.value = new ReductionInfo(res)
  // 由于之前的接口是跨项目减面，导致有遗留数据，因此此处多加一个辅助判断reduceOglPath以确定确实进行了减面
  const { reductionStatus, presentsInfo, reduceOglPath } = reductionInfos.value
  const presentsInfoObj = JSON.parse(JSON.stringify(presentsInfo))
  if ((reductionStatus === 1) || (reductionStatus === 2)) {
    canReduce.value = false
  } else { 
    canReduce.value = true
  }
  if ((reductionStatus === 1) && reduceOglPath) {
    isReduced.value = true
    state.data = Object.entries(presentsInfoObj)
    sort(state.data, '基本信息')
  } else {
    isReduced.value = false
    for(let i in presentsInfoObj) {
      if (i === '基本信息') {
        state.data = Object.entries({[i]: presentsInfoObj[i]})
      }
    }
  }
}

// 切换
function switchtab(val: any) {
  if (state.attrId !== val) {
    state.data = []
  }
  state.attrId = val
  state.attr.map(it => {
    if (it.id === val) {
      it.active = true
    } else { 
      it.active = false
    }
  })
  if(state.modelId) {
    switch(val) {
      case 1:
      getSimpleModelInfos()
      break;
      case 2:
      getFamilyTypePropertyInfos()
      break;
      case 3:
      getModelReductionInfos()
      break;
    }
  }
}

// 排序
function sort(list: any, firstStr = '常规') {
  let o = [] as any[]
  list.forEach((item: any, index: number) => {
    if(item[0] === firstStr) {
      o = item
      list.splice(index, 1)
      return;
    }
  });
  list.unshift(o)
  state.data = list
  console.log(state.data)
}
// 减面
async function optimize() {
  const res: any = await getReduceStatus({ projectId: bimrunProjectId, reduceId: state.modelId })
  if (res && (res.reduceStatus === -1)) {
    ElMessage.warning('正在减面中，请稍后操作');
    return
  }
  isOptimizeVisible.value = true
}
async function startReuction() {
  try {
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.reduceByModels.request({ projectId: state.project.id, sceneModelIds: [state.modelId], arguments: reductionForm.value.arguments })
    isOptimizeVisible.value = false
    canReduce.value = false
    ElMessage.success('减面指令已发送')

    if ((res.result === 0) || !res.success) {
      ElMessage.error('减面失败')
      canReduce.value = true
      return
    }
    if (infoTimer.value) { 
      clearTimeout(infoTimer.value)
      infoTimer.value = 0
    }
    infoTimer.value = setTimeout(async() => { 
      await getModelReductionInfos()
    }, 1000)
  } catch {
    console.log('减面时不做任何提示，因为减面操作可能还在排队')
  }
}
// 取消减面
async function unOptimize() {
  const res: any = await getReduceStatus({ projectId: bimrunProjectId, reduceId: state.modelId })
  if (res && (res.reduceStatus === -1)) {
    ElMessage.warning('正在减面中，请稍后操作');
    return
  }
  ElMessageBox.confirm('确认撤销减面?', '撤销减面', {
      confirmButtonText: '撤销减面',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'reductionWarning',
    })
      .then(async() => {
        // const res = await clearReduce(bimrunProjectId, 5, true, state.modelId.toString());
        const api = await proxy.$api();
        const res = await api.api.bimTransRest.clearReduce.request({ projectId: state.project.id, reduceIds: [state.modelId], reduceType: 5, force: true });
        if (res && res.success && res.result) {
          await getModelReductionInfos()
          ElMessage.success(res.message);
        } else {
          ElMessage.error('撤销减面失败');
        }
      })
}
// 查看
async function view() {
  const res: any = await getReduceStatus({ projectId: bimrunProjectId, reduceId: state.modelId })
  if (res && (res.reduceStatus === -1)) {
    ElMessage.warning('正在减面中，请稍后操作');
    return
  }
  if (!(reductionInfos.value.oglPath && reductionInfos.value.reduceOglPath)) {
    ElMessage.warning('需要减面前、后的ogl路径');
    return
  }
  gltfvisible.value = true
  oldUrl.value = `${app.bimServerUrl}/bim${reductionInfos.value.oglPath}`;
  url.value =  `${app.bimServerUrl}/bim${reductionInfos.value.reduceOglPath}`;
  // oldUrl.value = 'http://bimrun.com/bim/resource//294270853/geometry/ogl/f65197b1-6537-4cbe-8329-b35d4ad2f59b.ogl';
  // url.value = 'http://bimrun.com/bim/resource//294270853/geometry/ogl/f65197b1-6537-4cbe-8329-b35d4ad2f59b.ogl';
}

function closeviewer() { 
  gltfvisible.value = false
  oldUrl.value = ''
  url.value = ''
}

const arrow = ref()
const child = ref()
const title = ref()
function appear(val: any) {
  if(child.value[val].style.display === 'none') {
    child.value[val].style.display = 'block'
    arrow.value[val].style.transform = 'rotateZ(45deg)'
    // arrow.value[val].style.transformOrigin = 'center'
    arrow.value[val].style.color = '#1890FF'
    title.value[val].style.color = '#1890FF'
    
  } else {
    child.value[val].style.display = 'none'
    arrow.value[val].style.transform = 'rotateZ(0deg)'
    arrow.value[val].style.color = '#000000'
    title.value[val].style.color = '#000000'
  }
  
}
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.attrContainer {
  height: 100%;
  margin: 16px 20px;
  .titleLabel {
    color: var(--el-color-primary);
    font-size: 20px;
    margin: 10px;
    display: inline-block;
  }

  .noLabel {
    display: block;
    margin-left: 10px;
  }
  .attribute {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    .attr {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 46px;
      height: 46px;
      // background: var(--el-color-primary);
      border-radius: 4px 4px 4px 4px;
      opacity: 1;
      cursor: pointer;
    }
    .attrbg{
      background: var(--el-color-primary);
    }
  }
  .divider {
    height: 1px;
    background: var(--el-bg-color-base);
    opacity: 1;
    margin: 0;
  }
  .attrname {
    font-size: 14px;
    font-weight: bold;
    color: var(--el-text-color-primary);
    margin: 15px 0 5px;
    
  }
  .attrlist {
    width: 100%;
    height: calc(100% - 132px);;
    overflow: auto;
  }
  .attrTree {
    width: 100%;
    // .ico {
    //   display: inline-block;
    //   width: 25px;
    //   height: 25px;
    //   color: var(--el-color-primary);
    //   transform: rotateZ(45deg);
      i {
      display: inline-block;
      vertical-align: text-bottom;
      font-size: 16px;
      transform: rotateZ(45deg);
      color: var(--el-color-primary);
    // }
    }
    .title {
      display: inline-block;
      font-size: 14px;
      font-weight: 400;
      color: var(--el-color-primary);
      margin: 15px 0;
    }
    .child {
      margin-left: 26px;
      .atrritem {
        width: 100%;
        // height: 50px;
        margin-bottom: 15px;
          .labelname {
          display: inline-block;
          width: 36%;
          font-size: 14px;
          font-weight: 400;
          color: var(--el-text-color-primary);
          margin-right: 10px;
          word-wrap: break-word;
        }
        .attrvalue {
          display: inline-block;
          width: 60%;
          font-size: 14px;
          font-weight: 400;
          color: var(--el-text-color-secondary);
          vertical-align: top;
          word-wrap: break-word;
        }
      }
    }
  }
  .attrTree:last-child {
    .divider {
      display: none;
    }
  }
} 
</style>