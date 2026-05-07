<template>
  <Layout class="project-deconstruct">
<!--  <Layout :title="'项目结构'" :showDiv=true>-->
<!--    <template v-slot:aside>-->
<!--      <Tree class="tree" :data="treeData" @nodeClick="nodeClickHandle" ref="docTree">-->
<!--        <template v-slot:nodeIcon>-->
<!--              <img src="/src/assets/img/rootnode.png" alt="">-->
<!--        </template>-->
<!--      </Tree>-->
<!--    </template>-->
    <template v-slot:main>
      <el-card>
        <!-- 标题 -->
        <div class="aside-title">
          项目空间分解
        </div>
        <search-bar v-model="queryParams.params" :list="searchConfig" @search="searchProject" @reset="resetSearch">
          <template #right>
            <el-button @click="addProjectSpace()" type="primary">新增</el-button>
          </template>
        </search-bar>
        <!-- 表格 -->
        <el-table
          lazy
          border
          highlight-current-row
          :row-class-name="tableRowClass"
          @expand-change="expandChange"
          :rowKey="'Pid'"
          :data="projectList"
          ref="treeTable"
          class="treeTable"
          :tooltip-effect="'light'"
          :tree-props="{ children: 'children', hasChildren: 'parent' }"
          :load="load"
        >
          <el-table-column prop="name" label="名称">
            <template #default="scope">
              <div>
                <img v-show="scope.row.type === undefined" src="@/assets/img/rootnode.png" alt="" style='margin-right: 10px; object-fit: cover; height: 16px;'>
                <span>{{ scope.row.name }}</span>
                <el-tag class="tag_structure" v-show="scope.row.facility" effect="light" size="small">设施</el-tag>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="空间类型">
            <template #default="scope">
              <span>{{ getSpaceTypeListStr(scope.row?.structureType || '') }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="code" label="编码"></el-table-column>
          <el-table-column prop="length" label="长度"></el-table-column>
          <el-table-column prop="startMileage" label="起始里程号"></el-table-column>
          <el-table-column prop="endMileage" label="结束里程号"></el-table-column>
          
<!--          <el-table-column prop="facility" label="是否设施">-->
<!--            <template #default="scope">-->
<!--              <span>{{ scope.row.facility ? '是' : '否' }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->
          <el-table-column fixed="right" label="操作" width="240" align="center">
            <template #default="scope">
              <div class="cell el-tooltip">
                <el-tooltip
                  effect="light"
                  :content="item.label"
                  placement="top"
                  v-for="(item, index) in operateList"
                  :key="index"
                >
                  <div class="actionIcon" v-if="item.filter(scope)">
                    <i class="iconfont oper-icon" :class="item.class" @click="item.click(scope);"></i>
                  </div>
                  <div v-else></div>
                </el-tooltip>
            </div>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </template>
  </Layout>
  <!-- 添加、编辑弹框 -->
  <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable :append-to-body="false">
    <template #header v-if="dialog.ico">
      <div class="my-header">
        <i class="icon iconfont" :class="dialog.ico"></i>
        <h4>{{ dialog.title }}</h4>
        <ExtendInfoBtn v-if="dialog.type !== 'create'" :definition="app.definition" :currExampleObject="currExampleObject"/>
      </div>
    </template>
    <el-form
      :model="form"
      ref="formRef"
      :rules="rules"
      label-width="100px"
      label-position="top"
      requireAsteriskPosition="right"
    >
      <el-form-item v-if="form.structureType !== 'route'" label="父节点">
        <span>{{ parentNodeStr }}</span>
      </el-form-item>
      <el-form-item label="名称" prop="name">
        <el-input v-model="form.name" />
      </el-form-item>
<!--      <el-form-item label="空间类型" class="inline-form-item">-->
      <el-form-item label="空间类型">
        <div v-if="isStructureType" style="display: flex; width: 100%;">
          <el-select @change="changeStructureType" v-model="form.structureType" placeholder="请选择" filterable clearable>
            <el-option v-for="(item, index) in spaceTypeList.filter(item1 => item1.code !== 'route')" :key="index" :label="item.name" :value="item.code" />
          </el-select>
          <el-select @change="changeAttributeType" v-if="['direction', 'directionalSection', 'lane','section'].includes(form.structureType)" v-model="form.attribute" placeholder="请选择" filterable clearable>
            <el-option v-for="(item, index) in getAttributeList" :key="index" :label="item.name" :value="item.code" />
          </el-select>
        </div>
        <span v-else>{{ getSpaceTypeListStr(form.structureType) }}</span>
      </el-form-item>
      <el-form-item v-if="['tunnel','bridge'].includes(form.attribute)||form.structureType=='slope'" :label="getTypeLabel" prop="type">
       <el-select v-model="form.type" placeholder="请选择">
          <el-option v-for="(item, index) in getTypeArray" :key="index" :label="item.name" :value="item.code" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="['bridge'].includes(form.attribute)||form.structureType=='slope'" :label="form.structureType=='slope'?'坡度类型':'结构类型'" prop="ex1">
       <el-select v-model="form.ex1" placeholder="请选择" v-if="form.structureType=='slope'">
          <el-option v-for="(item, index) in app.dictMap['slope_grade_type']" :key="index" :label="item.name" :value="item.code" />
        </el-select>
        <el-select v-model="form.ex1" placeholder="请选择" v-else>
          <el-option v-for="(item, index) in app.dictMap['bridge_structure_type']" :key="index" :label="item.name" :value="item.code" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="['bridge'].includes(form.attribute)||form.structureType=='slope'" :label="form.attribute=='bridge'?'设计荷载':'坡度'" prop="ex2">
        <el-input v-if="form.attribute=='bridge'" v-model="form.ex2" :disabled="inputDisabled"></el-input>
        <el-input v-if="form.structureType=='slope'" v-model="form.ex2"><template #append>度</template></el-input>
      </el-form-item>
      <el-form-item v-if="['normal_road','tunnel','bridge'].includes(form.attribute)||form.structureType=='slope'" label="建设单位" prop="buildCompany">
        <el-input v-model="form.buildCompany" :disabled="inputDisabled"></el-input>
      </el-form-item>
       <el-form-item v-if="['normal_road','tunnel','bridge'].includes(form.attribute)||form.structureType=='slope'" label="运营单位" prop="operationCompany">
        <el-input v-model="form.operationCompany" :disabled="inputDisabled"></el-input>
      </el-form-item>
      <el-form-item v-if="['normal_road','tunnel','bridge'].includes(form.attribute)||form.structureType=='slope'" label="竣工日期" prop="completeDate">
        <el-date-picker
        v-model="form.completeDate"
        type="date"
        placeholder="请选择竣工日期"
        :size="size"
      />
      </el-form-item>
      <el-form-item v-if="['slope'].includes(form.structureType)" label="高度" prop="height">
        <el-input v-model="form.height">
          <template #append>m</template>
        </el-input>
      </el-form-item>
      <el-form-item label="编码" prop="code">
        <el-input v-model="form.code" :disabled="inputDisabled">
          <template #prepend>{{ parentCode }} </template>
        </el-input>
      </el-form-item>
<!--      <el-form-item label="是否设施" prop="facility">-->
<!--        <el-radio-group v-model="form.facility" class="radio-group" :disabled="radioDisabled">-->
<!--          <el-radio :label="true" size="large">是</el-radio>-->
<!--          <el-radio :label="false" size="large">否</el-radio>-->
<!--        </el-radio-group>-->
<!--      </el-form-item>-->
      <el-form-item v-if="['route', 'section', 'direction', 'directionalSection', 'slope', 'tunnel', 'bridge', 'sidewalk', 'lane'].includes(form.structureType)" label="长度" prop="length">
        <el-input v-model="form.length">
          <template #append>m</template>
        </el-input>
      </el-form-item>
      <el-form-item v-if="['lane'].includes(form.structureType)" label="宽度" prop="length">
        <el-input v-model="form.width">
          <template #append>m</template>
        </el-input>
      </el-form-item>
      <el-form-item v-if="form.structureType === 'route'" label="行政等级" prop="ex1">
        <DictSelect code="road_administrative_level" v-model="form.ex1" :multiple="false" />
      </el-form-item>
      <el-form-item v-if="form.structureType === 'route'" label="技术等级" prop="ex2">
        <DictSelect code="road_technical_level" v-model="form.ex2" :multiple="false" />
      </el-form-item>
      <el-form-item v-if="['section', 'direction', 'lane', 'directionalSection', 'slope', 'tunnel', 'bridge', 'sidewalk', 'manageRoom', 'crossPassage'].includes(form.structureType)" label="起始里程号" prop="startMileage" :class="[['directionalSection', 'slope', 'tunnel', 'bridge', 'sidewalk', 'manageRoom', 'crossPassage'].includes(form.structureType) ? 'required' : '']">
        <el-select-v2
          v-model="form.startMileage"
          filterable
          :options="mileageList"
          placeholder="请选择起始里程号"
          size="small"
          popper-class="custom-dropdown"
        />
      </el-form-item>
      <el-form-item v-if="['section', 'direction', 'lane', 'directionalSection', 'slope', 'tunnel', 'bridge', 'sidewalk', 'manageRoom', 'crossPassage'].includes(form.structureType)" label="结束里程号" prop="endMileage" :class="[['directionalSection', 'slope', 'tunnel', 'bridge', 'sidewalk', 'manageRoom', 'crossPassage'].includes(form.structureType) ? 'required' : '']">
        <el-select-v2
          v-model="form.endMileage"
          filterable
          :options="mileageList"
          placeholder="请选择结束里程号"
          size="small"
          popper-class="custom-dropdown"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialog.visible=false">取 消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </div>
    </template>
  </el-dialog>

  <!-- 视口配置 -->
  <viewpointConfig
    v-model:visible="viewpointVisible"
    :device="currFacility"
    :type="'structure'"
    v-if="viewpointVisible"
  />
</template>
<script lang="ts">
export default {
  name: 'ProjectDeconstruct'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, reactive, ref, h, computed} from 'vue'
import { api } from '@/api/api';
import {FormConfig, ProjectRoleQueryParam, FormRef, ProjectDeviceItem, TreeCondition, Project} from '@/types';
import useStore from '@/store';
import { treeListUtil, expandChange, tableRowClass } from '@/utils';
import { ElMessage, FormRules, ElMessageBox} from 'element-plus';
import type { FormInstance } from 'element-plus'
import TreeTableSearch from '@/utils/treeTableSearch';
import viewpointConfig from '@/views/project/components/viewpointConfig/index.vue';
const { proxy }:any = getCurrentInstance();
const { app } = useStore();
import DictSelect from '@/components/Bpmn/components/DictSelect.vue';
import moment from 'moment';
// 弹框类型 - 1: 新增  2: 空编辑  3: 删除
let operationType = 1
let currentProject = {} as any
let parentNodeStr = ref<string>('')
const isStructureType = ref<boolean>(false)
const spaceTypeList = app.dictMap['space_type'] || []
console.log(spaceTypeList,'space_type')
const mileageList = ref<Array<any>>([])
// 表格
const operateList = [
  {
    class: 'icon-xinzeng-tianjia',
    label: '添加',
    filter(scope: any){
      return !scope.row.facility
    },
    click(scope: any) {
      addProjectSpace(scope)
    }
  },
  {
    class: 'icon-wenbenshuru',
    label: '编辑',
    filter(scope: any){
      if(scope.row.viewpoint || !scope.row.type) return false;
      else return true;
    },
    click(scope: any) {
      updateProjectSpace(scope)
    }
  },
  {
    class: 'icon-shanchu1',
    label: '删除',
    filter(scope: any) {
      if (!scope.row.leaf || scope.row.viewpoint || !scope.row.type)
      return false;
      else return true;
    },
    click(scope: any) {
      deleteProject(scope)
    }
  },
  {
    class: 'icon-yanjing02-mianxing',
    label: '查看视口',
    filter(scope: any){
      // 暂时只给可以给设施配置视口，空间的功能看后续需求
      if(scope.row.type === "project" || !scope.row.facility) return false;
      // if(scope.row.type === "project") return false;
      else return true;
    },
    click(scope:any) {
      // 打开视口弹框
      viewpointChange(scope.row)
    }
  }
]
const getAttributeList = computed(() => {
  if (form.value.structureType === 'direction') {
    return app.dictMap['space_direction']
  } else if (form.value.structureType === 'directionalSection'||form.value.structureType === 'section') {
    return app.dictMap['directional_section']
  } else if (form.value.structureType === 'lane') {
    return app.dictMap['lane_type']
  }
  return []
})
const getTypeArray=computed(() => {
if(form.value.attribute === 'bridge'){//桥梁
  return app.dictMap['bridge_type']
}else if(form.value.attribute === 'tunnel'){//隧道
  return app.dictMap['tunnel_type']
}else if(form.value.structureType=='slope'){//边坡
  return app.dictMap['slope_type']
}
})
const getTypeLabel=computed(() => {
  if(form.value.attribute === 'bridge'){//桥梁
  return '桥梁类型'
}else if(form.value.attribute === 'tunnel'){//隧道
  return '隧道类型'
}else if(form.value.structureType=='slope'){//边坡
  return '边坡类型'
}
})
const getExtArray=computed(() => {
if(form.value.attribute === 'bridge'){//桥梁
  return app.dictMap['bridge_structure_type']
}else if(form.value.structureType=='slope'){//边坡
  return app.dictMap['slope_grade_type']
}
})
// 初始化
onMounted(() => {
  if(app.projectId){
    params.value.projectId = app.projectId;
    getProjectList();
  }
})

// 获取项目结构树
let projectList = ref<Project[]>([]);
let treeData = ref<any[]>([]);
let params = ref<api.ProjectIdDto>({
  projectId: 0
}); // 查询参数
async function getProjectList() {
  const api = await proxy.$api();
  const res = await api.api.projectRest.singleTreeData.request({...queryParams.value.params,...params.value});
  // const res = await api.api.projectRest.singleTreeData.request(params.value);
  let projectArray = [] as Array<any>
  if(res && res.success) {
    res.result.forEach(item => {
      item.parent = true;
      item.Pid = 'project' + item.id
    });
    treeData.value = treeListUtil(res.result);//平面树化为深度树
    if('children' in treeData.value[0]){
      projectArray = [treeData.value[0].children[0]];
    }else{
      projectArray = [treeData.value[0]];
    }
  } else {
    if(res) ElMessage.error(res.message);
  }
  // 过滤顶级节点
  if (projectArray.length) {
    const row = projectArray[0] || {}
    const projectId = row.type === 'structure' ? row.projectId : row.id;
    const id = row.type === 'structure' ? row.id : undefined;
    currentProject = row
    projectList.value = await getTreeData(projectId, id, row)
  }
}

//项目懒加载
async function load(row: any, treeNode: any, resolve: any) {
  let list = [] as any
  const projectId = row.type === 'structure' ? row.projectId : row.id;
  const id = row.type === 'structure' ? row.id : undefined;
  list = await getTreeData(projectId, id, row)
  resolve(row.children ? row.children.concat(list) : list)
}

// 获取结构数据
async function getTreeData(projectId: number, id?: number, parentData?: any) {
  let queryForm = {type: 'structure', projectId} as api.TreeCondition;
  id ? queryForm.id = id : 0;
  const api = await proxy.$api();
  const res = await api.api.structureRest.treeData.request(queryForm);
  if(res && res.success) {
    return res.result.map((item: { entity: any; parent: any; type: any; id: number}) => ({
      ...item.entity,
      cureType:item.entity.type,
      Pid: item.type + item.id,
      parent: item.parent,
      type: item.type,
      parentData: parentData,
      facility: Boolean(item.entity.facility)
    }));
  } else {
    if(res) ElMessage.error(res.message);
    return []
  }
}


// 更新表格的数据
function updateTable(type?: string) {
  // 判断是否是顶层节点
  if (!currentRow.value) {
    // 更新整个数据
    getProjectList()
    return
  }
  const currData = operationType === 1 ? currentRow.value : currentRow.value.parentData
  // 如果该节点下只有单条数据
  const data = proxy.$refs.treeTable.store.states.treeData.value[currData.Pid] || null
  if (!data || data && Array.isArray(data.children) && data.children.length <= (operationType === 1 ? 0 : 1)) {
    if (proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value[currData.Pid]) {
      proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value[currData.Pid] = []
    }
    if ((operationType === 1 || operationType === 3) && currData.treeLevel === 1) {
      // 更新整个数据
      getProjectList()
      return;
    }
    updateTreeNode(operationType === 2 ? currData : currData.parentData)
    return
  }
  // 更新节点
  updateTreeNode(currData)

  // /**
  //  * （1）添加第一个子节点时，更新当前节点的父节点；添加根节点时, 更新整棵树; 添加其余的子节点时，更新当前节点
  //  * （2）删除最后一个子节点时，更新当前节点的父节点的父节点; 删除根节点时, 更新整棵树; 删除其余节点时，更新当前节点的父节点
  //  * （3）编辑时, 节点为根节点时, 更新整棵树; 其余点节点更新当前节点的父节点
  //  */
  // // 当前节点为项目节点时
  // if(currentRow.value.type === undefined) {
  //   // 消除存储的当前节点下的子节点
  //   proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value[currentRow.value.id] = []
  //   // 重新加载当前节点
  //   updateTreeNode(currentRow.value)
  // } else {
  //   // 空间、设施
  //   // 编辑
  //   if(dialog.value.type === 'update') {
  //     updateTreeNode(currentRow.value.parentData)
  //     return
  //   }
  //   // 删除
  //   if(type === 'delete') {
  //     let data = currentRow.value.parentData   // 更新当前节点的父节点
  //     // 判断是否是最后一个节点, 并且父节点不是项目节点
  //     if(currentRow.value.parentData.type && proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value[currentRow.value.parentData.id].length === 1) {
  //       // 更新当前节点的父节点的父节点
  //       proxy.$refs.treeTable.store.states.lazyTreeNodeMap.value[currentRow.value.parentData?.id] = []
  //       data = currentRow.value.parentData.parentData;
  //     }
  //     updateTreeNode(data)
  //     return
  //   }
  //   // 添加
  //   if(dialog.value.type === 'create' && !type) {
  //     // // 判断是否是第一个节点     更新当前节点的父节点 / 更新当前节点
  //     // updateTreeNode(currentRow.value.leaf ? currentRow.value.parentData : currentRow.value)
  //     return
  //   }
  // }
}

// 更新树节点
function updateTreeNode(data: any) {
  proxy.$refs.treeTable.store.states.treeData.value[data.Pid].loaded = false;
  proxy.$refs.treeTable.store.loadOrToggle(data);
}

// 树节点点击
async function nodeClickHandle(data: any, isTreeClick?: boolean, node?: any) {
  projectList.value = [data];
}

// 表单
let form = ref<api.Structure>({facility: false});
let formRef = ref<FormInstance>();
let radioDisabled = ref<boolean>(false) // 是否设施 控制是否可编辑
let inputDisabled = ref<boolean>(false) // 编码 控制是否可编辑
interface RuleForm {
  name: string
  code: string
  facility: boolean,
  startMileage: string,
  endMileage: string,
}
const rules = reactive<FormRules<RuleForm>>({
  name:[{ required: true, message: '请输入' }],
  code:[{ required: true, message: '请输入' }],
  startMileage: [{
    message: '请选择',
    trigger: 'change',
    required: ['directionalSection', 'slope', 'tunnel', 'bridge', 'sidewalk', 'manageRoom', 'crossPassage'].includes(form.value.structureType as any),
    validator: (rule: any, value: any, callback: any) => {
      if (['directionalSection', 'slope', 'tunnel', 'bridge', 'sidewalk', 'manageRoom', 'crossPassage'].includes(form.value.structureType as any)) {
        if (!value) {
          callback(new Error("请选择起始里程号"))
        } else {
          callback()
        }
      } else {
        callback()
      }
    },
  }],
  endMileage: [{
    message: '请选择',
    trigger: 'change',
    required: ['directionalSection', 'slope', 'tunnel', 'bridge', 'sidewalk', 'manageRoom', 'crossPassage'].includes(form.value.structureType as any),
    validator: (rule: any, value: any, callback: any) => {
      if (['directionalSection', 'slope', 'tunnel', 'bridge', 'sidewalk', 'manageRoom', 'crossPassage'].includes(form.value.structureType as any)) {
        if (!value) {
          callback(new Error("请选择结束里程号"))
        } else {
          callback()
        }
      } else {
        callback()
      }
    },
  }],
})
let dialog = ref<{ title: string; visible: boolean; type: string; ico: string; }>({
  title: '添加',
  visible: false,
  type: 'create',
  ico: ''
})


// 添加
let currentRow = ref<any>(null)
let parentCode = ref<string>('')
function add(val: any) {
  form.value = {facility: false};
  currentRow.value = val.row;
  parentCode.value = val.row.code + '_';
  if(val.row.location) {
    form.value.projectId = val.row.id;
  }else if (val.row.type === "structure") {
    form.value.projectId = val.row.projectId;
    form.value.parentId = val.row.id;
  }
  radioDisabled.value = inputDisabled.value = false;
  dialog.value = {
    title: '添加',
    visible: true,
    type: 'create',
    ico: 'icon-xinzeng-tianjia'
  }
}

// 保存
function save() {
  form.value.name = form.value.name?.replace(/\s+/g, '') // 去掉名称中的空格
  form.value.code = form.value.code?.replace(/\s+/g, '') // 去掉编码中的空格
  if(!formRef.value) return
  formRef.value.validate(async (valid: any) => {
    if(valid) {
      const { startMileage, endMileage, structureType } = form.value
      const index1 = mileageList.value.findIndex(item => item.mileage === startMileage)
      const index2 = mileageList.value.findIndex(item => item.mileage === endMileage)
      let startMileageValue, endMileageValue
      if(startMileage){
        startMileageValue = mileageList.value.find(item => item.value === startMileage).businessValue
      }
      if(endMileage){
        endMileageValue = mileageList.value.find(item => item.value === endMileage).businessValue
      }
      if (index1 !== -1 && index2 !== -1 && index1 >= index2 && !['manageRoom', 'crossPassage'].includes(structureType as any)) {
        ElMessage.error("结束里程号必须大于起始里程号")
        return
      }
      const api = await proxy.$api();
      const res = await api.api.structureRest.save.request({
        ...form.value,
        completeDate:moment(form.value.completeDate).format('YYYY-MM-DD'),
        code: parentCode.value + form.value.code,
        startMileageValue,
        endMileageValue
      });
      if(res && res.success) {
        ElMessage.success(res.message);
        dialog.value.visible = false;
        updateTable();
      } else {
        if(res) ElMessage.error(res.message);
        dialog.value.visible = false;
      }
  }})
}

// 编辑
let currExampleObject = ref<any>({})
function update(val: any) {
  parentCode.value = val.row.parentData?.code ? val.row.parentData?.code + '_' : '';
  form.value = currExampleObject.value = {...val.row};
  currentRow.value = val.row;
  form.value.code =  form.value.code?.replace(parentCode.value, '');//加上可以和表单绑定，输入内容后就不会标红
  radioDisabled.value = inputDisabled.value = !val.row.leaf;
  dialog.value = {
    title: '编辑',
    visible: true,
    type: "update",
    ico: 'icon-wenbenshuru'
  }
}

// 删除
async function deleteProject(val: any) {
  operationType = 3
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async () => {
      currentRow.value = val.row;
      const api = await proxy.$api();
      const res = await api.api.structureRest.remove.request({id: val.row.id});
      if(res && res.success) {
        ElMessage.success(res.message);
        updateTable('delete');
      } else {
        ElMessage.error(res.message);
      }
    })
}

// 视口配置
let viewpointVisible = ref<boolean>(false);
let currFacility = ref<any>({});
function viewpointChange(val: any) {
  viewpointVisible.value = true
  console.log("val: ", val)
  currFacility.value = val
}

// 查询
let queryParams = ref<ProjectRoleQueryParam>({
  currPage: 0,
  pageSize: 0,
  params: {
    projectId: 0,
    name: '',
    code: '',
  }
});
let treeTableSearch = ref(
  new TreeTableSearch({
    color: 'red',
    filterAttrs: ['name', 'code']
  })
);
let searchConfig = ref<FormConfig>([
  {
//   tag: 'el-input',
//   prop: 'name',
//   placeholder: '名称',
//   maxlength: '255',
//   clearable: true
// },{
  tag: 'el-input',
  prop: 'code',
  placeholder: '编码',
  maxlength: '255',
  clearable: true
}]);
function searchProject() {
  // const treeTableSearchObj = treeTableSearch.value.search(
  //   projectList.value,
  //   [queryParams.value.params.name,queryParams.value.params.code]
  // )
  getProjectList();
  //  console.log(queryParams.value.params,111);
}

// 重置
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

const getSpaceTypeListStr = code => {
  const temp = spaceTypeList.find(item => item.code === code)
  if (temp) {
    return temp.name
  } else {
    return ''
  }
}

const changeStructureType = () => {
  form.value.startMileage = ''
  form.value.endMileage = ''
  form.value["attribute"] = ''
  form.value["type"] = ''
  form.value["length"] = ''
  form.value.ex1 = ''
  form.value.ex2 = ''
}
const changeAttributeType =()=> {
  form.value["type"] = ''
  form.value["buildCompany"] = ''
  form.value["operationCompany"] = ''
  form.value["completeDate"] = ''
  form.value["ex1"] = ''
  form.value["ex2"] = ''
}
const addProjectSpace = row => {
  form.value = {}
  operationType = 1
  if (!row) {
    isStructureType.value = false
    currentRow.value = null
    form.value.structureType = 'route'
  } else {
    isStructureType.value = true
    currentRow.value = row?.row
    parentNodeStr.value = row?.row?.name || ''
    form.value.parentId = row?.row?.id || undefined
    getMileageList(row?.row?.id)
  }
  form.value.projectId = currentProject.id
  dialog.value = {
    title: '添加',
    visible: true,
    type: 'create',
    ico: 'icon-xinzeng-tianjia'
  }
}

const updateProjectSpace = row => {
  operationType = 2
  if (row?.row?.treeLevel === 1) {
    currentRow.value = null
    isStructureType.value = false
  } else {
    isStructureType.value = row?.row?.structureType !== 'route'
    currentRow.value = row?.row
    changeStructureType()
    parentNodeStr.value = row?.row?.parentData?.name || ''
    getMileageList(row?.row?.id)
  }
  form.value = currExampleObject.value = { ...row?.row };
  form.value.type=form.value.cureType
  dialog.value = {
    title: '编辑',
    visible: true,
    type: 'update',
    ico: 'icon-wenbenshuru'
  }
}

// const getMileageList = async (mileageType?: string) => {
//   mileageList.value = []
//   const api = await proxy.$api()
//   api.api.trafficMileageRest.list.request({
//     currPage: 1,
//     pageSize: 99999,
//     params: {
//       // mileageType
//       structureId: 1
//     }
//   }).then(res => {
//     if (res && res.result && Array.isArray(res.result.list)) {
//       mileageList.value = (res.result.list || []).map(item =>  ({label: item.mileage, value: item.mileage, businessValue: item.mileageValue}))
//     }
//   })
// }
const getMileageList = async (structureId:number) => {
  mileageList.value = []
  const api = await proxy.$api()
  api.api.trafficStructureRest.findTrafficMileage.request({
    structureId: structureId||1,
    projectId: app.projectId
  }).then(res => {
    if (res && res.result && Array.isArray(res.result)) {
      mileageList.value =(res.result || []).map(item =>  ({label: item.mileage, value: item.mileage, businessValue: item.mileageValue}))
    }
  })
}
const changeStartMileage = () => {
  if (['manageRoom', 'crossPassage'].includes(form.value.structureType as any)) {
    form.value.endMileage = form.value.startMileage
  }
}
</script>
<style lang="scss" scoped>
.project-deconstruct {
  :deep(.el-aside) {
    display: none;
  }
}
.required {
  :deep(label) {
    position: relative;
    &::after {
      content: "*";
      color: #ff6363;
      margin-left: 3px;
      position: absolute;
      top: -3px;
    }
  }
}
:deep(.inline-form-item) {
  display: flex;
  align-items: center;
  .el-form-item__label {
    margin-bottom: 0 !important;
  }
}
.aside-title {
  font-size: 16px;
  font-weight: 400;
  color: var(--el-text-color-primary);
  letter-spacing: 0.8px;
  margin-bottom: 20px;
}
.radio-group .el-radio {
  margin-right: 170px;
}

:deep(.el-aside) {
  overflow: hidden;
}

.treeTable {
  // overflow-x: hidden;
  max-height: calc(100% - 150px);
  :deep(.el-table__body-wrapper) {
    color: var(--el-text-color-placeholder);
    // max-height: calc(100% - 200px);
    // height: 200px;
    overflow-y: auto;
    overflow-x: hidden;
  }

  :deep(.el-scrollbar) {
    height: 63vh;
  }

  .tag_structure {
    background-color: var(--el-bg-color-hover);
    border-color: var(--el-bg-color-hover);
    font-size: 14px;
    font-weight: 400;
    color: var(--el-color-primary);
    margin-left: 10px;
  }
}

:deep(.el-select--small .el-select__wrapper){
  line-height: 32px;
  min-height: 32px;
}

.actionIcon{
  margin-right: 16px;
  cursor: pointer;
}
</style>
