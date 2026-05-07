<template>
  <!-- 模型树打开弹框 -->
  <el-dialog title="模型树" v-model="dialogVisible" :close-on-click-modal="false" draggable @close="close">
    <template #header>
      <div class="my-header">
        <i class="icon iconfont icon-fuzhi"></i>
        <h4>模型树</h4>
      </div>
    </template>
    <LazyTree class="tree" @loadNode="loadNode" @nodeClick="handleNodeExpand" ref="MTree">
      <template v-slot:nodeIcon="slotProps">
        <img :src="getImgUrl(slotProps.data.entity.treeLevel)" alt="">
      </template>
    </LazyTree>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="saveTreeData">保存</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'ModelTreeDialog'
}
</script>
<script setup lang="ts">
import { BimModelItem, BimModelPageResult, Project } from '@/types';
import { ElMessage } from 'element-plus';
import { computed, getCurrentInstance, onMounted, reactive, ref, watch } from 'vue';
import { sessionStorage } from '@/utils/storage'

const { proxy }: any = getCurrentInstance()

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})
const emits = defineEmits(['update:visible', 'save'])

const state = reactive({
  defaultProps: {
    label: 'name',
    isLeaf: 'leaf',
  },
  node: {} as any,
  resolve: null,
  treeData: [] as BimModelPageResult,
  project: {} as Project,
  loading: false,
  defaultExpandIds: [] as number[],
})

  const dialogVisible = computed(() => {
    return props.visible
  })

  onMounted(() => {
    state.project = sessionStorage.get('project')
  })

  //模型树根节点标识符
  function getImgUrl(type: number) {
    const url = type === 1 ? 'rootnode' : '';
    return new URL(`/src/assets/img/${url}.png` , import.meta.url).href;
  }

  // 获取模型树
  async function getModelTree() {
    state.loading = true;
    if(!sessionStorage.get('project')){
      state.treeData = []
      state.loading = false
    }else{
      const api = await proxy.$api();
      const res = await api.api.bimCategoryRest.treeData.request({type: 'project', projectId: state.project.id});
      if(res && res.success) {
        state.treeData = res.result;
        state.treeData.forEach((item: BimModelItem) => {
          item.leaf = !item.parent;
        })
        state.loading = false;
      } else {
        state.loading = false;
        if(res) ElMessage.error(res.success);
      }
    }
  }

  // 懒加载叶子节点
  async function loadNode(node: any, resolve: any) {
    if(state.project){
      if(node.level === 0) {
        state.node = node;
        state.resolve = resolve;
        state.node.childNodes = []
        await getModelTree();
        return resolve(state.treeData)    
      } else {
        const id = node.entity ? node.entity.parentId : node.data.id;
        const api = await proxy.$api();
        const res = await api.api.bimCategoryRest.treeData.request({id: id, type: '', projectId: state.project.id});
        if(res.success) {
          return resolve(res.result)
        }
      }
    }else{
      if (node.level === 0) {
        return resolve([{ name: 'region' }])
      }
      if (node.level > 1) return resolve([])
      setTimeout(() => {
        resolve(node.data.children)
      }, 500)
    }
  }

  //  树节点展开
  function handleNodeExpand(data: any) {
    // 保存当前展开的节点
    let flag = false
    state.defaultExpandIds.some(item => {
      if (item === data.id) { // 判断当前节点是否存在， 存在不做处理
        flag = true
        return
      }
    })
    if (!flag) { // 不存在则存到数组里  
      state.defaultExpandIds.push(data.id)
    }
  }

  // 保存
  function saveTreeData() {
    // 获取当前点击的树节点
    const MTreeRef = proxy.$refs.MTree.getTreeRef()
    const currNode = MTreeRef.getCurrentNode();
    emits('save', currNode)
  }

  function close() {
    emits('update:visible', false)
  }
</script>