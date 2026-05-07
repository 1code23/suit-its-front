<template>
  <div class="app-container">
    <MyCard title="规则编排">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getRuleChainList" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addRule">
              添加
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :data="ruleChainList" :columns="columns" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
      <!-- 分页 -->
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
    </MyCard>

    <!-- 规则编排添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" class="el-dialog_two">
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <div class="content">
        <s-form 
          :list="formList"
          v-model="formData"
          :formRef="formRef"
          label-width="100px"
          label-position="top"
          requireAsteriskPosition="right"
        />
        <!-- 规则脚本列表 -->
        <div class="ruleScriptList">
          <span>节点列表</span>
          <div class="scriptList">
            <div class='scriptType' v-for="(i, index) in ruleNodeList" :key="index">
              <div> {{index}}</div>
              <div class="script" v-for="(item, index) in i" :key="index">
                <div class="top">
                  <span class="icon iconfont" :class="dialog.ico"></span>
                  <span>{{ item.code }}</span>
                  <span>[{{ item.name }}]</span>
                  <span v-if="item.language">{{ '<' +item.language+ '>' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="saveRuleChain">保存</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'RuleChain'
}
</script>
<script setup lang="ts">
import { api } from '@/api/api';
import useStore from '@/store';
import { Dialog, FormConfig, FormRef, RuleChain, RuleChainQueryParam, paginationObject } from '@/types';
import { ElMessage, ElMessageBox, ElRadio, ElRadioGroup } from 'element-plus';
import { getCurrentInstance, h, onMounted, ref } from 'vue';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();

  onMounted(() => {
    // 暂时注释，查询接口报错
    getRuleChainList();
    getRuleNodeList();
  })

  const searchConfig = [{
    tag: 'el-input',
    prop: 'name',
    placeholder: '角色名称',
    maxlength: "30",
    clearable: true
  }]

  let queryParams = ref<RuleChainQueryParam>({
    currPage: 1,
    pageSize: 10,
    params: {
      name: ''
    }
  })

  const columns = [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    }, 
    {
      prop: 'name',
      label: '编排名称'
    }, 
    {
      prop: 'code',
      label: '编排编码'
    }, 
    {
      prop: 'expression',
      label: '编排表达式'
    }, 
    {
      prop: 'enabled',
      label: '是否生效',
      render(scope: any) {
        return h('span', {}, scope.row.enabled ? '生效' : '不生效')
      }
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 162,
      list: [
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateRule(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteRuleChain(scope.row.id)
          }
        }
      ]
    }
  ]
  let loading = ref<boolean>(false);
  let total = ref<number>(0);
  let pageSizes: [10, 15, 50, 100];
  let ruleChainList = ref<Array<RuleChain>>([]);
  // 查询
  async function getRuleChainList() {
    loading.value = true;
    queryParams.value.params.projectId = app.projectId
    if(!queryParams.value.params.name) delete queryParams.value.params.name
    const api = await proxy.$api();
    const res = await api.api.ruleengineRest.ruleChainList.request(queryParams.value);
    if(res && res.success) {
      ruleChainList.value = res.result.list;
      total.value = res.result.total;
      loading.value = false;
    } else {
      loading.value = false;
      ElMessage.error(res.message);
    }
  }

  // 分页
  function currentChange(val: paginationObject) {
    queryParams.value.currPage = val.page;
    queryParams.value.pageSize = val.limit;
    getRuleChainList();
  }

  // 获取节点列表
  let ruleNodeList = ref<any>({ })
  async function getRuleNodeList() {
    const api = await proxy.$api();
    const res = await api.api.ruleengineRest.ruleNodeList.request({});
    if(res && res.success) {
      res.result.forEach((item:any)=>{
        if(ruleNodeList.value[item.type]) {
          ruleNodeList.value[item.type].push(item); 
        } else {
          ruleNodeList.value[item.type] = [item]; 
        }
      })
    } else {
      ElMessage.error(res.message);
    }
  }

  // 添加
  const options = [
    {label: '生效', value: true},
    {label: '不生效', value: false}
  ]
  const formList = [
    {
      tag: 'el-input', 
      prop: 'name', 
      label: '名称',
      span: 24,
      placeholder: '请输入名称',
      maxlength: '255',
      rules: [{ required: true, message: '请填写名称'}]
    }, {
      tag: 'el-input', 
      prop: 'code', 
      label: '编码',
      span: 24,
      placeholder: '请输入编码',
      maxlength: '255',
      rules: [{ required: true, message: '请填写编码'}]
    }, {
      tag: 'el-input',
      prop: 'expression',
      label: '表达式',
      span: 24,
      placeholder: '请输入表达式',
      maxlength: '255',
      rules: [{ required: true, message: '请填写表达式'}]
    }, {
      prop: 'enabled',
      label: '是否生效',
      span: 24,
      render(scope: any) {
        return h(ElRadioGroup, {
          modelValue: formData.value.enabled,
          onChange: (value: any) => {
            formData.value.enabled = value
          }
        }, () => {
          return options.map((item, index) => {
            return h(ElRadio,{
              label: item.label,
              value: item.value
            })
          })
        })
      }
    }, {
      tag: 'el-input',
      prop: 'remark',
      label: '备注',
      span: 24,
      placeholder: '请输入备注',
      maxlength: '255',
      type: 'textarea'
    }
  ] as FormConfig;
  let dialog = ref<Dialog>({
    title: '添加',
    visible: false,
    ico: 'icon-tianjia1',
    type: 'create'
  })
  let formData = ref<api.RuleChain>({
    projectId: app.projectId
  });
  let formRef = ref<FormRef>({});
  function addRule() {
    formData.value = {
      projectId: app.projectId
    }
    dialog.value = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
  }

  // 保存
  let saveLoading = ref<boolean>(false);
  function saveRuleChain() {
    formRef.value.validate?.(async(valid: boolean) => {
      if(valid) {
        saveLoading.value = true;
        const api = await proxy.$api();
        const res = await api.api.ruleengineRest.saveRuleChain.request(formData.value);
        if(res && res.success) {
          saveLoading.value = false;
          dialog.value.visible = false;
          ElMessage.success(res.message);
          getRuleChainList();
        } else {
          saveLoading.value = false;
          ElMessage.error(res.message);
        }
      }
    })
  }

  // 编辑
  function updateRule(val: any) {
    formData.value = {...val.row};
    dialog.value = {
      title: '编辑',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    }
  }

  // 删除
  function deleteRuleChain(id: number) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.ruleengineRest.deleteRuleChain.request({id: id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getRuleChainList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 重置
  function resetSearch() {
    queryParams.value = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: ''
      }
    }
    getRuleChainList();
  }

</script>
<style lang="scss" scoped>
.content {
  display: flex;
  .el-form {
    width: 470px;

    :deep(.el-col:nth-child(2) .el-form-item--default) {
      margin-top: 30px !important;
    }

  }
  .ruleScriptList {
    width: 420px;
    height: 517px;

    & > span {
      font-size: 14px;
      font-family: Source Han Sans CN-Regular;
      color: var(--el-text-color-secondary);
    }  

    .scriptList {
      width: 100%;
      height: 495px;
      max-height: 495px;
      overflow-y: auto;
      border: 1px solid var(--el-border-color);
      border-radius: 4px;
      margin-top: 14px;
      padding: 12px;
      .scriptType {
        font-weight: 700;
        margin-bottom: 10px;
          .script {
            background: var(--el-bg-color-input);
            border-radius: 5px;
            font-size: 14px;
            margin: 5px 0;
            padding: 5px 2px;
            font-family: Source Han Sans CN-Regular;

            .top {
              color: var(--el-text-color-primary);
              & > span {
               font-weight: 400;
               margin-left: 10px;
              }
            }

            .bottom {
              color: var(--el-text-color-placeholder);
            }
        }
      }
    }
  }
}
</style>