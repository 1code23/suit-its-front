<template>
  <div class="app-container projectOrgDiv">
    <el-row>
      <el-card class="leftCard mxCard box-border">
        <div class="title card-header">
          <span class="titleSpan">项目结构</span>
        </div>
        <el-tree
          :data="treeData"
          :props="defaultProps"
          default-expand-all
          @node-click="handleNodeClick"
          :expand-on-click-node="false"
          v-loading="loading"
          class="tree"
        >
          <template #default="{ node, data }">
            <span class="custom-tree-node">
              <!-- <span :title="node.label">
                <span
                  style="margin-right: 10px"
                  class="iconfont icon-xiangmu"
                  v-if="!data.projectId"
                ></span>
                <span style="margin-right: 10px" class="iconfont icon-map-site-full" v-else></span> -->
                <img v-if="node.level === 1" src="../../../../assets/img/rootnode.png" alt="" style="width: 16px;">
                <span :title="node.label" class="label">{{ node.label }}</span>
              <!-- </span> -->
              <!-- 将 position: absolute;改为position: relative; 解决 展开扩展图标飘的问题-->
              <span
                v-if="!data.projectId"
                class="iconfont icon-xinzeng-tianjia"
                title="添加"
                @click.stop="() => appendOrg(data)"
              ></span>
              <span
                v-if="data.projectId"
                class="iconfont icon-wenbenshuru"
                title="修改"
                @click="() => updateOrg(data)"
              ></span>
              <span
                v-if="data.projectId"
                class="iconfont icon-shanchu1"
                title="删除"
                @click.stop="() => removeOrg(data)"
              ></span>
            </span>
          </template>
        </el-tree>
      </el-card>
      <el-card class="rightCard mxCard box-border">
        <div class="title card-header">
          <span class="titleSpan">项目组织</span>
          <div class="img">
            <span class="tips">提示</span>
            <span class="prompt">请先在左侧树中点击新增按钮</span>
          </div>
          <!-- <el-button class="baocun" type="text" @click="save">保存</el-button> -->
        </div>
        <div class="rightForm">
          <el-form
            :inline="true"
            :model="form.data"
            ref="projectOrgFormRef"
            :rules="form.rules"
            requireAsteriskPosition="right"
            class="demo-form-inline">
            <el-form-item label="组织" prop="orgId">
              <el-tree-select v-model="form.data.orgId" :data="orgList" check-strictly="true" class="projectItem" placeholder="请选择组织" :render-after-expand="false"/>
            </el-form-item>
            <el-form-item label="组织类型" prop="type">
              <el-select v-model="form.data.type" class="projectItem" placeholder="请选择组织类型">
                <el-option
                  v-for="item in typeList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="组织名称" prop="name">
              <el-input v-model="form.data.name" class="projectItem" placeholder="请输入组织名称" maxlength="30" />
            </el-form-item>
            <el-form-item label="简称" prop="nickName">
              <el-input v-model="form.data.nickName" class="projectItem" maxlength="30" />
            </el-form-item>
            <el-form-item>
              <el-button class="baocun" type="primary" @click="save">保存</el-button>
            </el-form-item>
          </el-form>
          <!-- <el-button class="baocun" type="primary" @click="save">保存</el-button> -->
        </div>
        <UserList :projectId="form.data.projectId" v-model:userList="form.data.users" :projectOrgId="form.data.orgId"/>
      </el-card>
    </el-row>
  </div>
</template>
<script lang="ts">
export default {
  name: 'ProjectOrg'
}
</script>
<script setup lang="ts">
import { onMounted, getCurrentInstance, reactive, toRefs, ref, computed } from 'vue'
import { sessionStorage } from '@/utils/storage'
import { ElMessage, ElMessageBox } from 'element-plus';
import { getNameByCode, listToTree, treeListUtil } from '@/utils';
import { FormConfig, FormRef, Project, ProjectOrgResult } from '@/types';
import UserList from './userList.vue';
import useStore from '@/store';

const { proxy }:any = getCurrentInstance();
const { app } = useStore();

const state = reactive({
  project: {} as Project,
  treeData: [] as Array<any>,
  defaultProps: {
    children: 'children',
    label: 'name'
  },
  form: {
    // data: {} as api.ProjectOrgSaveDto,
    data: {} as ProjectOrgResult,
    isEdit: true,
    rules: {
      orgId:{ required: true, message: '请选择组织' },
      type:{ required: true, message: '请选择组织类型' },
      name: { required: true, message: '请填写组织名称'}
    }
  },
  formRef: {} as FormRef,
  projectOrgId: null,
  loading: false,
  typeList: app.dictMap['project_org_type'].map((i: any) => ({ label: i.name, value: i.code })),
  treeList: [] as any[],
  orgList: []
})

const {
  project,
  treeData,
  defaultProps,
  form,
  formRef,
  projectOrgId,
  loading,
  typeList,
  treeList,
  orgList
} = toRefs(state)

  // 初始化
  onMounted(() => {
    state.project = sessionStorage.get('project');
    getProjectTree();
    getOrgList();
  })

  // 获取项目组织列表
  async function getProjectOrgList() {
    const api = await proxy.$api();
    const res = await api.api.projectOrgRest.projectOrgList.request();
  }

  // 获取组织
  async function getOrgList() {
    const api = await proxy.$api();
    const res = await api.api.orgRest.list.request({ projectId: state.project.id});
    if(res && res.success) {
      res.result.forEach((item: any) => {
        item.pid = item.parentId,
        item.value = item.id,
        item.label = item.name
      });
      state.orgList = listToTree(res.result as any);
    }
  }

  // 获取项目结构
  async function getProjectTree() {
    state.loading = true
    const api = await proxy.$api();
    const res = await api.api.projectOrgRest.treeData.request({ projectId: state.project.id});
    if(res && res.success) {
      // 解析
      const temp: any[] = [];
      res.result.forEach((item: any, index: number) => {
        item.realId = item.id
        item.id = 'projectId#' + item.id
        if (item.parentId) {
          item.parentId = 'projectId#' + item.parentId
        }

        temp.push(item)
        if (item.orgs && item.orgs.length > 0) {
          item.orgs.forEach((org: any, innerIndex: number) => {
            org.name = `${org.name}(${getNameByCode(
              org.type,
              'project_org_type'
            )})`
            // org.parentId = org.projectId
            org.parentId = item.id
            org.realId = org.id
            org.id = 'orgId#' + org.id
            temp.push(org)
          })
        }
      })
      // 组装参数
      state.treeData = treeListUtil(temp)
      state.loading = false
    } else {
      ElMessage.error(res.message);
    }
  }

  // 点击树
  function handleNodeClick(data: any) {
    if (data.projectId) {
      updateOrg(data);
    }
  }

  // 获取项目组织详细信息
  async function getProjectOrgDetail(data: any) {
    state.projectOrgId = data.realId;
    const api = await proxy.$api();
    const res = await api.api.projectOrgRest.detail.request({projectId: state.project.id, projectOrgId: data.realId});
    if(res && res.success) {
      if(res.result.users) {
        res.result.users.forEach((item: any) => {
          const ids = ref([])
          const names = ref([])
          if(item.roles && item.roles.length > 0) {
            ids.value = item.roles.map((itm: any) => itm.id)
            names.value = item.roles.map((itm: any) => itm.name)
          }
          item.roleNames = names.value
          item.roleIds = ids.value
        })
        state.form.data = {...res.result}
      } else {
        state.form.data.roleIds = []
        state.form.data = {...res.result}
      }
    } else {
      ElMessage.error(res.message);
    }
  }

  // 添加组织
  function appendOrg(data: any) {
    state.form.data.projectId = data.realId;
    state.form.data.orgId = '';
    state.form.data.type = '';
    state.form.data.name = '';
    state.form.data.nickName = '';
    state.form.data.users = [];
    state.form.data.id = undefined;
  }

  // 编辑组织
  function updateOrg(data: any) {
    getProjectOrgDetail(data)
  }

  // 删除组织
  function removeOrg(data: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.projectOrgRest.remove.request({ id: data.realId});
        if(res && res.success) {
          ElMessage.success(res.message);
          getProjectTree();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 保存项目组织
  const projectOrgFormRef = ref();
  function save() {
    projectOrgFormRef.value.validate(async (valid: any) => {
      if(valid) {
        if(!state.form.data.projectId || state.form.data.projectId === undefined) {
          ElMessage.error('请先在左侧树中点击新增按钮')
          return false
        }
        if(state.form.data.users && state.form.data.users.length > 0) {
          state.form.data.roleIds = state.form.data.users.map((item: any) => item.roleIds)
        } else {
          state.form.data.roleIds = []
        }
        const api = await proxy.$api();
        const res = await api.api.projectOrgRest.save.request(state.form.data);
        if(res && res.success) {
          ElMessage.success(res.message);
          state.form.data.orgId = '';
          state.form.data.type = '';
          state.form.data.users = [];
          state.form.data.roleIds = [];
          state.form.data.name = '';
          state.form.data.nickName = '';
          getProjectTree();
        } else {
          ElMessage.error(res.message);
        }
      }
    })
  }
</script>
<style lang="scss" scoped>
//@use 'sass:map';
//@use '@/styles/variables.module.scss' as *;
//@use '@/styles/elementVar.scss' as *;

.projectOrgDiv {
  background-color: var(--el-bg-color-list);
  padding: 0;

  .el-tree-node {
    overflow: hidden;
  }

  .el-tree-node > .el-tree-node__children {
    overflow: inherit !important;
  }

  .el-row {
    display: flex;
    height: calc(100vh - 100px);
    // border-top: 1px solid #D7DBE5;
    box-sizing: border-box;
    box-shadow: inset 0px 5px 10px -7px var(--box-shadow-tab);
    .leftCard {
      width: calc(100% * 320 / 1690);
      overflow: hidden;
      position: relative;
      transition: 0s;
      background-color: transparent;
      box-shadow: none;
      border: none;
      // 滚动条样式修改
      .tree {
        overflow: auto;
        height: calc(100% - 70px);
        :deep(.el-tree-node__label) {
          width: 100%;
        }
        .custom-tree-node {
          width: 62%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          display: block;
          img {
            margin: 0 8px -2px 0;
          }

          & > span.iconfont {
            font-size: 16px;
            position: absolute;
            top: 0;
            right: 14px;
            line-height: 43px;
            // color: var(--el-icon-color);
            color:var(--icon-color-default);
          }

          .icon-wenbenshuru {
            right: 40px !important;
          }
        }
      }
      :deep(.el-tree-node > .el-tree-node__children) {
        overflow: visible;
      }
      :deep(.el-tree-node__content) {
        position: relative;
      }
    }

    .rightCard {
      flex: 2;
      box-shadow: inset 0px 5px 10px -7px var(--box-shadow-tab);
      border-radius: 0;
      border: none;
      .rightForm {
        width: 100%;
        height: 78px;
        display: flex;
        // justify-content: center;
        align-items: center;
        margin-bottom: 18px;
        border: 1px solid var(--el-border-color-lighter);
        background-color: var(--el-bg-color-input);
      .demo-form-inline {
        // margin: 0 calc(100vw * 4 / 1920);
        margin: 0 11px;
        :deep(.el-form-item) {
          margin: 0;
          margin-left: 10px;
          .el-form-item__label {
            line-height: 32px !important;
          }
          .el-input__inner {
            height: 30px;
            // height: 26px;
            line-height: 32px !important;
            // line-height: 28px;
          }
          .el-input__wrapper.is-focus, .el-input__wrapper.hover {
            border: 1px solid var(--el-color-primary);
            box-shadow: 0px 0px 4px 1px var(--el-color-primary-light-3);
          }
          .el-input.el-input--default.el-input--suffix.is-focus {
            .el-input__wrapper.is-focus {
              border: none;
            }
            border-radius: 4px;
            box-shadow: 0px 0px 4px 1px var(--el-color-primary-light-3);
          }
        }
        .baocun {
          width: calc(100vw * 80 / 1920);
          float: right;
          padding: 3px 0;
          // border: none;
        }
      }
      .projectItem {
        width: calc(100vw * 215 / 1920) !important;
        margin-right: 8px;
        :deep(.el-input) {
          width: calc(100vw * 215 / 1920) !important;
        }
      }
      }
      .btnDiv {
        display: flex;
        justify-content: right;
        width: 100%;
        margin: 5px 0px;
      }
    }

    .mxCard {
      .title {
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        .img {
          width: 240px;
          height: 21px;
          background: no-repeat url(../../../../assets/img/prompt.png);
          background-size: 100% 100%;
          position: relative;
          font-size: 18px;
          font-weight: 400;
          .tips {
            position: absolute;
            left: 28px;
            font-size: 12px;
            font-weight: bold;
            color: var(--el-text-color-base);
            line-height: 20px;
          }
          .prompt {
            position: absolute;
            right: 8px;
            font-size: 12px;
            color: var(--el-color-error);
            line-height: 21px;
        }
        }
        .titleSpan {
          border-left: 4px solid var(--el-color-primary);
          padding-left: 8px;
          line-height: 20px;
          display: inline-block;
          font-size: 18px;
          font-weight: 700;
          margin-right: 15px;
        }
      }
    }
  }
}
</style>
