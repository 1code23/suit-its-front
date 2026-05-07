<template>
  <div>
    <Layout :title="'系统资源'">
      <template v-slot:aside>
        <Select @onQuery="onQueryChanged" class="select" :isShowDivider="false" :placeholder="'请输入资源名称'">
          <template v-slot:content>
            <el-button class="add" v-show="!isProject" @click="add('definition')">添加</el-button>
            <Tree :data="treeData" :loading="treeLoading" @nodeClick="nodeClickHandle" class="resource-tree">
              <template v-slot:detail="slotProps">
                <!-- 编辑 -->
                <i class="icon iconfont icon-wenbenshuru" v-show="!isProject" @click="edit('definition', slotProps.data)"></i>
                <!-- 删除 -->
                <i class="icon iconfont icon-shanchu1" v-show="!isProject" @click="deleteDefinition(slotProps.data)"></i>
              </template>
            </Tree>
          </template>
        </Select>
      </template>
      <template v-slot:main>
        <MyCard title="扩展字段">
          <!-- 搜索 -->
          <!-- <search-bar v-model="queryTableExtParams" :list="searchConfig" @search="tableExtList" @reset="resetSearch">
            <template #right> -->
              <div class="add-btn">
                <el-button type="primary" @click="add('tableExt')">
                  添加
                </el-button>
              </div>
            <!-- </template>
          </search-bar> -->
          <!-- 表格 -->
          <table-list  
            highlight-current-row 
            :data="tableData" 
            :columns="columns" 
            :loading="loading" 
            class="tableExt" 
            :tooltip-effect="'light'" 
            stripe />
        </MyCard>
      </template>
    </Layout>
    <!-- 添加资源弹框   添加扩展字段弹框 -->
    <el-dialog v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <s-form 
        v-if="formType === 'definition'"
        :list="definitionFormList"
        v-model="definitionForm"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      <s-form 
        v-else
        :list="tableExtFormList"
        v-model="tableExtForm"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Resource'
}
</script>
<script setup lang="ts">
import useStore from '@/store';
import { ElMessage, ElMessageBox, ElRadio, ElRadioGroup, ElTooltip } from 'element-plus';
import { computed, getCurrentInstance, h, onMounted, ref } from 'vue';
import {TableColumnsCtx} from "@suit/components-front/packages/Table/src/types";
import { api } from '@/api/api';
import { Dialog, FormConfig, FormItemConfig, FormRef } from '@/types';
import { getNameByCode } from '@/utils';

const { proxy }: any = getCurrentInstance();
const { app } = useStore();

  onMounted(() => {
    definitionList();
  })

  // 判断是系统级还是项目级
  const isProject = computed(() => {
    return app.projectId
  })

  let formType = ref<string>('definition');
  let dialog = ref<Dialog>({
    title: '添加',
    visible: false,
    ico: 'icon-tianjia1',
    type: 'create'
  })

  function isShowBtn(scope: any) {
    return !isProject.value || isProject.value && scope.row.projectId
  }

  //#region  系统资源相关功能
  // 获取系统资源列表
  let treeLoading = ref<boolean>(false);
  let treeData = ref<Array<api.AssetDefinition>>([]);
  let queryDefinition = {} as api.AssetDefinition;
  async function definitionList() {
    treeLoading.value = true;
    const api = await proxy.$api();
    const res = await api.api.assetRest.definitionList.request(queryDefinition);
    if(res && res.success) {
      treeLoading.value = false;
      let definitionMap = {}
      treeData.value = res.result;
      res.result.forEach((item: api.AssetDefinition) => {
        if(item.code) definitionMap[item.code] = item;
      })
      app.setDefinitionMapData(definitionMap);
    } else {
      treeLoading.value = false;
      ElMessage.error(res.message);
    }
  }

  // 模糊查询
  function onQueryChanged(query: string) {
    queryDefinition.name = query;
    definitionList();
  }

  // 添加系统资源  
  const definitionFormList = computed(() => {
    let list = [{
      tag: 'el-input',
      prop: 'name',
      label: '资源名称',
      span: 24,
      placeholder: '请输入资源名称',
      maxlength: '255',
      rules: [{ required: true, message: '请填写资源名称'}]
    }] as FormConfig;
    const codeFormItem = {
      tag: 'el-input',
      prop: 'code',
      label: '数据表名称',
      span: 24,
      placeholder: '请输入数据表名称',
      maxlength: '255',
      rules: [{ required: true, message: '请填写数据表名称'}]
    } as FormItemConfig
    return dialog.value.type === 'create' ? list.concat(codeFormItem) : list
  })
  
  // 删除系统资源
  async function deleteDefinition(data: api.AssetDefinition) {
    ElMessageBox.confirm('删除资源时将彻底删除资源的扩展字段，是否确认删除?', '警告', {
      customClass: 'warning',
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.assetRest.deleteDefinition.request({id: data.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          definitionList();
        } else {
          ElMessage.error(res.message);
        }
      })
      .catch(() => {})
  }

  // 点击树节点
  function nodeClickHandle(data: any, isTreeClick?: boolean, node?: any) {
    queryTableExtParams.value.tableName = data.code;
    tableExtList();
  }

  //#endregion


  //#region  扩展字段相关功能
  let loading = ref<boolean>(false);
  const columns = [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    { label: '名称', prop: 'name' },
    { label: '类型', prop: 'dataType', filter: getNameByCode, filterParams: ['data_type'] },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 195,
      list: [{
          class: 'icon-wenbenshuru',
          label: '编辑',
          filter: isShowBtn,
          click(scope: any) {
            edit('tableExt', scope.row)
          }
        },{
          class: 'icon-shanchu1',
          label: '删除',
          filter: isShowBtn,
          click(scope: any) {
            deleteTableExt(scope.row.id)
          }
        }]
    }] as TableColumnsCtx;
  const searchConfig = [{
      tag: 'el-input',
      prop: 'name',
      placeholder: '名称',
      maxlength: '255',
      clearable: true
    }, {
      tag: 's-select',
      prop: 'dataType',
      placeholder: '请选择类型',
      options: app.dictMap['data_type'].map((i: any) => ({ label: i.name, value: i.code})),
      checkStrictly: true,
      clearable: true
    }] as FormConfig
  // 编码和类型都不可以编辑
  const tableExtFormList = computed(() => {
    const addList = [{tag: 'el-input', prop: 'name', label: '字段名称'}]
    const codeList = [{tag: 'el-input', prop: 'code', label: '字段编码'}]
    const keyList = dialog.value.type === 'create' ? addList.concat(codeList) : addList
    let list: FormConfig = keyList.map((item) => {
      return {
        ...item,
        span: 24,
        placeholder: '请输入' + item.label,
        maxlength: '255',
        rules: [{ required: true, message: '请填写'  + item.label}]
      }
    })
    const dataType = {
      tag: 's-select',
      prop: 'dataType',
      label: '类型',
      span: 24,
      placeholder: '请选择类型',
      options: app.dictMap['data_type'].map((i: any) => ({ label: i.name, value: i.code})),
      rules: [{ required: true, message: '请选择类型'}],
      onChange: dataTypeChange
    }
    const tableName = {
      tag: 's-select',
      prop: 'assetCode',
      label: '关联实体',
      span: 24,
      placeholder: '请选择关联实体',
      options: treeData.value.map((i: any) => ({ label: i.name, value: i.code})),
      rules: [{ required: true, message: '请选择关联实体'}]
    }
    let formList = dialog.value.type === 'create' ? list.concat(dataType) : list
    return isShowAssetSelect.value ? formList.concat(tableName) : formList
  })

  // 当数据类型改变时
  let isShowAssetSelect = ref<boolean>(false)
  function dataTypeChange(value: string) {
    isShowAssetSelect.value = value === 'String:AssetLink'
  }

  // 查询扩展字段
  let queryTableExtParams = ref<api.TableExt>({
    projectId: app.projectId,
    tableName: ''
  });
  const tableData = ref<Array<api.TableExt>>([]);
  async function tableExtList() {
    loading.value = true;
    const api = await proxy.$api();
    const res = await api.api.assetRest.tableExtList.request(queryTableExtParams.value);
    if(res && res.success) {
      tableData.value = res.result;
      loading.value = false;
    } else {
      loading.value = false;
      ElMessage.error(res.message);
    }
  }

  // 重置查询
  function resetSearch() {
    queryTableExtParams.value.name = '';
    queryTableExtParams.value.dataType = '';
    tableExtList()
  }

  // 删除扩展字段
  let tableExtRemoveParams = ref<api.TableExtRemoveDto>({
    id: 0,
    projectId: app.projectId,
    removeRecord: false
  })
  const radioList = [
    {value: false, label: '仅字段', content: '仅删除字段名称，字段已赋的值将不会被删除，若执行该操作，该字段将变为对象的实例属性信息。'},
    {value: true, label: '彻底删除', content: '若执行该操作，该字段及字段已赋的值将全部删除。'}
  ]
  async function deleteTableExt(id: number) {
    tableExtRemoveParams.value.id = id;
    ElMessageBox.confirm('', '删除', {
      customClass: 'info tableExt_delete',
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      message: ()  => h(ElRadioGroup, {
        modelValue: tableExtRemoveParams.value.removeRecord,
        onChange: (value: any) => {
          tableExtRemoveParams.value.removeRecord = value
        },
      }, () => {
        return radioList.map((item) => {
          return h(ElRadio, { label: item.value}, () => h('div', {}, [
            h('span', {}, item.label),
            h(ElTooltip, { 
                content: item.content,
                effect: "light"
              }, 
              () => h('i', { 
                class: 'iconfont icon-a-zu23327',
                style: { marginLeft: '25px', color: '#409EFF' }
              })
            )
          ]))
        })
      })
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.assetRest.deleteTableExt.request(tableExtRemoveParams.value);
        if(res && res.success) {
          ElMessage.success(res.message);
          tableExtList();
        } else {
          ElMessage.error(res.message);
        }
      })
      .catch(() => {})
  }
  //#endregion

  let tableExtForm = ref<api.TableExt>({
    projectId: app.projectId
  })  // 扩展字段
  let definitionForm = ref<api.AssetDefinition>({}); // 系统资源
  // 添加   
  function add(formT: string) {
    formType.value = formT;
    dialog.value = {
      title: '添加',
      visible: true,
      ico: 'icon-tianjia1',
      type: 'create'
    }
    formT === 'definition' 
      ? definitionForm.value = {} 
      : tableExtForm.value = {
        projectId: app.projectId,
        tableName: queryTableExtParams.value.tableName
      }
  }

  // 编辑
  function edit(formT: string, data: api.TableExt | api.AssetDefinition) {
    formType.value = formT;
    formT === 'definition' ? definitionForm.value = data : tableExtForm.value = data;
    dialog.value = {
      title: '编辑',
      visible: true,
      ico: 'icon-wenbenshuru',
      type: 'update'
    }
  }

  // 保存扩展字段
  async function saveTableExt() {
    const api = await proxy.$api();
    const res = await api.api.assetRest.saveTableExt.request(tableExtForm.value);
    if(res && res.success) {
      ElMessage.success(res.message);
      tableExtList();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 根据编码获取接口判断该编码是否存在项目级【目前没有接口，等童加完接口补上】
  async function isProjectByCode(code: string) {
    if(dialog.value.type === 'create') {
      ElMessageBox.confirm('检测到该字段已在项目中存在，是否确定添加到系统级范围?', '警告', {
        customClass: 'info',
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(async () => {
          await saveTableExt();
        })
        .catch(() => {
          dialog.value.visible = false;
        })
    } else {
      await saveTableExt();
    }
  }

  // 保存系统资源
  async function saveDefinition() {
    saveLoading.value = true;
    const api = await proxy.$api();
    const res = await api.api.assetRest.saveDefinition.request(definitionForm.value) 
    if(res && res.success) {
      ElMessage.success(res.message);
      definitionList();
    } else {
      ElMessage.error(res.message);
    }
  }

  // 保存
  let formRef = ref<FormRef>({});
  let saveLoading = ref<boolean>(false);
  function save() {
    formRef.value.validate?.(async (valid: boolean) => {
      if(valid) {
        saveLoading.value = true;
        const api = await proxy.$api();
        const res = formType.value === 'definition' 
          ? await api.api.assetRest.saveDefinition.request(definitionForm.value) 
          : await api.api.assetRest.saveTableExt.request(tableExtForm.value)
        if(res && res.success) {
          ElMessage.success(res.message);
          formType.value === 'definition' ? definitionList() : tableExtList();
        } else {
          ElMessage.error(res.message);
        }
        // 暂时注释
        // formType.value === 'definition' ? await saveDefinition() : await isProjectByCode();
        saveLoading.value = false;
        dialog.value.visible = false;
      }
    })
  }

</script>
<style lang="scss" scoped>
// 左侧
.el-aside {
  .aside_container {
    .select_Div {
      :deep(.input) {
        margin-bottom: 12px;
      }
      // 添加
      .add {
        width: 99%;
        height: 32px;
        background: var(--el-color-primary);
        margin: 0 0 20px 0;
        color: var(--el-text-color-base);
      }
      // 树
      :deep(.resource-tree) {
        max-height: calc(100% - 90px);
        overflow-y: auto;
        .el-tree-node {
          .el-tree-node__content {
            & > .el-tree-node__expand-icon {
              padding: 0;
              margin-left: 0;
            }

            .nodeCtx {
              width: 70%;
            }

            .icon-wenbenshuru {
              margin-right: 5%;
            }
          }
        }
      }
    }
  }
}

// 右侧
:deep(.el-main) {
  .mxCard {
    height: calc(100vh - 140px);

    .el-card__body {
      .table {
        padding-bottom: 0;
        padding-top: 6px;
      }

      // 调整表格高度
      & > div:nth-child(3) {
        height: calc(100% - 90px) !important;
      }
    }

    .add-btn {
      height: 32px;
      float: right;
    }
  }
}
</style>