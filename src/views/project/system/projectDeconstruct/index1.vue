<template>
  <Layout :title="'项目结构'" :showDiv=true>
    <template v-slot:aside>
      <Tree class="tree" :data="treeData" @nodeClick="nodeClickHandle" ref="docTree">
        <template v-slot:nodeIcon="slotProps">
              <img :src="getImgUrl(slotProps.data.type)" alt="">
        </template>
      </Tree>
    </template>
    <template v-slot:main>
      <el-card>
        <!-- <MyCard title="项目解构"> -->
        <search-bar v-model="queryParams.params" :list="searchConfig" @search="searchProject" @reset="resetSearch">
          <template #right>

          </template>
        </search-bar>
          <!-- <table-list  highlight-current-row :columns="columns" :data="projectList" :tooltip-effect="'light'" stripe
          lzay
        :load="load"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"></table-list> -->

        <table-list  
          highlight-current-row 
          @expand-change="expandChange" 
          :row-class-name="tableRowClass"  
          :columns="columns" 
          :data="projectList" 
          :rowKey="'id'" 
          class="treeTable" 
          :tooltip-effect="'light'"
          lazy
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"></table-list>    
        <!-- </MyCard> -->
      </el-card>
      <!-- 弹框 -->
      <viewpointConfig
        v-model:visible="viewpointVisible"
        :device="currDevice"
        v-if="viewpointVisible"
      />
      
    </template>
  </Layout>
  <el-dialog :title="dialog.title" :close-on-click-modal="false" draggable>
    <!-- v-model="dialog.visible" -->
    <template #header v-if="dialog.ico">
      <div class="my-header">
        <i class="icon iconfont" :class="dialog.ico"></i>
        <h4>{{ dialog.title }}</h4>
      </div>
    </template>
    <!-- <s-form
      :list="form.list"
      v-model="form.data"
      :isEdit="form.isEdit"
      :formRef="formRef"
      label-width="100px"
      label-position="top"
      requireAsteriskPosition="right"
    /> -->
    dsscs
  
    <!-- <el-form  
      v-model="form.data"
      :formRef="formRef"
      :rules="rules"
      label-width="100px"
      label-position="top"
      requireAsteriskPosition="right"
    >
      <el-form-item label="节点名称" prop="name">
        <el-input v-model="form.data.name" />
      </el-form-item>
      <el-form-item label="节点编码" prop="name">
        <el-input v-model="form.data.code" />
      </el-form-item>
      <el-form-item label="是否设施">
        <el-switch v-model="form.data.facility" />
      </el-form-item>
    </el-form> -->

    <el-form :model="formData">
      <el-form-item label="节点名称" prop="name">
        <!-- <el-input v-model="formData.name" /> -->
        11111
      </el-form-item>
    </el-form>



    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialog.visible=false">取 消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </div>
    </template>
  </el-dialog>


  <el-dialog
    :title='dialog.title'     
    :close-on-click-modal="false"
    class="viewPointDialog"
    v-model="dialog.visible"      
    draggable
  >
    <el-form
      ref="viewPointForm"
      :model="formData"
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
              v-model="formData.name"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialog.visible=false">取 消</el-button>
        <!-- <el-button type="primary" @click="saveViewPoint">保存</el-button> -->
      </div>
    </template>
  </el-dialog>

</template>
<script lang="ts">
export default {
  name: 'ProjectDeconstruct'
}
</script>
<script setup lang="ts">
import {ref,getCurrentInstance, onMounted, h, reactive, } from 'vue';
// import Layout from '@/components/Layout/index.vue';
// import Tree from '@/components/Tree/Tree.vue';
import useStore from '@/store';
import viewpointConfig from '@/views/project/components/viewpointConfig/index.vue';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types'
import {FormConfig, ProjectRoleQueryParam, FormRef, ProjectDeviceItem, ProjectStructureFormData, TreeCondition} from '@/types';
import { treeListUtil, parseTime, deepCloneArray, transformTozTreeFormat, expandChange, tableRowClass } from '@/utils';
// import { api } from '@/api/api';
import { Columns, ElMessage, ElMessageBox, FormInstance, FormRules } from 'element-plus';
import { api } from '@/api/api';
const { app } = useStore();
const { proxy }:any = getCurrentInstance();
let treeData = ref<any[]>([]);
let params = ref<api.ProjectIdDto>({
projectId: 0
});
let searchConfig = ref<FormConfig>([{
      tag: 'el-input',
      prop: 'name',
      placeholder: '名称',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'code',
      placeholder: '编码',
      maxlength: '255',
      clearable: true
    }]);
let columns = ref<TableColumnCtx>([ {
      label: '项目名称',
      prop: 'name'
    }, {
      label: '项目编码',
      prop: 'code'
    }, {
      label: '是否设施',
      prop: 'facility'
    },{
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 162,
      list: [
        {
          class: 'icon-xinzeng-tianjia',
          label: '添加',
          click(scope: any) {
            add(scope)
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            update(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          filter(scope: any) {
            return scope.row.leaf;
          },
          click(scope: any) {
            deleteProject(scope)
          }
        },
        {
          class: 'icon-yanjing02-mianxing',
          label: '查看视口',
          // filter(scope: any){
          //   return !scope.row.viewpoint
          // },
          click(scope:any) {
            // 打开视口弹框
            viewpointVisible.value = true
          }
        }

      ]
    }]);
let queryParams = ref<ProjectRoleQueryParam>(
  { 
  currPage: 0, 
  pageSize:0,
  params:{
      projectId: 0,
      name: '',
      code: '',
    }
});

let treeTableSearch = ref(
  // new TreeTableSearch({
  //   color: 'red',
  //   filterAttrs: ['name', 'code']
  // })
);

const formData = ref<any>({
  name: ''
})

let projectList = ref<TreeCondition[]>([]);

let form = ref<any>({
  list: [{
      tag: 'el-input',
      prop: 'name',
      label: '节点名称',
      span: 24,
      placeholder: '请输入',
      maxlength: '255',
      rules: [{ required: true, message: '项目名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '节点编码',
      span: 24,
      placeholder: '请输入',
      maxlength: '255',
      rules: [{ required: true, message: '项目名称不能为空'}]
    },{
      tag: 'el-switch',
      prop: 'facility',
      label: '是否为设施',
      // size: 'small',
      }
  ] as FormConfig,
  data: {} as api.Project,
  isEdit: true
});
let formRef = ref<FormRef>({});
let dialog = ref<{ title: string; visible: boolean; type: string; ico: string; }>({
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  })
const ruleFormRef = ref<FormInstance>();
interface RuleForm {
  name: string
  code: string
  facility: boolean
}
const elForm = reactive<RuleForm>({
  name: '',
  code: '',
  facility: false,
})
const rules = reactive<FormRules<RuleForm>>({
  name:[
    { required: true, message: '请输入' }
  ],
  code:[
    { required: true, message: '请输入',}
  ]
})
let viewpointVisible = ref<boolean>(false);
let currDevice = ref<ProjectDeviceItem>({
  code: '',
  deviceParentType: '',
  deviceParentTypeCode: '',
  deviceParentTypeId: 0,
  deviceType: '',
  deviceTypeId: 0,
  ex1: '',
  id: 0,
  name: '',
  project: '',
  projectId: 0,
  psn: '',
  recordCreateDate: 0,
  recordUpdateDate: 0
});

  onMounted(() => {
    if(app.projectId){
      params.value.projectId = app.projectId;    
      getProjectList();
    }
  })
  async function getProjectList() {
    const api = await proxy.$api();
    const res = await api.api.projectRest.singleTreeData.request(params.value);
    if(res && res.success) {
      treeData.value = treeListUtil(res.result);
      console.log("treeData: ",treeData.value);
      projectList.value = treeData.value[0].children;
      projectList.value.forEach(item => {
        item.parent = true;
        item.facility = false;
      });
    } else {
      if(res) ElMessage.error(res.message);
    }
  }

async function nodeClickHandle(data: any, isTreeClick?: boolean, node?: any) {
  console.log("data:",data);
  projectList.value = [data];
  console.log("projectList2: ",projectList.value);
}

  function getImgUrl(type: string) {
    const url = type === 'doc_category' ? 'file' : 'rootnode';
    return new URL(`/src/assets/img/${url}.png` , import.meta.url).href;
  }

  function searchProject() {
    const treeTableSearchObj = treeTableSearch.value.search(
      projectList.value,
      [queryParams.value.params.name,queryParams.value.params.code]
    )
  }


  function resetSearch() {
    // queryParams.value = {
    //   currPage: 0,
    //   pageSize: 0,
    //   params: {
    //     projectId: undefined,
    //     name: '',
    //     code: '',
    //   }
    // }
    // getProjectList();
  }


  function save() {
    formRef.value.validate!(async (valid: any) => {
      if(valid) {
        const api = await proxy.$api();
        const res = await api.api.structureRest.save.request(form.value.data);
        if(res && res.success) {
          ElMessage.success(res.message);
          dialog.value.visible = false;
          getProjectList();
        } else {
          // state.dialog.visible = false;
          if(res) ElMessage.error(res.message);
        }
      }
    })
  }

function add(val: any) {
  form.value.data = {};
  form.value.data.parentId = val.row.id;
  form.value.data.orgId = val.row.orgId;
  dialog.value = {
    title: '添加',
    visible: true,
    type: 'create',
    ico: 'icon-xinzeng-tianjia'
  }
}

function update(val: any) {
    form.value.data = {...val.row};
    dialog.value = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  async function deleteProject(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.structureRest.remove.request({id: val.row.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getProjectList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }
</script>

<style lang="scss" scoped>

</style>