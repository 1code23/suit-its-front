<template>
  <MyCard class="app-container operation-control-config" title="">
    <div class="card-header">
      <div @click="router.back()" class="left-content">
        <img width="20" height="20" src="@/assets/icons/icon-back.svg" alt="" />
        <span>预案配置</span>
      </div>
    </div>

    <div class="card-content">
      <div class="left-content">
        <div class="nav-title">
          <div @click="changeNavIndex(0)" :class="[currentNavIndex === 0 ? 'active' : '']">事件分类</div>
          <div @click="changeNavIndex(1)" :class="[currentNavIndex === 1 ? 'active' : '']">附加因素</div>
        </div>

        <el-input v-model="treeSearchValue" :placeholder="currentNavIndex === 0 ? '预案名称' : '附加因素'" class="search-input">
          <template #suffix>
            <i class="el-icon el-input__icon" style="cursor: pointer" @click="searchTree">
              <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                <path fill="currentColor" d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704z"></path>
              </svg>
            </i>
          </template>
        </el-input>

        <el-tree ref="treeRef" v-if="currentNavIndex === 0" class="tree" lazy :load="loadNode" :data="treeList[currentNavIndex]" :filter-node-method="filterNode" @node-click="handleNodeClick" :props="{isLeaf: 'leaf'}" />
        <el-tree ref="treeRef" v-else-if="currentNavIndex === 1" class="tree" :data="treeList[currentNavIndex]" :filter-node-method="filterNode" @node-click="handleNodeClick" :props="{isLeaf: 'leaf'}" />
      </div>

      <div class="right-content">
        <div style="text-align: right; margin-bottom: 20px;">
          <el-button v-if="currentNavIndex === 0" @click="copyEventPlan" type="primary" style="width: auto !important;">一键复制其它预案</el-button>
        </div>

        <div class="table-header">
          <div class="header-item" style="width: 68px;">序号</div>
          <div class="header-item" style="width: 110px;">策略大类</div>
          <div class="header-item" style="width: 150px;">策略小类</div>
          <div class="header-item" style="width: 150px;">限定条件</div>
          <div class="header-item" style="width: 120px;">明细</div>
          <div class="header-item" style="width: 200px;">策略名称</div>
          <div class="header-item" style="width: 150px;">内容</div>
          <div class="header-item" style="width: 100px;">执行时限</div>
          <div class="header-item" style="width: 100px;">审批流</div>
          <div class="header-item" style="width: 100px;">操作</div>
        </div>

        <div v-if="currNode" class="table-body">
          <div v-for="(item, index) in eventList" :key="index" class="body-item">
            <div class="item-top">
              <div>
                <img src="./imgs/icon-1.png" alt="..." />
                <span>{{ item.label }}</span>
              </div>
              <el-button @click="addTactics(item.value)" type="primary">新增策略</el-button>
            </div>

            <div v-for="(item, index) in tableData[item.value]" :key="index" class="item-row">
              <div class="col-item" style="width: 68px;">{{ index + 1 }}</div>
              <div class="col-item" style="width: 110px;">{{ item.strategyParentCategoryName || '' }}</div>
              <div class="col-item" style="width: 150px;">{{ item.strategyCategoryName || '' }}</div>
              <div class="col-item" style="width: 150px;">
                <div v-if="item.useRule" class="label-list">
                  <div v-for="(item1, index1) in item.labelList" :key="index1" :style="{background: colors[index1 % 5]}" class="label-item">{{ item1 }}</div>
                </div>
                <span v-else>无限定条件</span>
              </div>
              <div class="col-item" style="width: 120px;">
                <Search v-if="item.useRule" @click.stop="changeFloatDescState($event, item, true)" style="width: 14px; height: 14px; cursor: pointer; color: #878787;" />
                <span v-else>---</span>
              </div>
              <div class="col-item" style="width: 200px;">{{ item.name || '' }}</div>
              <div class="col-item" style="width: 150px;">{{ item.content }}</div>
              <div class="col-item" style="width: 100px;">{{ item.timeLimit ? item.timeLimit + '分钟' : '---' }}</div>
              <div class="col-item" style="width: 100px;">{{ true ? '无' : 'xxxxx' }}</div>
              <div class="col-item" style="width: 100px;">
                <svg @click.stop="changeMenuState($event, item, true)" t="1732515188368" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4284" width="14" height="14"><path d="M512 0a113.778 113.778 0 0 0-113.778 113.778A113.778 113.778 0 0 0 512 227.556a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 0zM398.222 910.222A113.778 113.778 0 0 0 512 1024a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 796.444a113.778 113.778 0 0 0-113.778 113.778z m0-398.222A113.778 113.778 0 0 0 512 625.778 113.778 113.778 0 0 0 625.778 512 113.778 113.778 0 0 0 512 398.222 113.778 113.778 0 0 0 398.222 512z" p-id="4285" fill="#696969"></path></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </MyCard>

  <div ref="menuListRef" class="menu-list" :style="{display: isShowMenu ? 'initial' : 'none'}">
    <div v-for="(item, index) in menuList" :key="index" :style="{color: item.color || 'inherit'}" @click="handleClickMenuItem(item)" class="menu-item">{{ item.name }}</div>
  </div>

  <div ref="floatDescRef" class="float-desc" :style="{display: isFloatDesc ? 'initial' : 'none'}">
    <template v-if="currRow && currRow.descList">
      <div v-for="(item, index) in currRow.descList" :key="index" class="desc-item">
        <div class="label">{{ item.label }}</div>
        <div class="tag-list" :style="{flexDirection: item.isSpecial ? 'column' : ''}">
          <div v-for="(item1, index1) in item.labels" :key="index1" :class="item.color">{{ item1 }}</div>
        </div>
      </div>
    </template>
<!--    <div class="desc-item">-->
<!--      <div class="label">边坡</div>-->
<!--      <div class="tag-text-list">-->
<!--        <div v-for="(item, index) in 3" :key="index" class="tag-text-item">-->
<!--          <div class="yellow">态势参数</div>-->
<!--          <span>大于50</span>-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->
  </div>

  <el-drawer v-model="drawer" :title="isUpdate ? '配置策略' : '策略详情'" direction="rtl" :before-close="handleClose" :append-to-body="false" class="operation-control-config-drawer">
    <el-form ref="ruleFormRef" :model="configForm" :rules="rules" label-width="auto">
      <el-form-item label="策略分类" prop="tacticsClass">
        <div v-if="isUpdate" style="display: flex; align-items: center;">
          <el-select @change="changePolicyClass" v-model="configForm.strategyParentCategoryId" placeholder="策略大类" style="width: 136px !important; margin-right: 10px;">
            <el-option v-for="(item, index) in policyClassList" :key="index" :label="item.label" :value="item.value" />
          </el-select>
          <el-select @change="changePolicySubclass" v-model="configForm.strategyCategoryId" placeholder="策略小类" style="width: 136px !important;">
            <el-option v-for="(item, index) in policySubclassList" :key="index" :label="item.label" :value="item.value" />
          </el-select>
        </div>
        <div v-else>{{ configForm.strategyParentCategoryName }} - {{ configForm.strategyCategoryName }}</div>
      </el-form-item>
      <el-form-item label="限定条件" prop="useRule">
        <el-segmented v-if="isUpdate" v-model="configForm.useRule" :options="['无限定条件', '有限定条件']" />
        <div v-else>{{ configForm.useRule }}</div>
      </el-form-item>
      <template v-if="configForm.useRule === '有限定条件'">
        <el-form-item label="选择限定条件" prop="conditions">
          <el-checkbox-group v-if="isUpdate" v-model="configForm.ruleForm.conditions">
            <el-checkbox v-for="(item, index) in limitedConditionList" :key="index" :value="item.value">{{ item.label }}</el-checkbox>
          </el-checkbox-group>
          <div v-else style="display: flex; align-items: center; gap: 4px;">
            <el-tag v-for="(item, index) in configForm.ruleForm.conditionsStr" :key="index" type="primary" effect="dark" size="small">{{ item }}</el-tag>
          </div>
        </el-form-item>
        <el-form-item v-if="configForm.ruleForm.conditions.includes('occupied_lane')" label="占用车道" prop="lane" class="bg-form-item">
          <template v-if="isUpdate">
            <el-check-tag @click="configForm.ruleForm.lane[index] = !configForm.ruleForm.lane[index]" v-for="(item, index) in laneList" :key="index" :checked="configForm.ruleForm.lane[index]" type="primary" size="small" style="margin-right: 8px;">{{ item.label }}</el-check-tag>
          </template>
          <div v-else style="display: flex; align-items: center; gap: 4px;">
            <el-tag v-for="(item, index) in configForm.ruleForm.laneStr" :key="index" type="primary" effect="dark" size="small">{{ item }}</el-tag>
          </div>
        </el-form-item>
        <!-- <el-form-item v-if="configForm.ruleForm.conditions.includes('directional_section')" label="路段属性" prop="railway" class="bg-form-item"> -->
        <el-form-item v-if="configForm.ruleForm.conditions.includes('section')" label="路段属性" prop="railway" class="bg-form-item">
          <template v-if="isUpdate">
            <el-check-tag  @click="configForm.ruleForm.railway[index] = !configForm.ruleForm.railway[index]" v-for="(item, index) in railwayList" :key="index" :checked="configForm.ruleForm.railway[index]" type="success" size="small" style="margin-right: 8px;">{{ item.label }}</el-check-tag>
          </template>
          <el-check-tag v-else v-for="(item, index) in configForm.ruleForm.railwayStr" :key="index" checked type="success" size="small" style="margin-right: 8px;">{{ item }}</el-check-tag>
        </el-form-item>
        <el-form-item v-if="configForm.ruleForm.conditions.includes('use_side')" label="边坡" prop="side" class="bg-form-item">
          <template v-if="isUpdate">
            <el-check-tag @click="changeSelectSide(index)" v-for="(item, index) in sideList" :key="index" :checked="configForm.ruleForm.side[index]" type="primary" size="small" style="margin-right: 8px;">{{ item.label }}</el-check-tag>
          </template>
          <el-check-tag v-else v-for="(item, index) in configForm.ruleForm.sideStr" :key="index" checked type="primary" size="small" style="margin-right: 8px;">{{ item }}</el-check-tag>
        </el-form-item>
        <el-form-item v-if="configForm.ruleForm.conditions.includes('structure')" label="指定空间" prop="space" class="bg-form-item">
          <el-tag v-for="(item, index) in configForm.ruleForm.space" :key="index" :closable="isUpdate" @close="removeTagItem(index)" type="primary" style="margin-right: 10px;">{{ item.label }}</el-tag>
          <el-button v-if="isUpdate" @click="addSpace" type="primary">添加</el-button>
        </el-form-item>
        <el-form-item v-if="configForm.ruleForm.conditions.includes('traffic_status')" label="交通态势" prop="traffic" class="bg-form-item">
          <template v-if="isUpdate">
            <div v-for="(item, index) in trafficStatusList" :key="index" style="display: flex; align-items: center; margin-bottom: 10px;">
                <el-checkbox v-model="configForm.ruleForm.traffic[index].isCheck" value="Online activities" name="type" style="margin-right: 10px;">{{ item.label }}</el-checkbox>
                <el-select v-model="configForm.ruleForm.traffic[index].symbolType" placeholder="请选择" style="width: 136px !important; margin-right: 10px;">
                  <el-option v-for="(item, index) in symbolList" :key="index" :label="item.label" :value="item.value" />
                </el-select>
                <el-input v-model="configForm.ruleForm.traffic[index].num" placeholder="请填写阈值" style="width: 136px !important;" />
            </div>
          </template>
          <div v-else>
            <div v-for="(item, index) in configForm.ruleForm.trafficStr" :key="index">{{ item }}</div>
          </div>
        </el-form-item>
      </template>
      <el-form-item label="策略名称" prop="name">
        <el-input v-if="isUpdate" v-model="configForm.name" placeholder="请输入策略名称" style="width: 282px !important;" />
        <span v-else>{{ configForm.name }}</span>
      </el-form-item>
      <el-form-item v-if="isFillContent" label="内容" prop="content">
        <el-input v-if="isUpdate" v-model="configForm.content" placeholder="请输入内容" style="width: 282px !important;" />
        <span v-else>{{ configForm.content }}</span>
      </el-form-item>
      <el-form-item v-if="isFillCarType" label="车辆类型" prop="cars">
        <el-tree-select multiple v-if="isUpdate" v-model="configForm.ruleForm.cars" :props='propsTreeAdd' clearable placeholder="请选择车辆类型" :data="vehicleList" style="width: 282px !important;"/>
        <!-- <el-select v-if="isUpdate" v-model="configForm.ruleForm.cars" placeholder="请选择车辆类型" multiple style="width: 282px !important;">
          <el-option v-for="(item, index) in vehicleTypeList" :key="index" :label="item.label" :value="item.value" />
        </el-select> -->
        <span v-else>{{ configForm.ruleForm.carsStr || '' }}</span>
      </el-form-item>
      <el-form-item v-if="isFillIntelTactics" label="情报板管控策略" prop="strategyListCheck">
        <div>
          <!-- <div v-for="(item, index) in 3" :key="index" style="display: flex; align-items: center;">
            <div style="width: 280px;">【单类设备策略】xxxxx</div>
            <el-icon v-if="isUpdate" style="color: #7f7f7f; cursor: pointer;"><CircleCloseFilled /></el-icon>
          </div> -->
          <div style="max-height: 120px; overflow-y: auto;margin-bottom: 10px;">
          <div v-for="(item, index) in strategyListCheck" :key="index" style="display: flex; align-items: center;">
            <div style="width: 280px;"><span>{{item.count>=0?'【多类设备组合包】':'【单类设备策略】'}}</span>{{item.name}}</div>
            <el-icon v-if="isUpdate"  style="color: #7f7f7f; cursor: pointer;" @click="removeTactics(index)"><CircleCloseFilled /></el-icon>
          </div>
          </div>
          <el-button @click="selectTactics" v-if="isUpdate"  type="primary">添加策略</el-button>
        </div>
      </el-form-item>
      <el-form-item v-if="isFillMachineTactics" label="机电管控策略" prop="strategyListCheck">
        <div>
          <div style="max-height: 120px; overflow-y: auto;margin-bottom: 10px;">
          <div v-for="(item, index) in strategyListCheck" :key="index" style="display: flex; align-items: center;">
            <div style="width: 280px;">{{item.name}}</div>
            <el-icon v-if="isUpdate"  style="color: #7f7f7f; cursor: pointer;" @click="removeTactics(index)"><CircleCloseFilled /></el-icon>
          </div>
          </div>
          <el-button @click="selectTactics" v-if="isUpdate" type="primary">添加策略</el-button>
        </div>
      </el-form-item>
      <el-form-item label="执行时限">
        <div v-if="isUpdate" style="display: flex; align-items: center;">
          <el-select v-model="configForm.timeLimitType" placeholder="请选择" style="width: 136px !important; margin-right: 10px;">
            <el-option label="无时限" :value="0" />
            <el-option label="有时限" :value="1" />
          </el-select>
          <el-input-number v-if="configForm.timeLimitType" v-model="configForm.timeLimit" :min="1" :max="99999" class="input-number" style="width: 100px !important; margin-right: 10px;" />
          <span v-if="configForm.timeLimitType">分钟</span>
        </div>
        <span v-else>{{ configForm.timeLimit ? `${configForm.timeLimit}分钟` : '无时限' }}</span>
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-if="isUpdate" v-model="configForm.remark" type="textarea" placeholder="请输入备注" style="width: 282px !important;" />
        <span v-else>{{ configForm.remark }}</span>
      </el-form-item>
    </el-form>
    <template v-if="isUpdate" #footer>
      <div style="flex: auto">
        <el-button @click="drawer = false">取消</el-button>
        <el-button type="primary" @click="submit">提交</el-button>
      </div>
    </template>
  </el-drawer>

  <SelectTactics ref="selectTacticsRef" @select-tactics="handleSelectTactics" :strategyCategoryId='configForm.strategyCategoryId'/>

  <SpaceDialog ref="spaceDialogRef" @selectSpace="selectSpace" :multiSelect="true" />

  <CopyEventPlan ref="copyEventPlanRef" @updateTableData="getTableList" />
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, reactive, getCurrentInstance, provide } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Search } from '@element-plus/icons-vue'
import type { FormRules } from 'element-plus'
import SelectTactics from './components/SelectTactics.vue'
import CopyEventPlan from './components/CopyEventPlan.vue'
// import SpaceDialog from './components/SpaceDialog.vue'
import SpaceDialog from "@/views/project/projectManage/operationControlConfig/components/SpaceMultiSelectDialog.vue";
import useStore from "@/store";
import {ElMessage, ElMessageBox} from "element-plus/es";
import { listToTree, treeListUtil } from '@/utils';

let isLoading = false
const currRow = ref<any>(null)
const { proxy }:any = getCurrentInstance();
const { app } = useStore();
const router = useRouter()
const route = useRoute()
const currentNavIndex = ref<number>(0)
const treeSearchValue = ref<string>('')
const treeList = ref<Array<any>>([[], []])
const copyEventPlanRef = ref<any>(null)
const isUpdate = ref<boolean>(false)
const drawer = ref<boolean>(false)
const isAddStrategy = ref<boolean>(false)
const isShowMenu = ref<boolean>(false)
const isFloatDesc = ref<boolean>(false)
const ruleFormRef = ref<any>(null)
const treeRef = ref<any>(null)
const menuListRef = ref<any>(null)
const floatDescRef = ref<any>(null)
const selectTacticsRef = ref<any>(null)
const spaceDialogRef = ref<any>(null)
const tableData = ref<any>({
  'event_check': [],
  'event_dispatch': [],
  'event_deal': [],
  'event_end': []
})
const eventList = ref<Array<any>>([
  { label: '事件核实', value: 'event_check' },
  { label: '事件派遣', value: 'event_dispatch' },
  { label: '事件处置', value: 'event_deal' },
  { label: '事件结束', value: 'event_end' }
])
const laneList = ref<Array<any>>([
  { label: '1条', value: 1 },
  { label: '2条', value: 2 },
  { label: '3条', value: 3 },
  { label: '4条', value: 4 },
  { label: '5条', value: 5 },
  { label: '6条', value: 6 }
])
const railwayList = ref<Array<any>>([
  { label: '一般道路', value: 'normal_road' },
  { label: '桥梁', value: 'bridge' },
  { label: '隧道', value: 'tunnel' }
])
const sideList = ref<Array<any>>([
  { label: '有边坡', value: true },
  { label: '无边坡', value: false }
])
const limitedConditionList = ref<Array<any>>(app.dictMap['strategy_rule'].map((i: any) => ({ ...i, label: i.name, value: i.code=='directional_section'?'section': i.code })))
const trafficStatusList = ref<Array<any>>(app.dictMap['traffic_status'].map((i: any) => ({ ...i, label: i.name, value: i.code })))
// const vehicleTypeList = ref<Array<any>>(app.dictMap['vehicle_type'].map((i: any) => ({ ...i, label: i.name, value: i.code })))
const vehicleList=ref<Array<any>>([])
const VehicleAll=ref<Array<any>>([])
const symbolList = ref<Array<any>>([
  { label: '大于', value: '>' },
  { label: '小于', value: '<' },
  { label: '等于', value: '=' }
])
const configForm = ref<any>({
  opTemplateId: undefined,
  eventCategoryId: undefined,
  code: undefined,
  eventStage: undefined,
  timeLimitType: 0,
  ruleForm: {
    conditions: [],
    lane: laneList.value.map(() => false) || [],
    railway: railwayList.value.map(() => false) || [],
    side: sideList.value.map(() => false) || [],
    space: [],
    traffic: trafficStatusList.value.map(() => ({ isCheck: false, symbolType: '', num: '' })) || [],
    cars: [],
  } as any,
  strategyParentCategoryId: '',
  strategyCategoryId: '',
  useRule: '有限定条件',
  ruleConfig: '',
  name: '',
  content: '',
  timeLimit: 0,
  remark: ''
})
const currNode = ref<any>(null)
const menuList = ref<Array<any>>([
  { name: "详情" },
  { name: "编辑" },
  { name: "删除", color: 'red' }
])
const colors = ref<Array<any>>(['#3984d9', '#16af16', '#2cc5ff', '#eb5757', '#ffca37'])
const rules = reactive<FormRules<any>>({
  tacticsClass: [{
      required: true,
      validator: (rule: any, value: any, callback: any) => {
        if (!configForm.value.strategyParentCategoryId || !configForm.value.strategyCategoryId) {
            callback(new Error('请选择策略大类以及策略小类'))
        } else {
          callback()
        }
      }
  }],
  useRule: [{ required: true, message: '请选择限定条件' }],
  name: [ { required: true, message: '请输入策略名称', trigger: 'blur' } ],
  content: [ { required: true, message: '请输入内容', trigger: 'blur' } ],
  cars: [{
    required: true,
    validator: (rule: any, value: any, callback: any) => {
      if (!configForm.value.ruleForm.cars.length) {
        callback(new Error('请选择车辆类型'))
      } else {
        callback()
      }
    }
  }],
  conditions: [{
    required: true,
    validator: (rule: any, value: any, callback: any) => {
      if (!configForm.value.ruleForm.conditions.length) {
        callback(new Error('请选择限定条件'))
      } else {
        callback()
      }
    }
  }],
  lane: [{
    required: true,
    validator: (rule: any, value: any, callback: any) => {
      if (!configForm.value.ruleForm.lane.includes(true)) {
        callback(new Error('请选择占用车道'))
      } else {
        callback()
      }
    }
  }],
  railway: [{
    required: true,
    validator: (rule: any, value: any, callback: any) => {
      if (!configForm.value.ruleForm.railway.includes(true)) {
        callback(new Error('请选择路段属性'))
      } else {
        callback()
      }
    }
  }],
  strategyListCheck: [{
    required: true,
    trigger: 'blur',
    validator: (rule: any, value: any, callback: any) => {
      if (strategyListCheck.value.length<=0) {
        callback(new Error('请选择策略'))
      } else {
        callback()
      }
    }
  }],
  side: [{
    required: true,
    validator: (rule: any, value: any, callback: any) => {
      if (!configForm.value.ruleForm.side.includes(true)) {
        callback(new Error('请选择边坡'))
      } else {
        callback()
      }
    }
  }],
  space: [{
    required: true,
    validator: (rule: any, value: any, callback: any) => {
      if (!configForm.value.ruleForm.space.length) {
        callback(new Error('请选择指定空间'))
      } else {
        callback()
      }
    }
  }],
  traffic: [{
    required: true,
    validator: (rule: any, value: any, callback: any) => {
      for (const item of configForm.value.ruleForm.traffic) {
        if (item.isCheck && item.symbolType && item.num) {
          callback()
          return
        }
      }
      callback(new Error('请选择交通态势'))
    }
  }],
})
const policyClassList = ref<Array<any>>([])
const policySubclassList = ref<Array<any>>([])
const isFillContent = ref<boolean>(false)
const isFillCarType = ref<boolean>(false)
const isFillIntelTactics = ref<boolean>(false)
const isFillMachineTactics = ref<boolean>(false)


onMounted(() => {
  getVehicleTypeList()
  document.addEventListener("click", clickDocument)
  init()
})

onBeforeUnmount(() => {
  document.removeEventListener("click", clickDocument)
})
// 获取运营车辆列表
const propsTreeAdd = {
  label: 'name',
  children: 'children',
  isLeaf: 'leaf',
  value: 'id'
};
const getVehicleTypeList = async()=>{
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.getAllSubsetsBasedOnCode.request({parentCode:'resource_category', code:'car' });
  if (res && res.success) {
    let arr= res.result.filter(item => item.code!== 'car');
    VehicleAll.value=arr
    arr.forEach((item: any) => {
      item.pid = item.parentId,
      item.value = item.id,
      item.label = item.name
    });
    vehicleList.value= listToTree(arr)
  } else {
    ElMessage.error(res.message);
  }
}
const init = async () => {
  configForm.value.opTemplateId = Number(route.query.id) || undefined
  treeList.value[1] = app.dictMap['attached_factor'].map((i: any) => ({ ...i, label: i.name, value: i.code }))
  policyClassList.value = await getRootTreeData(app.rootSysCategoryMap.get('strategy_category')?.id, 'sys_category')
}

const getRootTreeData = async (id: number, type: string) => {
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.treeData.request({type, id});
  if (res && res.success) {
    return res.result.map(item => ({ ...item, label: item.name, value: item.id }))
  }
}

const clickDocument = () => {
  changeMenuState(null, null, false)
  changeFloatDescState(null, null, false)
}

const changeMenuState = (event: any, data: any, isShow) => {
  currRow.value = data
  isShowMenu.value = isShow;
  if (!isShow) {
    return
  }
  const clientHeight = document.body.clientHeight || 0
  const height = 3 * 26
  let { clientY, clientX } = event
  if (clientY + height >= clientHeight) {
    clientY = clientY - height
  }
  menuListRef.value.style.top = clientY + 'px';
  menuListRef.value.style.left = clientX + 'px';
}

const changeFloatDescState = (event: any, data: any, isShow) => {
  console.log(data,'111111111111111111111')
  currRow.value = data
  isFloatDesc.value = isShow;
  if (!isShow) {
    return
  }
  const clientHeight = document.body.clientHeight || 0
  const height = 200
  let { clientY, clientX } = event
  if (clientY + height >= clientHeight) {
    clientY = clientY - height
  }
  floatDescRef.value.style.top = clientY + 'px';
  floatDescRef.value.style.left = clientX + 'px';
}

const handleClickMenuItem = (data: any) => {
  if (data.name === '编辑') {
    getEventPlanData(currRow.value.id)
    isUpdate.value = true
    drawer.value = true
    isAddStrategy.value = false
  }
  else if (data.name === '详情') {
    getEventPlanData(currRow.value.id)
    isUpdate.value = false
    drawer.value = true
  } else if (data.name === '删除') {
    removeTableRow(currRow.value.id)
  }
}

const removeTableRow = (id: number) => {
  if (isLoading) {
    return
  }
  isLoading = true
  ElMessageBox.confirm('确定要删除该条策略吗?', '删除策略', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  }).then(async () => {
    const api = await proxy.$api();
    const res = await api.api.opTemplateStrategyRest.remove.request({ id })
    if (res && res.success) {
      ElMessage.success(res.message);
      getTableList()
    } else {
      res && ElMessage.error(res.message);
    }
    isLoading = false
  }).catch(() => {
    isLoading = false
  })
}

const loadNode = async (node: any, resolve) => {
  if (currentNavIndex.value === 0) {
    resolve(await getRootTreeData(node?.data?.id || app.rootSysCategoryMap.get('event_category')?.id, 'sys_category'))
  }
}

const filterNode = (value: string, data: any) => {
  if (!value) return true
  return data.label.includes(value)
}

const searchTree = () => {
  treeRef.value!.filter(treeSearchValue.value)
}

const handleNodeClick = (data: any) => {
  if (data.leaf) {
    currNode.value = data
    if (currentNavIndex.value === 0) {
      configForm.value.eventCategoryId = data.id
      configForm.value.code = undefined
    } else if (currentNavIndex.value === 1) {
      configForm.value.code = data.code
      configForm.value.eventCategoryId = undefined
    }
    getTableList()
  }
}

const changeNavIndex = (index: number) => {
  currentNavIndex.value = index
}

const handleClose = (done: () => void) => {
  done()
}

const addTactics = (type: string) => {
  clearForm()
  isFillMachineTactics.value = false
  isFillIntelTactics.value = false
  isUpdate.value = true
  drawer.value = true
  configForm.value.eventStage = type
  isAddStrategy.value = true
}
//选中的策略
const strategyListCheck = ref<Array<any>>([])
const handleSelectTactics= (data: any) => {
  strategyListCheck.value=data
  configForm.value.controlstrategyList=strategyListCheck.value.map(item => ({ id: item.id, name: item.name }))
}
const removeTactics = (index) => {  //删除策略
  strategyListCheck.value.splice(index, 1)
  configForm.value.controlstrategyList=strategyListCheck.value.map(item => ({ id: item.id, name: item.name }))
  selectTacticsRef.value.checkStrategy(strategyListCheck.value)
}
// 提供 strategyListCheck 给后代组件 //使用prpvied inject暂未解决勾选回显bug 暂时使用自定义方法CurCheckStrategy
// provide('strategyArrayCheck', strategyListCheck);

const selectTactics = () => {
  selectTacticsRef.value.open()
  selectTacticsRef.value.checkStrategy(strategyListCheck.value)//将选择的数据传给selectTacticsRef 列表上勾选效果
}

const changePolicyClass = async (data: any) => {
  policySubclassList.value = []
  configForm.value.strategyCategoryId = ''
  if (data) {
    policySubclassList.value = await getRootTreeData(data, 'sys_category')
  }
}

const changePolicySubclass = async (data: any) => {
  const temp = policySubclassList.value.find(item => item.id === data)
  if (temp) {
    const code = temp.entity.code
    isFillContent.value = true
    isFillCarType.value = ['DLJY_JYGD', 'WYPZ_YHGD', 'WYPZ_WXGD', 'WYPZ_PZGD'].includes(code)
    isFillIntelTactics.value = ['JTGK_KBQBB'].includes(code)
    // isFillMachineTactics.value = ['JTGK_CDZSQ','JTGK_KBQBB','JDGK_JDSB'].includes(code)
    isFillMachineTactics.value = ['JTGK_CDZSQ','JDGK_JDSB'].includes(code)
  } else {
    isFillContent.value = false
    isFillCarType.value = false
    isFillIntelTactics.value = false
    isFillMachineTactics.value = false
  }
  strategyListCheck.value=[]
}

const submit = () => {
  if (isLoading) {
    return
  }
  isLoading = true
  ruleFormRef.value.validate(async valid => {
    if (valid) {
      const api = await proxy.$api();
      const { id, opTemplateId, eventCategoryId, code, eventStage, strategyParentCategoryId, strategyCategoryId, useRule, name, content, timeLimit, remark, timeLimitType, ruleForm,controlstrategyList,controlGroupList } = configForm.value
      let temp: any
      let strategyParentCategoryName = ''
      let strategyCategoryName = ''
      let params = {} as any
      if (useRule === '有限定条件') {
        params = {}
      }
      temp = policyClassList.value.find(item => item.value === strategyParentCategoryId)
      if (temp) {
        strategyParentCategoryName = temp.name
      }
      temp = policySubclassList.value.find(item => item.value === strategyCategoryId)
      if (temp) {
        strategyCategoryName = temp.name
      }
      if (timeLimitType) {
        params.timeLimit = timeLimit
      }
      // let ruleConfig = undefined as any
      let ruleConfig={ ruleList: [] }
      const { conditions, lane, railway, side, space, traffic, cars } = ruleForm
      if (isFillCarType.value) {
      // if (conditions.length) {
        ruleConfig = {
          name: strategyCategoryName,
          carType: isFillCarType.value ? cars : [],
          controlStrategyList: [],
          controlGroupList: [],
          ruleList: []
        }
      }
      if (conditions.includes('occupied_lane')) {
        const paramList = [] as Array<any>
        const paramNameList = [] as Array<any>
        for (const key in lane) {
          if (lane[key]) {
            paramNameList.push(laneList.value[key].label)
            paramList.push(laneList.value[key].value.toString())
          }
        }
        ruleConfig.ruleList.push({ code: 'occupied_lane', name: '占用车道', paramList, paramNameList })
      }
      // if (conditions.includes('directional_section')) {
      if (conditions.includes('section')) {
        const paramList = [] as Array<any>
        const paramNameList = [] as Array<any>
        for (const key in railway) {
          if (railway[key]) {
            paramNameList.push(railwayList.value[key].label)
            paramList.push(railwayList.value[key].value.toString())
          }
        }
        // ruleConfig.ruleList.push({ code: 'directional_section', name: '路段属性', paramList, paramNameList })
        ruleConfig.ruleList.push({ code: 'section', name: '路段属性', paramList, paramNameList })
      }
      if (conditions.includes('use_side')) {
        let paramValue = ''
        let paramName = ''
        for (const key in side) {
          if (side[key]) {
            paramName = sideList.value[key].label
            paramValue = sideList.value[key].value.toString()
            break
          }
        }
        ruleConfig.ruleList.push({ code: 'use_side', name: '边坡', paramName, paramValue })
      }
      if (conditions.includes('structure')) {
        const paramList = [] as Array<any>
        const paramNameList = [] as Array<any>
        for (const item of space) {
          paramNameList.push(item.label)
          // paramList.push(item.code)
          paramList.push(item.id)
        }
        ruleConfig.ruleList.push({ code: 'structure', name: '空间', paramList, paramNameList })
      }
      if (conditions.includes('traffic_status')) {
        const paramList = [] as Array<any>
        const paramNameList = [] as Array<any>
        for (const key in traffic) {
          if (traffic[key].isCheck) {
            paramNameList.push(`${trafficStatusList.value[key].label}${traffic[key].symbolType}${traffic[key].num}`)
            paramList.push(`${trafficStatusList.value[key].value}${traffic[key].symbolType}${traffic[key].num}`)
          }
        }
        ruleConfig.ruleList.push({ code: 'traffic_status', name: '交通态势', paramList, paramNameList })
      }
      let obj={
        id,
        opTemplateId,
        eventCategoryId,
        code,
        eventStage,
        name,
        strategyParentCategoryId,
        strategyCategoryId,
        strategyParentCategoryName,
        strategyCategoryName,
        content,
        remark,
        useRule: useRule === '有限定条件',
        // ruleConfig: ruleConfig ? JSON.stringify(ruleConfig) : undefined,
        controlstrategyList,
        controlGroupList,
        ...params,
      }
      obj.ruleConfig = JSON.stringify(ruleConfig);
      isLoading = false
      let eventProgressContentType= app.dictMap['event_progress_content_type'];
      let executionApis = app.dictMap['execution_apis'];
      // 事件进展显示内容字段提交
      // let operationTypeName=['TX_WB文本提醒','JTGK_CDZSQ车道指示器','JTGK_KBQBB可变情报板','JDGK_JDSB机电设备','TBSB_XXTB信息填报','TBSB_NBXXSB内部信息上报','TBSB_DLJY外部事件上报','WYPZ_YJYH应急养护工单','WYPZ_BHWX病害维修工单','WYPZ_GZWX故障维修工单','DD_SJDD上级调度','DD_XLLWDD相邻路网调度','GB_SDGB隧道广播','GB_DLGB道路广播','WBZYLL_110 110','WBZYLL_120 120','WBZYLL_119 119','WBZYLL_JJ交警','WBZYLL_JTZF交通执法','WBZYLL_WBDC外部吊车','WBXXFB_GDDT高德地图','WBXXFB_CLWPT车联网平台','WBXXFB_TXDT腾讯地图']// 操作类型
      // let orderTypeName=['DLJY_JYGD应急救援工单','JTGK_DLGK道路管控','JTGK_SFZGK收费站管控','JTGK_FWQGK服务区管控','XS_XSGD应急巡视工单']// 工单类型
      // let initTypeName=['QR_SJQR事件确认']// 创建类型
      // let defectTypeName=['WYPZ_SBQX上报缺陷']// 缺陷类型
      let operationTypeName=['TX_WB','JTGK_CDZSQ','JTGK_KBQBB','JDGK_JDSB','TBSB_XXTB','TBSB_NBXXSB','TBSB_DLJY','WYPZ_YJYH','WYPZ_BHWX','WYPZ_GZWX','DD_SJDD','DD_XLLWDD','GB_SDGB','GB_DLGB','WBZYLL_110','WBZYLL_120','WBZYLL_119','WBZYLL_JJ','WBZYLL_JTZF','WBZYLL_WBDC','WBXXFB_GDDT','WBXXFB_CLWPT','WBXXFB_TXDT']// 操作类型
      let orderTypeName=['DLJY_JYGD','JTGK_DLGK','JTGK_SFZGK','JTGK_FWQGK','XS_XSGD']// 工单类型
      let initTypeName=['QR_SJQR']// 创建类型
      let defectTypeName=['WYPZ_SBQX']// 缺陷类型
      let strategyCategoryCode=policySubclassList.value.find(item=>item.value==strategyCategoryId)?.entity.code
      if(operationTypeName.includes(strategyCategoryCode)){
        let findObj= eventProgressContentType.find(item=>item.name==='操作')
        let textType=['TX_WB','JTGK_CDZSQ','JTGK_KBQBB','TBSB_XXTB','TBSB_NBXXSB','TBSB_DLJY','WYPZ_YJYH','WYPZ_BHWX','WYPZ_GZWX','DD_SJDD','DD_XLLWDD','GB_SDGB','GB_DLGB','WBZYLL_110','WBZYLL_120','WBZYLL_119','WBZYLL_JJ','WBZYLL_JTZF','WBZYLL_WBDC']
        let publishType=['WBXXFB_GDDT','WBXXFB_CLWPT','WBXXFB_TXDT']
        if(findObj){
          if(textType.includes(strategyCategoryCode)){
            obj.eventProgressContent={baseInfoType: findObj.code}
          }else if(['JDGK_JDSB'].includes(strategyCategoryCode)){
            obj.eventProgressContent={baseInfoType: findObj.code, buttons:[{name:'控制记录',type:'button',code:executionApis.find(item=>item.name==='控制记录').code}]}
          }else if(publishType.includes(strategyCategoryCode)){
            obj.eventProgressContent={baseInfoType: findObj.code, buttons:[{name:'发布记录',type:'button',code:executionApis.find(item=>item.name==='发布记录').code}]}
          }
        }
      }else if(orderTypeName.includes(strategyCategoryCode)){
        let findObj= eventProgressContentType.find(item=>item.name==='工单')
        obj.eventProgressContent={baseInfoType: findObj?findObj.code:'', buttons:[{name:'查看工单',
        type:'button', code:executionApis.find(item=>item.name==='应急查看').code}]} 
      }else if(initTypeName.includes(strategyCategoryCode)){
        let findObj= eventProgressContentType.find(item=>item.name==='创建')
        obj.eventProgressContent={baseInfoType: findObj?findObj.code:'', buttons:[{name:'查看事件',
        type:'button', code:executionApis.find(item=>item.name==='事件查看').code}]} 
      }else if(defectTypeName.includes(strategyCategoryCode)){
        let findObj= eventProgressContentType.find(item=>item.name==='缺陷')
        obj.eventProgressContent={baseInfoType: findObj?findObj.code:'', buttons:[{name:'查看缺陷',
        type:'button', code:executionApis.find(item=>item.name==='病害查看').code}]} 
      }

      //调用预案时配套展示（操作后）字段提交
      if(['QR_SJQR'].includes(strategyCategoryCode)){
        obj.postExecution=[{name:'已确认', type:'text'}]
      }else if(['JTGK_CDZSQ','JTGK_KBQBB','JDGK_JDSB'].includes(strategyCategoryCode)){
        obj.postExecution=[{name:'已发布', type:'text'}]
      }else{
        obj.postExecution=[{name:'已完成', type:'text'}]
      }

     //调用预案时配套展示（操作前）字段提交
     let successTypeName=['TX_WB','TBSB_XXTB','TBSB_NBXXSB','TBSB_DLJY','DD_SJDD','DD_XLLWDD','GB_SDGB','GB_DLGB']
     let goPublishSuccessName=['WBXXFB_GDDT','WBXXFB_CLWPT','WBXXFB_TXDT']
     let dispatchTypeName=['DLJY_JYGD','XS_XSGD','WYPZ_YJYH','JTGK_DLGK','JTGK_SFZGK','JTGK_FWQGK','WBZYLL_110','WBZYLL_120','WBZYLL_119','WBZYLL_JJ','WBZYLL_JTZF','WBZYLL_WBDC']
     if(['QR_SJQR'].includes(strategyCategoryCode)){
      obj.preExecution=[{name:'已确认', type:'text'}]
     }else if(successTypeName.includes(strategyCategoryCode)){
      // obj.preExecution=[{name:'完成', type:'button',code:executionApis.find(item=>item.name==='完成').code}]
      obj.preExecution=[{name:'完成', type:'button',code:'completement'}]
     }else if(goPublishSuccessName.includes(strategyCategoryCode)){
      // obj.preExecution=[{name:'去发布', type:'button',code:executionApis.find(item=>item.name==='去发布').code},{name:'完成', type:'button',code:executionApis.find(item=>item.name==='完成').code}]
      obj.preExecution=[{name:'去发布', type:'button',code:'goPublish'},{name:'完成', type:'button',code:'completement'}]
     }else if(dispatchTypeName.includes(strategyCategoryCode)){
      // obj.preExecution=[{name:'立即派单', type:'button',code:executionApis.find(item=>item.name==='应急').code},{name:'完成', type:'button',code:executionApis.find(item=>item.name==='完成').code}]
      obj.preExecution=[{name:'立即派单', type:'button',code:'emergency'},{name:'完成', type:'button',code:'completement'}]
     }else if(['JTGK_CDZSQ','JTGK_KBQBB','JDGK_JDSB'].includes(strategyCategoryCode)){
      // obj.preExecution=[{name:'预览和发布', type:'button',code:executionApis.find(item=>item.name==='发布队列').code},{name:'完成', type:'button',code:executionApis.find(item=>item.name==='完成').code}]
      obj.preExecution=[{name:'预览和发布', type:'button',code:'publishQueue'},{name:'完成', type:'button',code:'completement'}]
     }else if(['WYPZ_SBQX'].includes(strategyCategoryCode)){//上报缺陷
      // obj.preExecution=[{name:'上报缺陷', type:'button',code:executionApis.find(item=>item.name==='病害').code},{name:'完成', type:'button',code:executionApis.find(item=>item.name==='完成').code}]
      obj.preExecution=[{name:'上报缺陷', type:'button',code:'defect'},{name:'完成', type:'button',code:'completement'}]
     }else if(['WYPZ_BHWX','WYPZ_GZWX'].includes(strategyCategoryCode)){//病害维修工单  故障维修工单
      // obj.preExecution=[{name:'立即派单', type:'button',code:executionApis.find(item=>item.name==='病害').code},{name:'完成', type:'button',code:executionApis.find(item=>item.name==='完成').code}]
      obj.preExecution=[{name:'立即派单', type:'button',code:'disease'},{name:'完成', type:'button',code:'completement'}]
     }
     const controlObjectMap = {
      'JTGK_CDZSQ': 'lane_device',    // 车道指示器
      'JDGK_JDSB': 'other_device',     // 机电设备
      'JTGK_KBQBB': 'dynamic_device'    // 可变情报板
      };
     if(ruleConfig){
      ruleConfig.control_object_type = controlObjectMap[strategyCategoryCode] || null;
      ruleConfig.controlStrategyList=obj.controlstrategyList
      ruleConfig.preExecution=obj.preExecution
      ruleConfig.postExecution=obj.postExecution
      ruleConfig.eventProgressContent=obj.eventProgressContent
      obj.ruleConfig=JSON.stringify(ruleConfig)
     }else{
      let ruleConfigObj={
        controlStrategyList:obj.controlstrategyList,
        preExecution:obj.preExecution,
        postExecution:obj.postExecution,
        eventProgressContent:obj.eventProgressContent,
        control_object_type:''
      }
      ruleConfigObj.control_object_type = controlObjectMap[strategyCategoryCode] || null;
      obj.ruleConfig=JSON.stringify(ruleConfigObj)
     }
      delete obj.controlstrategyList
      delete obj.preExecution
      delete obj.postExecution
      delete obj.eventProgressContent
    if(isAddStrategy.value&&obj.id){
      delete obj.id
    }
    // 附加因素
    if(currentNavIndex.value==1){
      if(!obj.code){
        ElMessage.error('请选择附件因素！');
        return
      }else{
        obj.attachedFactor=obj.code
      }
    }
      const res = await api.api.opTemplateStrategyRest.save.request(obj)
      if (res && res.success) {
        drawer.value = false
        ElMessage.success(res.message);
        getTableList()
      } else {
        res && ElMessage.error(res.message);
      }
    } else {
      isLoading = false
    }
  })
}

const getTableList = async () => {
  for (const key in tableData.value) {
    tableData.value[key] = []
  }
  const api = await proxy.$api();
  const { opTemplateId, eventCategoryId, code } = configForm.value
  const res = await api.api.opTemplateStrategyRest.listByStage.request({
    opTemplateId,
    eventCategoryId,
    attachedFactor: code
  })
  if (res && res.success) {
    const colors = ['blue', 'green', 'light-blue', 'red', 'yellow']
    for (const key in res.result) {
      tableData.value[key] = res.result[key].map(item => {
        const labelList = [] as Array<any>
        const descList = [] as Array<any>
        if (item.useRule) {
          const { ruleList } = JSON.parse(item.ruleConfig)
          if (Array.isArray(ruleList)) {
            for (const index in ruleList) {
              const item1 = ruleList[index]
              labelList.push(item1.name)
              descList.push({
                label: item1.name,
                color: colors[Number(index) % 5],
                labels: item1.paramNameList ? item1.paramNameList : item1.paramName ? [item1.paramName] : [],
                isSpecial: item1.code === 'traffic_status'
              })
            }
          }
        }
        return { ...item, labelList, descList }
      })
    }
  } else {
    res && ElMessage.error(res.message);
  }
}

const copyEventPlan = () => {
  if (!currNode.value || !currNode.value.id) {
    ElMessage.error('请选择事件！');
    return
  }
  copyEventPlanRef.value.open(currNode.value.id)
}

const getEventPlanData = async (id: number) => {
  const api = await proxy.$api();
  const res = await api.api.opTemplateStrategyRest.get.request({ id })
  if (res && res.success) {
    const {
      strategyParentCategoryName, strategyCategoryName, ruleConfig, name, content, timeLimit, remark,
      opTemplateId, eventCategoryId, code, eventStage, strategyParentCategoryId, strategyCategoryId, id, useRule,controlGroupList
    } = res.result
    let controlstrategyList=ruleConfig?(JSON.parse(ruleConfig).controlStrategyList||[]):[]
    const conditions = [] as Array<any>
    const lane = (laneList.value.map(() => false) || []) as Array<any>
    const railway = (railwayList.value.map(() => false) || []) as Array<any>
    const side = (sideList.value.map(() => false) || []) as Array<any>
    const space = [] as Array<any>
    let cars = [] as Array<any>
    const traffic = (trafficStatusList.value.map(() => ({ isCheck: false, symbolType: '', num: '' })) || []) as Array<any>
    const conditionsStr = [] as Array<any>
    const laneStr = [] as Array<any>
    const railwayStr = [] as Array<any>
    const sideStr = [] as Array<any>
    const trafficStr = [] as Array<any>
    let carsStr = ''
    const { ruleList, carType } = ruleConfig ? (JSON.parse(ruleConfig) || {ruleList: [], carType: []}) : {ruleList: [], carType: []}
    if (useRule) {
      if (Array.isArray(ruleList)) {
        for (const index in ruleList) {
          conditions.push(ruleList[index].code)
          conditionsStr.push(ruleList[index].name)
          if (ruleList[index].code === 'occupied_lane') {
            for (const item of ruleList[index].paramList) {
              const index2 = laneList.value.findIndex(item1 => item1.value === Number(item))
              if (index2 !== -1) {
                lane[index2] = true
                laneStr.push(laneList.value[index2].label)
              }
            }
          }
          // if (ruleList[index].code === 'directional_section') {
          if (ruleList[index].code === 'section') {
            for (const item of ruleList[index].paramList) {
              const index2 = railwayList.value.findIndex(item1 => item1.value === item)
              if (index2 !== -1) {
                railway[index2] = true
                railwayStr.push(railwayList.value[index2].label)
              }
            }
          }
          if (ruleList[index].code === 'use_side') {
            side.forEach(item => item = !ruleList[index].paramValue)
            const index2 = sideList.value.findIndex(item1 => item1.value === JSON.parse(ruleList[index].paramValue))
            if (index2 !== -1) {
              side[index2] = JSON.parse(ruleList[index].paramValue)
              sideStr.push(ruleList[index].paramName)
            }
          }
          if (ruleList[index].code === 'structure') {
            for (const index1 in ruleList[index].paramList) {
              space.push({ label: ruleList[index].paramNameList[index1], code: ruleList[index].paramList[index1] })
            }
          }
          if (ruleList[index].code === 'traffic_status') {
            for (const item of ruleList[index].paramList) {
              const index2 = trafficStatusList.value.findIndex(item1 => item.indexOf(item1.code) === 0)
              const index3 = symbolList.value.findIndex(item1 => item.indexOf(item1.value) !== -1)
              const [_, num] = item.split(symbolList.value[index3].value)
              traffic[index2].isCheck = true
              traffic[index2].symbolType = symbolList.value[index3].value
              traffic[index2].num = num
              trafficStr.push(`${trafficStatusList.value[index2].label}${symbolList.value[index3].label}${num}`)
            }
          }
        }
      }
    }
    if (Array.isArray(carType)) {
      cars = carType || []
      for (const item of cars) {
        // const temp = vehicleTypeList.value.find(item1 => item1.code === item)
        const temp = VehicleAll.value.find(item1 => item1.value === item)
        if (temp) {
          carsStr += `${temp.label}、`
        }
      }
      carsStr = carsStr.substring(0, carsStr.length - 1)
    }
    const data = {
      strategyParentCategoryName,
      strategyCategoryName,
      useRule: useRule ? '有限定条件' : '无限定条件',
      name,
      content,
      timeLimit,
      remark,
      opTemplateId,
      eventCategoryId,
      code,
      eventStage,
      timeLimitType: timeLimit ? 1 : 0,
      // controlstrategyList:controlstrategyList?controlstrategyList:[{id:6,name:'测试A板策略aaa'}],
      controlGroupList:controlstrategyList?controlstrategyList:[],
      ruleForm: {
        conditions,
        lane,
        railway,
        side,
        space,
        traffic,
        cars,
        conditionsStr,
        laneStr,
        railwayStr,
        sideStr,
        trafficStr,
        carsStr,
      },
      strategyParentCategoryId,
      strategyCategoryId,
      ruleConfig,
      id
    }
    // strategyListCheck.value=controlstrategyList?controlstrategyList:[{id:6,name:'测试A板策略aaa'}]
    strategyListCheck.value=controlstrategyList?controlstrategyList:[]
    // controlGroupList.value=controlGroupList?controlGroupList:[]
    await changePolicyClass(strategyParentCategoryId)
    changePolicySubclass(strategyCategoryId)
    // strategyListCheck.value=data.controlstrategyList
    strategyListCheck.value=controlstrategyList
    configForm.value = { ...configForm.value, ...data }
  } else {
    res && ElMessage.error(res.message)
  }
}

const clearForm = () => {
  configForm.value = {
    ...configForm.value,
    strategyParentCategoryName: '',
    strategyCategoryName: '',
    useRule: '有限定条件',
    name: '',
    content: '',
    timeLimit: '',
    remark: '',
    timeLimitType: 0,
    controlGroupList:[],
    controlstrategyList:[],
    ruleForm: {
      conditions: [],
      lane: laneList.value.map(() => false) || [],
      railway: railwayList.value.map(() => false) || [],
      side: sideList.value.map(() => false) || [],
      space: [],
      traffic: trafficStatusList.value.map(() => ({ isCheck: false, symbolType: '', num: '' })) || [],
      cars: [],
      conditionsStr: [],
      laneStr: [],
      railwayStr: [],
      sideStr: [],
      trafficStr: [],
      carsStr: ''
    },
    strategyParentCategoryId: '',
    strategyCategoryId: ''
  }
}

const changeSelectSide = (index: number) => {
  for (const index1 in sideList.value) {
    configForm.value.ruleForm.side[index1] = false
  }
  configForm.value.ruleForm.side[index] = true
}

const addSpace = () => {
  spaceDialogRef.value.open()
}

const selectSpace = (dataArray: Array<any>) => {
  // console.log(dataArray,'HHHHHHHHHHHh')
  const temps = [] as Array<any>
  for (const item of dataArray) {
    const temp = configForm.value.ruleForm.space.find(item1 => item1.code === item.code)
    if (temp) {
      continue
    }
    temps.push({ label: item.name, code: item.code,id:item.id })
  }
  configForm.value.ruleForm.space = configForm.value.ruleForm.space.concat(temps)
}

const removeTagItem = (index: number) => {
  configForm.value.ruleForm.space.splice(index, 1)
}
</script>

<style lang="scss">
.operation-control-config-drawer {
  width: 650px !important;
  .el-drawer__header {
    background: #fafafa;
    height: 50px;
    margin-bottom: 0;
    line-height: 50px;
    padding: 0 30px;
    .el-drawer__title {
      font-size: 14px;
      font-weight: 700;
      color: #333333;
    }
  }
}
</style>
<style scoped lang="scss">
:deep(.el-card__body) {
  padding: 0 !important;
}
:deep(.el-tree-node__expand-icon) {
  content: url('@/assets/icons/add.svg');
  width: 20px !important;
  height: 20px !important;
  transform: rotate(0) !important;
  display: inline-block;
}
:deep(.el-tree-node__expand-icon.expanded) {
  content: url('@/assets/icons/minus.svg') !important;
  width: 20px !important;
  height: 20px !important;
  display: inline-block;
}
:deep(.input-number .el-input__inner) {
  padding: 0 20px !important;
}
:deep(.el-form-item) {
  margin-top: 0 !important;
  padding-top: 15px !important;
  padding-bottom: 15px !important;
}
:deep(.bg-form-item) {
  background: #f9f9f9;
}
.menu-list {
  box-sizing: border-box;
  border: 0.5px solid #DBDBDB;
  border-radius: 2px;
  background: #ffffff;
  position: fixed;
  color: #262626;
  z-index: 2;
  .menu-item {
    white-space: nowrap;
    border-top: 0.5px solid #D9D9D9;
    line-height: 26px;
    font-size: 14px;
    font-weight: 350;
    padding: 0 14px;
    cursor: pointer;
    &:nth-of-type(1) {
      border: none;
    }
  }
}
.float-desc {
  box-sizing: border-box;
  background: #ffffff;
  box-shadow: -3px 0px 6px 0px rgba(0,0,0,0.16);
  border: 0.5px solid #DBDBDB;
  border-radius: 2px;
  position: fixed;
  z-index: 2;
  padding: 16px;
  .desc-item {
    display: flex;
    line-height: 18px;
    margin-top: 10px;
    &:nth-of-type(1) {
      margin-top: 0;
    }
    .label {
      font-size: 12px;
      font-weight: 400;
      color: #8b8b8b;
      margin-right: 8px;
    }
    .tag-list {
      display: flex;
      gap: 8px 4px;
      > div {
        padding: 0 6px;
        border-radius: 4px;
        color: #fff;
        font-size: 12px;
      }
    }
    .tag-text-list {
      .tag-text-item {
        display: flex;
        align-items: center;
        margin-top: 10px;
        &:nth-of-type(1) {
          margin-top: 0;
        }
        > div {
          padding: 0 6px;
          border-radius: 2px;
          color: #fff;
          font-size: 12px;
        }
        > span {
          font-size: 12px;
          font-weight: 400;
          color: #262626;
          margin-left: 8px;
        }
      }
    }
    .blue {
      background: #3984d9;
    }
    .green {
      background: #15af15;
    }
    .light-blue {
      background: #2cc5ff;
    }
    .red {
      background: #eb5757;
    }
    .yellow {
      background: #ffca37;
    }
  }
}
.operation-control-config {
  .card-header {
    height: 49px;
    border-bottom: 1px solid #dfdfdf;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .left-content {
      line-height: 49px;
      display: flex;
      align-items: center;
      cursor: pointer;
      span {
        padding-left: 8px;
        color: #262626;
        font-size: 14px;
        font-weight: 700;
      }
    }
  }
  .card-content {
    display: flex;
    align-items: stretch;
    height: calc(100% - 50px);
    border-top: 1px solid #efefef;
    .left-content {
      width: 339px;
      flex-shrink: 0;
      border-right: 1px solid #efefef;
      .nav-title {
        display: flex;
        align-items: center;
        height: 40px;
        padding: 10px 12px 0;
        background: #0e3b87;
        box-sizing: content-box;
        div {
          flex: 1;
          font-size: 14px;
          font-weight: 700;
          color: #ffffff;
          line-height: 40px;
          cursor: pointer;
          border-radius: 4px 4px 0 0;
          text-align: center;
          &.active {
            cursor: initial;
            color: #0e3b87;
            background: #fff;
          }
        }
      }
      .search-input {
        margin: 20px 0 10px 20px;
        width: calc(100% - 40px);
      }
      :deep(.tree) {
        margin: 0 20px;
        height: calc(100% - 130px);
        overflow-y: auto;
        > .el-tree-node > .el-tree-node__content {
          background: #f8f9ff;
        }
        .el-tree-node__content, .is-focusable {
          height: 50px;
        }
        .is-expanded {
          height: initial;
        }
      }
    }
    .right-content {
      flex: 1;
      padding: 20px 20px 20px;
      .table-header {
        background: #e9e9e9;
        font-size: 12px;
        font-weight: 700;
        color: #8c8c8c;
        line-height: 44px;
        display: flex;
        .header-item {
          flex-shrink: 0;
          box-sizing: border-box;
          padding: 0 14px;
        }
      }
      .table-body {
        height: calc(100% - 90px);
        overflow-y: auto;
        &::-webkit-scrollbar {
          display: none;
        }
        .body-item {
          .item-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 40px;
            width: 100%;
            padding-left: 8px;
            > div {
              display: flex;
              align-items: center;
              span {
                margin-left: 10px;
                font-size: 14px;
                font-weight: 400;
                color: #262626;
                line-height: 40px;
              }
            }
          }
          .item-row {
            display: flex;
            align-items: stretch;
            font-size: 12px;
            font-weight: 400;
            color: #262626;
            line-height: 16px;
            .col-item {
              background: #f8f9ff;
              min-height: 60px;
              display: flex;
              align-items: center;
              padding: 0 14px;
              &:nth-of-type(1), &:nth-of-type(2), &:nth-of-type(3) {
                background: #eef0fb;
              }
              .label-list {
                display: flex;
                align-items: center;
                flex-wrap: wrap;
                color: #fff;
                gap: 5px;
                .label-item {
                  font-size: 12px;
                  padding: 2px 4px;
                  border-radius: 2px;
                }
              }
              svg {
                cursor: pointer;
              }
            }
          }
        }
      }
    }
  }
}
</style>
