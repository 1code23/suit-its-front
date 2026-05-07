<template>
  <div class="more-class">
    <div class="left-content">
      <div class="search-content">
        <el-form inline :model="searchForm" class="search-form">
          <el-form-item>
            <el-input v-model="searchForm.name" placeholder="组合包名称" clearable >
              <template #suffix>
                <i class="el-icon el-input__icon" style="cursor: pointer" @click="search">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                    <path fill="currentColor" d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704z"></path>
                  </svg>
                </i>
              </template>
            </el-input>
          </el-form-item>
        </el-form>
        <el-button type="primary" @click="updateStrategy('add')">新增</el-button>
      </div>

      <el-table @cell-click="clickTableRow" :data="dataList" border stripe size="mini">
        <el-table-column prop="name" label="组合包名称"/>
        <el-table-column prop="count" label="已含策略"/>
        <el-table-column label="是否启用">
          <template #default="scope">
            <el-tag v-if="scope.row.enable" type="success">启用</el-tag>
            <el-tag v-else type="danger">停用</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="60">
          <template #default="scope">
            <svg @click.stop="changeMenuState($event, scope.row, true)" t="1732515188368" style="cursor: pointer;" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4284" width="14" height="14"><path d="M512 0a113.778 113.778 0 0 0-113.778 113.778A113.778 113.778 0 0 0 512 227.556a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 0zM398.222 910.222A113.778 113.778 0 0 0 512 1024a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 796.444a113.778 113.778 0 0 0-113.778 113.778z m0-398.222A113.778 113.778 0 0 0 512 625.778 113.778 113.778 0 0 0 625.778 512 113.778 113.778 0 0 0 512 398.222 113.778 113.778 0 0 0 398.222 512z" p-id="4285" fill="#696969"></path></svg>
          </template>
        </el-table-column>
      </el-table>

      <Pagination :total="paging.total" :limit="paging.pageSize" :page="paging.currPage" :pageSizes="[10, 15, 50, 100]" @pagination="currentChange"></Pagination>

      <div class="bottom-tips">停用后的策略将自动置于列表末尾</div>
    </div>

    <div class="right-content">
      <div class="top-info">
        <h4>{{ currRow.name || '' }}【已含策略：{{ currRow.count || 0 }}】</h4>
        <div class="info-text">{{ currRow.description || '' }}</div>
        <div class="btns">
          <el-button @click="clickConfig" type="primary">配置</el-button>
          <el-button type="primary">预览</el-button>
        </div>
      </div>

      <div class="tactics-content">
        <template v-if="configList.length>0">
        <div v-for="(item, index) in configList" :key="index" class="tactics-item">
          <div class="tactics-header">
            <h4>{{ item.deviceTypeName }}</h4>
          </div>
          <div v-for="(item1, index1) in item.children" :key="index1" class="desc-content">
            <div class="desc-header">
              <div class="desc-title">{{ item1.name }}</div>
              <div class="label-list">
                <div class="label-item active">{{ item1.typeStr }}</div>
                <div v-for="(item2, index2) in item1.sceneList" :key="index2" class="label-item">{{ item2 }}</div>
              </div>
            </div>
            <div class="desc-container">
              <div class="desc-text">
                <template v-if="item1.ruleList && item1.ruleList.length">
                <!-- <template v-if="item1.ruleList && item1.ruleList.length">
                  <div class="label">通过起点位置定位设备【双向路段】</div>
                  <div v-for="(item2, index2) in item1.ruleList" :key="index2" class="desc-info">
                    <div>距起点位置</div>
                    <div>{{ item2.minDistance || 0 }}m - {{ item2.maxDistance || 0 }}m</div>
                    <div>{{ item2.controlCommandName || '' }}</div>
                  </div>
                </template> -->
                <template v-if="item1.locationType=='distanceSelectedDevice'">
                  <div class="label">通过起点位置定位设备【{{item1.useLane?'车道级管控:是':'车道级管控:否'}}】</div>
                  <div v-for="(item2, index2) in item1.ruleList" :key="index2" class="desc-info">
                    <div>距起点位置</div>
                    <div>{{ item2.minDistance || 0 }}m - {{ item2.maxDistance || 0 }}m</div>
                    <div v-if="!deviceTypeArray.includes(item1.deviceTypeCode)">{{item2.controlName}}&nbsp;&nbsp;{{item2.controlType=='control'?item2.controlCommandName:item2.controlValue}}</div>
                    <div v-else>{{item2.controlCommandName}}</div>
                    <div v-if="!deviceTypeArray.includes(item1.deviceTypeCode)">{{item1.controlType=='control'?'遥控量':'遥调量'}}</div>
                  </div>
                </template>
                <template v-if="item1.locationType=='mileageSelectedDevice'">
                  <div class="label">通过起止里程号定位设备</div>
                  <div v-for="(item2, index2) in item1.ruleList" :key="index2" class="desc-info">
                    <div>起止里程号</div>
                    <div>{{item2.startMileageName}} - {{item2.endMileageName}}</div>
                    <div v-if="!deviceTypeArray.includes(item1.deviceTypeCode)">{{item2.controlName}}&nbsp;&nbsp;{{item2.controlType=='control'?item2.controlCommandName:item2.controlValue}}</div>
                    <div v-else>{{item2.controlCommandName}}</div>
                    <div v-if="!deviceTypeArray.includes(item1.deviceTypeCode)">{{item1.controlType=='control'?'遥控量':'遥调量'}}</div>
                  </div>
                </template>
                <template v-if="item1.locationType=='structureSelectedDevice'">
                  <div class="label">通过项目空间定位设备【{{item1.useLane?'车道级管控:是':'车道级管控:否'}}】</div>
                  <div v-for="(item2, index2) in item1.ruleList" :key="index2" class="desc-info">
                    <div>路段名称</div>
                    <div>{{item2.structureName}}</div>
                    <div v-if="!deviceTypeArray.includes(item1.deviceTypeCode)">{{item2.controlName}}&nbsp;&nbsp;{{item2.controlType=='control'?item2.controlCommandName:item2.controlValue}}</div>
                    <div v-else>{{item2.controlCommandName}}</div>
                    <div v-if="!deviceTypeArray.includes(item1.deviceTypeCode)">{{item1.controlType=='control'?'遥控量':'遥调量'}}</div>
                  </div>
                </template>
                </template>
                <div v-else class="empty">
                  <img src="@/assets/img/icon-null.png" alt="..." />
                  <div>尚未配置策略方案</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </template>
        <div v-if="!configList.length" class="empty">
          <img src="@/assets/img/icon-null.png" alt="..." />
          <div>尚未选中组合包或未配置策略方案</div>
        </div>
      </div>
    </div>

    <div ref="menuListRef" class="menu-list" :style="{display: isShowMenu ? 'initial' : 'none'}">
      <div v-for="(item, index) in menuList" :key="index" @click="handleClickMenuItem(item)" :style="{color: item.color}" class="menu-item">{{ item.name }}</div>
    </div>

    <el-dialog class="dialog" v-model="multiDialogVisible" title="多类设备组合包" width="500" :before-close="handleClose" :append-to-body="false">
      <el-form :model="multiDialogForm" ref="multiFormRef" class="dialgo-form" :rules="rules">
        <el-form-item label-position="top" label="组合包名称" prop="name">
          <el-input v-model="multiDialogForm.name" placeholder="请输入组合包名称"/>
        </el-form-item>
        <el-form-item label-position="top" label="描述" prop="description">
          <el-input v-model="multiDialogForm.description" placeholder="请输入描述信息"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="saveStrategy">提交</el-button>
          <el-button @click="multiDialogVisible = false">取消</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog class="dialog h-80" style="width: 1340px;" v-model="dialogVisible" title="配置组合包" :before-close="handleClose" :append-to-body="false">
      <div class="dialog-content">
        <div class="left-content">
          <div class="top-table-content">
            <h4>全部策略</h4>
            <el-form inline :model="dialogSearchForm" class="search-form">
              <el-form-item>
                <el-input v-model="dialogSearchForm.name" placeholder="策略名称" clearable >
                  <template #suffix>
                    <i class="el-icon el-input__icon" style="cursor: pointer" @click="dialogSearch">
                      <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                        <path fill="currentColor" d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704z"></path>
                      </svg>
                    </i>
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item>
                <el-select v-model="dialogSearchForm.purpose" placeholder="策略用途" clearable @change="search">
                  <el-option v-for="(item, index) in strategyPurposeList" :key="index" :label="item.name" :value="item.code" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-select v-model="dialogSearchForm.scene" placeholder="策略场景" clearable @change="search">
                  <el-option v-for="(item, index) in strategySceneList" :key="index" :label="item.name" :value="item.code" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-tree-select v-model="dialogSearchForm.deviceType" :data="monitorDeviceTypes" placeholder="测控设备类型" :render-after-expand="false" @change="search"/>
              </el-form-item>
            </el-form>
            <el-table ref="selectTableRef" @selection-change="handleSelectionChange" @cell-click="row => tableRowClick(row, false)" :data="dialogDataList" border stripe size="mini" height="186">
              <el-table-column type="selection" :selectable="() => !isLoading" width="55" label="选择" />
              <el-table-column prop="name" label="策略名称"/>
              <el-table-column prop="deviceTypeName" label="设备类型"/>
              <el-table-column prop="type" label="管控类型"/>
              <el-table-column prop="enable" label="是否启用">
                <template #default="scope">
                  <el-tag v-if="scope.row.enable" type="success">启用</el-tag>
                  <el-tag v-else type="danger">停用</el-tag>
                </template>
              </el-table-column>
            </el-table>
            <Pagination :total="dialogPaging.total" :limit="dialogPaging.pageSize" :page="dialogPaging.currPage" :pageSizes="[10, 15, 50, 100]" @pagination="dialogCurrentChange"></Pagination>
          </div>

          <div class="desc-item-content">
            <div class="desc-content">
              <div class="desc-header">
                <div class="label-list">
                  <div class="label-item active">{{ selectedStrategyItem?.configData?.typeStr || '' }}</div>
                  <div v-for="(item, index) in selectedStrategyItem?.configData?.sceneList" :key="index" class="label-item">{{ item || '' }}</div>
                </div>
              </div>
<!-- 左侧底部单个预览 -->
              <div class="desc-container">
                <div class="desc-text">
                  <template v-if="selectedStrategyItem.configData">
                  <!-- <template v-if="selectedStrategyItem.configData?.ruleList && selectedStrategyItem?.configData?.ruleList.length">
                    <div class="label">通过起点位置定位设备【双向路段】</div>
                    <div v-for="(item, index) in selectedStrategyItem?.configData?.ruleList" :key="index" class="desc-info">
                      <div>距起点位置</div>
                      <div>{{ item.minDistance || 0 }}m - {{ item.maxDistance || 0 }}m</div>
                      <div>{{ item.controlCommandName || '' }}</div>
                    </div>
                  </template> -->
                    <template v-if="selectedStrategyItem.configData?.ruleList && selectedStrategyItem?.configData?.ruleList.length&&selectedStrategyItem.configData.locationType=='distanceSelectedDevice'">
                      <div class="label">通过起点位置定位设备【{{selectedStrategyItem.configData.useLane?'车道级管控:是':'车道级管控:否'}}】</div>
                      <div v-for="(item, index) in selectedStrategyItem?.configData?.ruleList" :key="index" class="desc-info">
                        <div>距起点位置</div>
                        <div>{{ item.minDistance || 0 }}m - {{ item.maxDistance || 0 }}m</div>
                        <!-- <div>{{ item.controlCommandName || '' }}</div> -->
                        <div v-if="!deviceTypeArray.includes(selectedStrategyItem.configData.deviceTypeCode)">{{item.controlName}}&nbsp;&nbsp;{{item.controlType=='control'?item.controlCommandName:item.controlValue}}</div>
                        <div v-else>{{item.controlCommandName}}</div>
                        <div v-if="!deviceTypeArray.includes(selectedStrategyItem.configData.deviceTypeCode)">{{selectedStrategyItem.configData.controlType=='control'?'遥控量':'遥调量'}}</div>
                      </div>
                    </template>
                    <template v-if="selectedStrategyItem.configData?.ruleList && selectedStrategyItem?.configData?.ruleList.length&&selectedStrategyItem.configData.locationType=='mileageSelectedDevice'">
                      <div class="label">通过起止里程号定位设备</div>
                      <div v-for="(item, index) in selectedStrategyItem?.configData?.ruleList" :key="index" class="desc-info">
                        <div>起止里程号</div>
                        <div>{{item.startMileageName}} - {{item.endMileageName}}{{}}</div>
                        <div v-if="!deviceTypeArray.includes(selectedStrategyItem.configData.deviceTypeCode)">{{item.controlName}}&nbsp;&nbsp;{{item.controlType=='control'?item.controlCommandName:item.controlValue}}</div>
                        <div v-else>{{item.controlCommandName}}</div>
                        <div v-if="!deviceTypeArray.includes(selectedStrategyItem.configData.deviceTypeCode)">{{selectedStrategyItem.configData.controlType=='control'?'遥控量':'遥调量'}}</div>
                      </div>
                    </template>
                     <template v-if="selectedStrategyItem.configData?.ruleList && selectedStrategyItem?.configData?.ruleList.length&&selectedStrategyItem.configData.locationType=='structureSelectedDevice'">
                      <div class="label">通过项目空间定位设备【{{selectedStrategyItem.configData.useLane?'车道级管控:是':'车道级管控:否'}}】</div>
                      <div v-for="(item, index) in selectedStrategyItem?.configData?.ruleList" :key="index" class="desc-info">
                        <div>路段名称</div>
                        <div>{{item.structureName}}</div>
                        <div v-if="!deviceTypeArray.includes(selectedStrategyItem.configData.deviceTypeCode)">{{item.controlName}}&nbsp;&nbsp;{{item.controlType=='control'?item.controlCommandName:item.controlValue}}</div>
                        <div v-else>{{item.controlCommandName}}</div>
                        <div v-if="!deviceTypeArray.includes(selectedStrategyItem.configData.deviceTypeCode)">{{selectedStrategyItem.configData.controlType=='control'?'遥控量':'遥调量'}}</div>
                      </div>
                    </template>
                    <template v-if="!selectedStrategyItem.configData.ruleList">
                       <div class="empty">
                          <img src="@/assets/img/icon-null.png" alt="..." />
                          <div>尚未配置策略方案</div>
                        </div>
                    </template>
                  </template>
                  <div v-else class="empty">
                    <img src="@/assets/img/icon-null.png" alt="..." />
                    <div>{{ !selectedStrategyItem.configData ? '未选中策略' : '尚未配置策略方案' }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="right-content">
          <div class="title-header">
            <h4>已添加策略</h4>
            <div>小贴士：组合包中<span>无法</span>为同个设备类型<span>添加多个</span>不同策略。</div>
          </div>

          <div class="tactics-content">
            <div v-for="(item, index) in selectionList" :key="index" class="tactics-item">
              <div class="tactics-header">
                <h4>{{ item.deviceTypeName || '' }}</h4>
                <el-button @click="removeSelectItem(item, index)">移除</el-button>
              </div>
              <div class="desc-content">
                <div class="desc-header">
                  <div class="desc-title">{{ item.name || '' }}</div>
                  <div class="label-list">
                    <div class="label-item active">{{ item?.configData?.typeStr || '' }}</div>
                    <div v-for="(item1, index1) in item?.configData?.sceneList" :key="index1" class="label-item">{{ item1 || '' }}</div>
                  </div>
                </div>
<!-- 配置组合包右侧预览 -->
                <div class="desc-container">
                  <div class="desc-text">
                    <template v-if="item?.configData">
                      <template v-if="item?.configData.ruleList&&item?.configData.locationType=='distanceSelectedDevice'">
                        <div class="label">通过起点位置定位设备【{{item.configData.locationType.useLane?'车道级管控:是':'车道级管控:否'}}】</div>
                        <div v-for="(item1, index1) in item?.configData?.ruleList" :key="index1" class="desc-info">
                          <div>距起点位置</div>
                          <div>{{ item1.minDistance || 0 }}m - {{ item1.maxDistance || 0 }}m</div>
                          <div v-if="!deviceTypeArray.includes(item.configData.deviceTypeCode)">{{item1.controlName}}&nbsp;&nbsp;{{item1.controlType=='control'?item1.controlCommandName:item1.controlValue}}</div>
                          <div v-else>{{item1.controlCommandName}}</div>
                          <div v-if="!deviceTypeArray.includes(item.configData.deviceTypeCode)">{{item.configData.controlType=='control'?'遥控量':'遥调量'}}</div>
                        </div>
                      </template>
                      <template v-if="item?.configData.ruleList&&item?.configData.locationType=='mileageSelectedDevice'">
                        <div class="label">通过起止里程号定位设备</div>
                        <div v-for="(item1, index1) in item?.configData?.ruleList" :key="index1" class="desc-info">
                          <div>起止里程号</div>
                          <div>{{ item1.startMileageName }} - {{ item1.endMileageName }}</div>
                          <div v-if="!deviceTypeArray.includes(item.configData.deviceTypeCode)">{{item1.controlName}}&nbsp;&nbsp;{{item1.controlType=='control'?item1.controlCommandName:item1.controlValue}}</div>
                          <div v-else>{{item1.controlCommandName}}</div>
                          <div v-if="!deviceTypeArray.includes(item.configData.deviceTypeCode)">{{item.configData.controlType=='control'?'遥控量':'遥调量'}}</div>
                        </div>
                      </template>
                       <template v-if="item?.configData.ruleList&&item?.configData.locationType=='structureSelectedDevice'">
                        <div class="label">通过起止里程号定位设备【{{item.configData.locationType.useLane?'车道级管控:是':'车道级管控:否'}}】</div>
                        <div v-for="(item1, index1) in item?.configData?.ruleList" :key="index1" class="desc-info">
                          <div>路段名称</div>
                          <div>{{ item1.structureName }}</div>
                          <div v-if="!deviceTypeArray.includes(item.configData.deviceTypeCode)">{{item1.controlName}}&nbsp;&nbsp;{{item1.controlType=='control'?item1.controlCommandName:item1.controlValue}}</div>
                          <div v-else>{{item1.controlCommandName}}</div>
                          <div v-if="!deviceTypeArray.includes(item.configData.deviceTypeCode)">{{item.configData.controlType=='control'?'遥控量':'遥调量'}}</div>
                        </div>
                      </template>
                      <template v-if="!item.configData.ruleList">
                        <div class="empty">
                          <img src="@/assets/img/icon-null.png" alt="..." />
                          <div>尚未配置策略方案</div>
                        </div>
                      </template>
                      <!-- <template v-if="item?.configData?.ruleList && item?.configData?.ruleList.length">
                        <div class="label">通过起点位置定位设备【双向路段】</div>
                        <div v-for="(item1, index1) in item?.configData?.ruleList" :key="index1" class="desc-info">
                          <div>距起点位置</div>
                          <div>{{ item1.minDistance || 0 }}m - {{ item1.maxDistance || 0 }}m</div>
                          <div>{{ item1.controlCommandName || '' }}</div>
                        </div>
                      </template> -->
                    </template>
                    <div v-else class="empty">
                      <img src="@/assets/img/icon-null.png" alt="..." />
                      <div>尚未配置策略方案</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="selectionList.length == 0" class="empty">
              <img src="@/assets/img/icon-null.png" alt="..." />
              <div>尚未选择策略方案</div>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submit">提交</el-button>
          <el-button @click="dialogVisible = false">取消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {ref, onMounted, onBeforeUnmount, reactive, getCurrentInstance, nextTick} from "vue";
import { Search } from '@element-plus/icons-vue'
import {ElMessage, ElMessageBox, FormRules} from "element-plus";
import useStore from "@/store";
import {paginationObject} from "@/types";
import {listToTree} from "@/utils";

const { app } = useStore();
const { proxy }:any = getCurrentInstance();
const projectId = app.projectId;
const searchForm = ref<any>({})
const dialogSearchForm = ref<any>({})
const multiDialogForm = ref<any>({})
const multiFormRef = ref<any>(null)
const selectTableRef = ref<any>(null)
const isLoading = ref<boolean>(false)
const multiDialogVisible = ref<boolean>(false)
const dialogVisible = ref<boolean>(false)
const currRow = ref<any>({})
const selectionList = ref<Array<any>>([])
const configList = ref<Array<any>>([])
const dataList = ref<Array<any>>([])
const dialogDataList = ref<Array<any>>([])
const isShowMenu = ref<boolean>(false)
const menuList = ref<Array<any>>([])
const monitorDeviceTypes = ref<Array<any>>([])
const menuListRef = ref<any>(null)
const selectedStrategyItem = ref<any>({});
const strategyPurposeList = ref<Array<any>>(app.dictMap['strategy_purpose'])
const strategySceneList = ref<Array<any>>(app.dictMap['strategy_scene'])
const operateType = ref<string>('')
// const deviceTypeArray = ref(['E_JT_XBZ','E_JT_XSB']);//情报板
// const deviceTypeArray = ref(['E_JT_XSB','E_JT_XBZ_HWY','E_JT_XBZ_MXP','E_JT_XBZ_XBX','E_JT_XBZ_DNX','E_JT_XBZ_FWQ']);//情报板
const deviceTypeArray = ref(app.sysParamsMap['IntelligenceBoard']?app.sysParamsMap['IntelligenceBoard'].split(','):[]);//情报板
const paging = ref<any>({
  currPage: 1,
  pageSize: 10,
  total: 0
})
const dialogPaging = ref<any>({
  currPage: 1,
  pageSize: 10,
  total: 0
})
const rules = reactive<FormRules<any>>({
  name: [ { required: true, message: '请输入组合包名称', trigger: 'blur' } ],
  description: [ { required: true, message: '请输入描述信息', trigger: 'blur' } ],
})

onBeforeUnmount(() => {
  document.removeEventListener("click", clickDocument)
})

const clickDocument = () => {
  changeMenuState(null, null, false)
}

const handleClose = (done: () => void) => {
  done()
}

const changeMenuState = (event: any, data: any, isShow: boolean) => {
  if (!isShow) {
    isShowMenu.value = isShow;
    return;
  }
  menuList.value = [
    { name: '编辑' },
    { name: data.enable ? '停用' : '启用' },
    { name: '复制' },
    { name: '删除', color: 'red' }
  ]
  currRow.value = data
  isShowMenu.value = isShow;
  const clientHeight = document.body.clientHeight || 0
  const height = menuList.value.length * 26
  let { clientY, clientX } = event
  if (clientY + height >= clientHeight) {
    clientY = clientY - height
  }
  menuListRef.value.style.top = clientY + 'px';
  menuListRef.value.style.left = clientX + 'px';
}

const handleClickMenuItem = (item: any) => {
  if (item.name === '编辑') {
    updateStrategy('edit', currRow.value)
  }
  else if (item.name === '启用') {
    updateStrategy('enable', currRow.value)
  }
  else if (item.name === '停用') {
    updateStrategy('unable', currRow.value)
  }
  else if (item.name === '复制') {
    updateStrategy('copy', currRow.value)
  }
  else if (item.name === '删除') {
    removeTableRow()
  }
}

const removeTableRow = () => {
  let message = ''
  if (currRow.value.count) {
    message = '已有组合包/运营管控预案关联了该策略，删除后组合包/运营管控预案中的策略也将被移除。确定要删除该策略吗?'
  } else {
    message = '确定要删除该策略组合包吗?'
  }
  ElMessageBox.confirm(message, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  }).then(async () => {
    const api = await proxy.$api()
    const res = await api.api.opControlGroupRest.remove.request({ id: currRow.value.id })
    if(res && res.success) {
      selectedStrategyItem.value = {}
      configList.value = []
      currRow.value = {}
      search()
      ElMessage.success(res.message);
    } else {
      res && ElMessage.error(res.message);
    }
  })
}

// 启用、停用、新增、编辑、复制
const updateStrategy = (type:any, item:any) => {
  operateType.value = type
  // 初始化表单
  multiDialogForm.value = {
    id: undefined,
    name: '',
    description: '',
    enable: undefined
  };

  // 启用、停用
  if(type === 'enable' || type === 'unable') {
    let message = ''
    const isEnable = type === 'enable'
    isEnable && (message = '确定启用该组合包吗？启用后，不影响组合包中的单类设备策略的启停状态。')
    !isEnable && (message = '确定停用该组合包吗？停用后，不影响组合包中的单类设备策略的启停状态。')
    multiDialogForm.value.id = item.id;
    multiDialogForm.value.enable = isEnable;

    ElMessageBox.confirm(message, '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    }).then(async () => {
      saveStrategy(true)
    }).catch(() => ElMessage.info(isEnable ? '已取消启用': '已取消停用'))
    return
  }

  // 新增、编辑、复制
  if(item) {
    item.name && (multiDialogForm.value.name = item.name);
    item.description && (multiDialogForm.value.description = item.description);
  }

  switch (type) {
    case 'edit':
      multiDialogForm.value.id = item.id;
      break;
    case 'copy':
      multiDialogForm.value.id = item.id;
      break;
    case 'add':
      multiDialogForm.value.enable = false;
      break;
  }
  multiDialogVisible.value = true
};

// 保存多类设备策略配置
const saveStrategy = async (isJump = false) => {
  let valid = true
  if (!isJump) {
    valid = await multiFormRef.value.validate()
  }
  if (valid) {
    // 保存参数准备
    const {id, name, description, enable} = multiDialogForm.value
    const api = await proxy.$api()
    let params:any = {}

    projectId && (params['projectId'] = projectId)
    name && (params['name'] = name)
    description && (params['description'] = description)
    id && (params['id'] = id)
    enable !== undefined && (params['enable'] = enable)

    // 执行保存操作
    let res
    if (operateType.value === 'copy') {
      res = await api.api.opControlGroupRest.duplicate.request(params)
    } else {
      res = await api.api.opControlGroupRest.save.request(params)
    }
    if(res && res.success) {
      search()
      ElMessage.success(res.message);
      multiDialogVisible.value = false
    } else {
      if(res) ElMessage.error(res.message);
    }
  }
}

const search = () => {
  currRow.value = {}
  configList.value = []
  paging.value.currPage = 1
  paging.value.total = 0
  getTableList()
}

const dialogSearch = () => {
  dialogPaging.value.currPage = 1
  dialogPaging.value.total = 0
  getDialogTableList()
}

const getTableList = async () => {
  dataList.value = []
  const { name } = searchForm.value
  const { currPage, pageSize } = paging.value
  const api = await proxy.$api()
  const res = await api.api.opControlGroupRest.list.request({
    currPage,
    pageSize,
    params: {
      name
    }
  })
  if(res && res.success) {
    dataList.value = res.result.list || []
    paging.value.total = res.result.total
  } else {
    res && ElMessage.error(res.message);
  }
}

const clickTableRow = (row: any) => {
  currRow.value = row
  getConfigList()
}

const getConfigList = async () => {
  if (!currRow.value.id) {
    return
  }
  configList.value = []
  const api = await proxy.$api()
  const res = await api.api.opControlGroupRest.getConfig.request({ id: currRow.value.id })
  if(res && res.success) {
    const tempArray = [] as Array<any>
    if (Array.isArray(res.result.strategyList)) {
      for (const item of res.result.strategyList) {
        const index = tempArray.findIndex(item1 => item1.deviceTypeId === item.deviceTypeId)
        let typeStr = ''
        let temp = null as any
        const sceneList = [] as Array<any>
        if (item.type) {
          temp = strategyPurposeList.value.find(item1 => item1.code === item.type)
          typeStr = temp ? temp.name : ''
        }
        for (let i = 0; i < 6; i++) {
          if (item[`ex${i + 1}`]) {
            temp = strategySceneList.value.find(item1 => item1.code === item[`ex${i + 1}`])
            if (temp) {
              sceneList.push(temp.name)
            }
          }
        }
        const data = { ...item, typeStr, sceneList }
        if (index !== -1) {
          tempArray[index].children.push(data)
        } else {
          tempArray.push({ deviceTypeId: item.deviceTypeId, deviceTypeName: item.deviceTypeName, id: item.id, children: [data] })
        }
      }
    }
    configList.value = tempArray
  } else {
    res && ElMessage.error(res.message);
  }
}

function currentChange(val: paginationObject) {
  paging.value.currPage = val.page;
  paging.value.pageSize = val.limit;
  getTableList()
}
function dialogCurrentChange(val: paginationObject) {
  dialogPaging.value.currPage = val.page;
  dialogPaging.value.pageSize = val.limit;
  getDialogTableList()
}
const clickConfig = () => {
  if (!currRow.value || !currRow.value.id) {
    return
  }
  selectedStrategyItem.value = {}
  selectTableRef.value?.clearSelection()
  selectionList.value = configList.value.map(item => item.children).flat().map(item => ({ ...item, configData: item }))
  dialogSearch()
  dialogVisible.value = true
}

const getDialogTableList = async () => {
  dialogDataList.value = []
  const { currPage, pageSize } = dialogPaging.value
  const { name, purpose, scene, deviceType } = dialogSearchForm.value
  const api = await proxy.$api()
  const res = await api.api.opControlStrategyRest.list.request({
    currPage,
    pageSize,
    params: { name, purpose, scene, deviceType }
  })
  if(res && res.success) {
    dialogPaging.value.total = res.result.total
    dialogDataList.value = (res.result.list || []).map(item => {
      const dic = strategyPurposeList.value.find(item1 => item1.code === item.type);
      return {
        ...item,
        type: dic ? dic.name : ''
      }
    })
    isLoading.value = true
    nextTick(() => {
      for (const item of selectionList.value) {
        const temp = dialogDataList.value.find(item1 => item1.id === item.id)
        if (temp) {
          selectTableRef.value?.toggleRowSelection(temp, true)
        }
      }
      isLoading.value = false
    })
  } else {
    res && ElMessage.error(res.message);
  }
}

// 提前获取测控设备类型数据
async function getMonitorDeviceTypeData(){
  const api = await proxy.$api()
  const res = await api.api.deviceTypeRest.list.request({currPage: 1, pageSize: 1000, params: {}})
  if(res.result) {
    const flatData = res.result.list.map((i: any) => ({...i, pid:i.parentId, label: i.name, value: i.id+'-'+i.name }))
    monitorDeviceTypes.value = listToTree(flatData)
  }
}

// 选中单条策略
const tableRowClick = async (row: any, isJump = false) => {
  if (!isJump && (isLoading.value || row.configData)) {
    selectedStrategyItem.value = row
    return
  }
  isLoading.value = true
  //获取单类策略的策略配置todo
  const api = await proxy.$api();
  const res = await api.api.opControlStrategyRest.getConfig.request({
    id: row.id
  });
  if (res && res.success) {
    let typeStr = ''
    let temp = null as any
    const sceneList = [] as Array<any>
    if (res.result.type) {
      temp = strategyPurposeList.value.find(item => item.code === res.result.type)
      typeStr = temp ? temp.name : ''
    }
    for (let i = 0; i < 6; i++) {
      if (res.result[`ex${i + 1}`]) {
        temp = strategySceneList.value.find(item => item.code === res.result[`ex${i + 1}`])
        if (temp) {
          sceneList.push(temp.name)
        }
      }
    }
    row.configData = { ...res.result, typeStr, sceneList }
    selectedStrategyItem.value = row
    if (isJump) {
      return { ...row, configData: { ...res.result, typeStr, sceneList } }
    }
  } else {
    ElMessage.error(res.message);
    if (isJump) {
      return null
    }
  }
  isLoading.value = false
};

const handleSelectionChange = async (arr) => {
  if (isLoading.value) {
    return
  }
  isLoading.value = true
  const selects = selectTableRef.value.getSelectionRows() || []
  for (const item of dialogDataList.value) {
    const temp = selects.find(item1 => item1.id === item.id)
    const index = selectionList.value.findIndex(item1 => item1.id === item.id)
    // 添加....
    if (temp && index === -1) {
      let data = item
      if (!selectionList.value[index]?.configData) {
        data = await tableRowClick(item, true)
      }
      selectionList.value.push(data)
    }
    // 删除....
    else if (!temp && index !== -1) {
      selectionList.value.splice(Number(index), 1)
    }
  }
  isLoading.value = false
}

const removeSelectItem = (item: any, index: number) => {
  selectionList.value.splice(index, 1)
  const temp = dialogDataList.value.find(item1 => item1.id === item.id)
  if (temp) {
    selectTableRef.value?.toggleRowSelection(temp, false)
  }
}

const submit = async () => {
  if (isLoading.value) {
    return
  }
  isLoading.value = true
  // 校验...
  const deviceTypeIds = selectionList.value.map(item => item.deviceTypeId)
  if (deviceTypeIds.length !== [...new Set(deviceTypeIds)].length) {
    ElMessage.error('组合包中无法为同个设备类型添加多个不同策略。')
    isLoading.value = false
    return
  }
  const strategyList = [] as Array<any>
  for(const item of configList.value) {
    const temp = selectionList.value.find(item1 => item1.id === item.id)
    if (!temp) {
      strategyList.push({ id: item.id, useDel: true })
    }
  }
  for (const item of selectionList.value) {
    const temp = strategyList.find(item1 => item1.id === item.id)
    if (!temp) {
      strategyList.push({ id: item.id })
    }
  }
  // 接口调用...
  const api = await proxy.$api()
  const res = await api.api.opControlGroupRest.saveConfig.request({
    id: currRow.value.id,
    strategyList
  })
  if(res && res.success) {
    dialogVisible.value = false
    getTableList()
    getConfigList()
    ElMessage.success(res.message);
  } else {
    res && ElMessage.error(res.message);
  }
  isLoading.value = false
}

onMounted(() => {
  document.addEventListener("click", clickDocument)
  getMonitorDeviceTypeData()
  search()
})
</script>

<style lang="scss">
.more-class {
  .el-table .el-table__body .el-table__row td .cell {
    padding: 0 12px !important;
  }
  .el-table__header-wrapper .el-checkbox__input {
    display: none !important;
  }
  .el-dialog.h-80 {
    max-height: 80vh !important;
    .el-dialog__body {
      max-height: calc(80vh - 150px) !important;
      height: calc(80vh - 150px) !important;
    }
  }
}
</style>
<style scoped lang="scss">
.more-class {
  display: flex;
  align-items: stretch;
  height: calc(100% - 49px) !important;
  > .left-content {
    border-right: 1px solid #d9d9d9;
    flex: 1;
    .search-content {
      margin: 0 20px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      :deep(.el-button) {
        margin-top: 20px;
      }
    }
    .search-form {
      :deep(.el-form-item .el-form-item__content .el-input) {
        width: 200px !important;
      }
      :deep(.el-form-item .el-form-item__content .el-select) {
        width: 140px !important;
      }
      :deep(.el-form-item) {
        margin-top: 20px;
        margin-right: 10px;
      }
    }
    :deep(.el-table) {
      width: calc(100% - 24px);
      margin: auto;
      margin-bottom: 24px;
      // 背景样式
      .el-table__inner-wrapper
      .el-table__header-wrapper
      table
      thead
      > tr
      > th:nth-of-type(1)
      .cell {
        padding: 0 12px !important;
      }
      .el-table__header-wrapper .el-table__cell {
        background-color: #e1e1e1 !important;
      }
      .el-table__row:hover .el-table__cell {
        background-color: #eaeaea !important;
      }
      .el-table__cell {
        background-color: #fff !important;
      }
      .el-table__row--level-0 .el-table__cell {
        background-color: #fafafa !important;
      }
    }
    .bottom-tips {
      display: flex;
      align-items: center;
      margin-left: 24px;
      font-size: 12px;
      font-weight: 700;
      color: #262626;
      line-height: 16px;
      &::before {
        width: 8px;
        height: 8px;
        content: "";
        display: block;
        background: #1156be;
        border-radius: 50%;
        margin-right: 8px;
      }
    }
    :deep(.pagination-container) {
      display: block;
      float: initial !important;
      padding-bottom: 20px !important;
    }
  }
  > .right-content {
    flex: 1;
    .top-info {
      padding: 24px;
      border-bottom: 1px solid #d9d9d9;
      h4 {
        margin: 0;
        font-size: 14px;
        font-weight: 700;
        color: #000;
      }
      .info-text {
        font-size: 12px;
        line-height: 17px;
        margin: 10px 0;
      }
      .btns {
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
    }
    .tactics-content {
      padding: 24px;
      box-sizing: border-box;
      height: calc(100% - 140px);
      overflow-y: auto;
      &::-webkit-scrollbar {
        display: none;
      }
      .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
        div {
          margin-top: 5px;
          font-size: 12px;
          font-weight: 400;
          color: #262626;
          line-height: 17px;
        }
        img {
          width: 56px;
        }
      }
    }
  }
}
.dialog {
  .dialog-content {
    display: flex;
    align-items: stretch;
    .left-content {
      border-right: 1px solid #d9d9d9;
      width: 627px;
      max-width: 627px;
      box-sizing: border-box;
      flex-shrink: 0;
      margin: 0;
      .top-table-content {
        border-bottom: 1px solid #d9d9d9;
        padding: 0 25px;
      }
      h4 {
        font-size: 14px;
        font-weight: 700;
        color: #333333;
        line-height: 60px;
      }
      .search-form {
        margin-bottom: 14px;
        :deep(.el-form-item) {
          margin-top: 0;
          margin-right: 7px;
          width: 138px !important;
          &:last-of-type {
            margin-right: 0;
          }
        }
      }
      .el-table {
        margin-top: 0;
        :deep(.el-table__empty-block) {
          min-height: initial !important;
          height: 100% !important;
          background-size: 35% 100%;
        }
      }
      :deep(.pagination-container) {
        display: block;
        float: initial !important;
        padding-bottom: 20px !important;
      }
    }
    .right-content {
      padding: 0 25px;
      flex: 1;
      .title-header {
        height: 56px;
        line-height: 56px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        h4 {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #333333;
        }
        div {
          font-size: 14px;
          font-weight: 400;
          color: #333333;
          span {
            color: #ff2c2c;
          }
        }
      }
      .tactics-content {
        height: calc(100% - 56px);
        overflow-y: auto;
        &::-webkit-scrollbar {
          display: none;
        }
        .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
        div {
          margin-top: 5px;
          font-size: 12px;
          font-weight: 400;
          color: #262626;
          line-height: 17px;
        }
        img {
          width: 56px;
        }
      }
      }
    }
  }
  .dialgo-form {
    padding: 0 30px 30px;
  }
}
.desc-item-content {
  padding: 0 25px 30px;
  .desc-content {
    border: none;
  }
  .desc-header {
    padding-left: 0 !important;
    background: #fff !important;
    height: 24px;
    line-height: 24px;
    margin: 24px 0;
    width: 100% !important;
    max-width: initial !important;
    .label-list {
      max-width: inherit !important;
    }
  }
  .desc-text {
    padding: 0 !important;
  }
}
.desc-content {
  margin-bottom: 20px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  .desc-header {
    height: 40px;
    background: #e9e9e9;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-left: 20px;
    .desc-title {
      line-height: 40px;
      font-size: 12px;
      font-weight: 700;
      color: #000000;
      flex-shrink: 0;
    }
    .label-list {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      overflow-x: auto;
      max-width: 70%;
      &::-webkit-scrollbar {
        display: none;
      }
      .label-item {
        flex-shrink: 0;
        margin-right: 10px;
        background: #ee9f18;
        border-radius: 2px;
        font-size: 12px;
        font-weight: 400;
        color: #ffffff;
        line-height: 24px;
        padding: 0 12px;
        &.active {
          background: #37a51c;
        }
      }
    }
  }
  .desc-container {
    display: flex;
    .desc-text {
      flex: 1;
      padding: 12px 20px;
      .label {
        font-size: 12px;
        font-weight: 700;
        color: #262626;
        line-height: 16px;
        display: flex;
        align-items: center;
        &::before {
          width: 8px;
          height: 8px;
          content: "";
          display: block;
          background: #1156be;
          border-radius: 50%;
          margin-right: 8px;
        }
      }
      .desc-info {
        margin-left: 16px;
        margin-top: 10px;
        font-size: 12px;
        font-weight: 400;
        color: #262626;
        line-height: 16px;
        display: flex;
        align-items: center;
        > div {
          &:nth-of-type(1) {
            width: 80px;
          }
          &:nth-of-type(2) {
            width: 193px;
          }
          &:nth-of-type(3) {
            width: 193px;
          }
        }
      }
      .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
        div {
          margin-top: 5px;
          font-size: 12px;
          font-weight: 400;
          color: #262626;
          line-height: 17px;
        }
        img {
          width: 56px;
        }
      }
    }
  }
}
.tactics-item {
  .tactics-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fafafa;
    border-radius: 4px;
    line-height: 36px;
    padding: 0 20px;
    margin-bottom: 12px;
    h4 {
      margin: 0;
      font-size: 12px;
      font-weight: 700;
      color: #000000;
    }
  }
}
:deep(.el-form-item__label) {
  text-align-last: initial;
}
:deep(.el-dialog) {
  .el-dialog__header {
    height: 50px;
    line-height: 50px;
    background-color: #fafafa;
    padding: 0 16px 0 19px !important;
    display: flex;
    align-items: center;
    justify-content: space-between;
    > button {
      position: static;
    }
  }
  .el-dialog__body {
    padding: 0 !important;
    background: #fff;
  }
  .el-dialog__footer {
    border-top: 1px solid #d9d9d9;
    .el-button--primary {
      background-color: var(--el-button-bg-color) !important;
      &:hover {
        background-color: var(--el-button-hover-bg-color) !important;
      }
    }
  }

  .el-checkbox-button.is-checked .el-checkbox-button__inner {
    background-color: #ee9f18;
    border-color: #ee9f18;
  }
  .el-checkbox-button {
    width: 90px;
    height: 30px;
    margin-right: 13px;
    margin-bottom: 8px;
    span {
      width: 100%;
      padding: 8px 15px;
      border-radius: 3px;
      border-color: transparent;
      background-color: #edf0f5;
    }
  }
}

:deep(.el-table) {
  // 背景样式
  .el-table__inner-wrapper .el-table__header-wrapper table thead > tr > th:nth-of-type(1) .cell {
    padding: 0 12px !important;
  }
  .el-table__header-wrapper .el-table__cell {
    background-color: #e1e1e1 !important;
  }
  .el-table__row:hover .el-table__cell {
    background-color: #eaeaea !important;
  }
  .el-table__cell {
    background-color: #fff !important;
  }
  .el-table__row--level-0 .el-table__cell {
    background-color: #fafafa !important;
  }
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
.dialog {
  .label-list {
    display: flex;
    gap: 13px 8px;
    overflow-x: auto;
    margin-bottom: 0;
    &::-webkit-scrollbar {
      display: none;
    }
    .label-item {
      border-radius: 4px;
      background: #efefef;
      color: #000000;
      font-size: 12px;
      line-height: 30px;
      padding: 0 21px;
      &.active {
        background-color: #ee9f18;
        color: #fff;
      }
    }
  }
  .dialog-content {
    display: flex;
    align-items: stretch;
    height: 100%;
    .left-content {
      box-sizing: border-box;
      flex: 1;
      border-right: 1px solid #d9d9d9;
      height: 100%;
      h4 {
        font-size: 14px;
        font-weight: 700;
        color: #333333;
        margin: 0;
        line-height: 53px;
      }
      .list-content {
        height: calc(100% - 53px - 25px);
        overflow-y: auto;
        &::-webkit-scrollbar {
          display: none;
        }
        .list-item {
          padding: 0 16px;
          background: #fafafa;
          cursor: pointer;
          &.active {
            background: #1156be;
            color: #fff;
            cursor: initial;
          }
        }
      }
      line-height: 43px;
    }
    .right-content {
      flex: 1;
      padding: 0 30px 0 16px !important;
      .params-list {
        display: flex;
        justify-content: space-between;
        width: 100%;
        .list-item {
          width: 138px;
          > div {
            width: 100% !important;
          }
        }
      }
      .el-select {
        margin-top: 14px !important;
        width: 138px !important;
      }
      .preview {
        margin-top: 52px;
        h4 {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #333333;
          line-height: 19px;
        }
        .preview-content {
          height: 191px;
          background: #fafafa;
          border-radius: 4px;
        }
      }
    }
  }
}
</style>
