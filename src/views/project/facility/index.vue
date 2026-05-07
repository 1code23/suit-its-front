<template>
  <MyCard class="app-container" title="设施资产">
    <div class="device-container">
      <Layout
        class="property-container"
        :isShowExpand="true"
        :asidePadding="'10px'"
        :title="'项目空间分解'"
        :mainTitle="'资产列表'"
      >
        <template v-slot:aside>
          <!-- <Select @onQuery="onQueryChanged" class="select" :isShowDivider="false">
              <template v-slot:content> -->
          <LazyTree
            class="tree"
            :query="query"
            @loadNode="load"
            @nodeClick="nodeClickHandle"
            ref="strTree"
          >
            <!-- <template v-slot:nodeIcon="slotProps"> -->
            <!-- <img :src="getImgUrl(slotProps.data.type)" alt=""> -->
            <!-- </template> -->
          </LazyTree>
          <!-- </template>
          </Select> -->
        </template>
        <template v-slot:main>
          <!-- 设备列表表格 -->
          <search-bar
            v-model="queryParams.params"
            :list="searchConfig"
            @search="getDeviceList"
            @reset="resetSearch"
          >
            <template #right>
              <div>
                <el-button type="primary" class="add" @click="addDevice">
                  添加
                </el-button>
              </div>
            </template>
          </search-bar>
          <table-list
            highlight-current-row
            :columns="columns"
            :data="deviceList"
            :loading="loading"
            :tooltip-effect="'light'"
            stripe
          ></table-list>
          <!-- 分页 -->
          <Pagination
            :total="total"
            :limit="queryParams.pageSize"
            :page="queryParams.currPage"
            :pageSizes="pageSizes"
            @pagination="currentChange"
          ></Pagination>
        </template>
      </Layout>
      <!-- 添加弹框 -->
      <el-dialog
        :title="dialog.title"
        v-model="dialog.visible"
        :close-on-click-modal="false"
        class="el-dialog_two"
        draggable
      >
        <template #header v-if="dialog.ico">
          <div class="my-header">
            <i class="icon iconfont" :class="dialog.ico"></i>
            <h4>{{ dialog.title }}</h4>
            <ExtendInfoBtn
              v-if="dialog.type !== 'create'"
              :definition="app.definition"
              :currExampleObject="currExampleObject"
            />
          </div>
        </template>
        <!--      <s-form-->
        <!--        :list="form.list"-->
        <!--        v-model="form.data"-->
        <!--        :isEdit="form.isEdit"-->
        <!--        :formRef="formRef"-->
        <!--        label-width="100px"-->
        <!--        label-position="top"-->
        <!--        requireAsteriskPosition="right"-->
        <!--      />-->
        <el-form
          :rules="form.rules"
          :model="form.data"
          class="asset-classification-form"
          ref="formRef"
          label-position="top"
          requireAsteriskPosition="right"
        >
          <el-form-item label="资产分类" prop="deviceCategoryId">
            <el-tree-select
              @change="changeAssetClassification"
              v-model="form.data.deviceCategoryId"
              clearable
              :props='propsTreeAdd'
              placeholder="请选择资产分类"
              :data="assetClassificationList"
            />
          </el-form-item>
          <el-form-item label="设施类型" prop="majorType">
            <el-tree-select
              @change="changeMajorType"
              v-model="form.data.majorType"
              clearable
              placeholder="请选择设施类型"
              :data="professionTypeList"
            />
          </el-form-item>
          <el-form-item label="资产名称" prop="name">
            <el-input v-model="form.data.name" placeholder="请输入资产名称" />
          </el-form-item>
          <el-form-item label="编码" prop="sequenceCode">
            <div style="display: flex; align-items: center">
              <span style="flex-shrink: 0; padding-right: 2px">{{
                getCode
              }}</span>
              <el-input
                v-model="form.data.sequenceCode"
                placeholder="序列码"
                style="width: 140px !important"
              />
            </div>
          </el-form-item>
          <template v-if="assetClassificationType === 1">
            <!-- <el-form-item label="里程号" prop="mileage">
              <el-select-v2
                v-model="form.data.startMileage"
                filterable
                :options="mileageList"
                placeholder="请选择里程号"
                size="small"
                popper-class="custom-dropdown"
              />
            </el-form-item> -->
            <el-form-item label="起始里程号" prop="startMileage">
              <el-input v-model="form.data.startMileage" placeholder='请输入起始里程号'></el-input>
            </el-form-item>
            <el-form-item label="结束里程号">
              <el-input v-model="form.data.endMileage" placeholder='请输入结束里程号'></el-input>
            </el-form-item>
            <el-form-item label="安装单位" prop="installCompany">
              <el-input
                v-model="form.data.installCompany"
                placeholder="请输入建设单位名称"
              />
            </el-form-item>
            <el-form-item label="安装日期" prop="installDate">
              <el-date-picker
                v-model="form.data.installDate"
                placeholder="请选择安装日期"
                type="date"
              />
            </el-form-item>
            <el-form-item label="启用日期" prop="useDate">
              <el-date-picker
                v-model="form.data.useDate"
                placeholder="请选择启用日期"
                type="date"
              />
            </el-form-item>
            <el-form-item label="物联设备" prop="monitor">
              <el-switch v-model="form.data.monitor" size="small" />
            </el-form-item>
            <template v-if="form.data.monitor">
              <el-form-item label="测控设备类型" prop="deviceTypeId">
                <el-tree-select
                  v-model="form.data.deviceTypeId"
                  clearable
                  placeholder="请选择测控设备类型"
                  :data="monitoringManagementList"
                />
              </el-form-item>
              <el-form-item label="协议编码" prop="protocolCode">
                <el-input
                  v-model="form.data.protocolCode"
                  placeholder="请输入协议编码"
                />
              </el-form-item>
              <el-form-item label="协议序列号" prop="psn">
                <el-input
                  v-model="form.data.psn"
                  placeholder="请输入协议序列号"
                />
              </el-form-item>
              <el-form-item label="网关编号" prop="gatewayCode">
                <el-input
                  v-model="form.data.gatewayCode"
                  placeholder="协议网关编号"
                />
              </el-form-item>
            </template>
          </template>
          <template
            v-else-if="
              assetClassificationType === 2 || assetClassificationType === 3
            "
          >
            <el-form-item label="起始里程号" prop="startMileage">
              <el-input v-model="form.data.startMileage" placeholder='请输入起始里程号'></el-input>
              <!-- <el-select-v2
                v-model="form.data.startMileage"
                filterable
                :options="mileageList"
                placeholder="请选择起始里程号"
                popper-class="custom-dropdown"
              /> -->
            </el-form-item>
            <el-form-item label="结束里程号" prop="endMileage">
              <el-input v-model="form.data.endMileage" placeholder='请输入结束里程号'></el-input>
              <!-- <el-select-v2
                v-model="form.data.endMileage"
                filterable
                :options="mileageList"
                placeholder="请选择结束里程号"
                size="small"
                popper-class="custom-dropdown"
              /> -->
            </el-form-item>
            <el-form-item
              v-if="assetClassificationType === 2"
              label="建设单位"
              prop="installCompany"
            >
              <el-input
                v-model="form.data.installCompany"
                placeholder="请输入建设单位名称"
              />
            </el-form-item>
            <el-form-item label="完工日期" prop="installDate">
              <el-date-picker
                v-model="form.data.installDate"
                placeholder="请选择完工日期"
                type="date"
              />
            </el-form-item>
            <el-form-item label='模型主id（可变ID）'>
              <el-input  v-model="form.data.ex7"></el-input>
            </el-form-item>
            <el-form-item label='模型集合id（编码ID）'>
              <el-input  v-model="form.data.ex8"></el-input>
            </el-form-item>
            <el-form-item label='模型编码'>
              <el-input  v-model="form.data.modelId"></el-input>
            </el-form-item>
          </template>
        </el-form>
        <template #footer>
          <div class="dialog-footer dialog-footer_center">
            <el-button @click="dialog.visible = false">取 消</el-button>
            <el-button type="primary" :loading="saveLoading" @click="save"
              >保存</el-button
            >
          </div>
        </template>
      </el-dialog>
      <!-- 配置外参弹框 -->
      <cameraOPConfig
        v-model:visible="cameraVisible"
        :device="currDevice"
        v-if="cameraVisible"
      />
      <!-- 视口配置弹框 -->
      <viewpointConfig
        v-model:visible="viewpointVisible"
        :device="currDevice"
        v-if="viewpointVisible"
      />
      <!-- 设备详情弹框 -->
      <facility-detail v-model:visible="viewDeviceVisible"
                     :device="currDevice"
                     v-if="viewDeviceVisible"/>
    </div>
  </MyCard>
</template>
  <script lang="ts">
export default {
  name: 'device'
};
</script>
  <script setup lang="ts">
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import {
  onMounted,
  reactive,
  toRefs,
  getCurrentInstance,
  watch,
  h,
  ref,
  computed,
  provide
} from 'vue';
import {
  FormConfig,
  FormRef,
  ManufacturerPageResult,
  paginationObject,
  Project,
  ProjectDeviceItem,
  ProjectDevicePageResult,
  ProjectDeviceQueryParam,
  ProjectPageResult
} from '@/types';
import { ElMessage, ElMessageBox } from 'element-plus';
import cameraOPConfig from '../device/cameraOPConfig.vue';
import viewpointConfig from '../components/viewpointConfig/index.vue';
import { sessionStorage } from '@/utils/storage';
import { listToTree, treeListUtil,findParentNodes } from '@/utils';
import useStore from '@/store';
import { api } from '@/api/api';
import { FormRules } from 'element-plus';
import { ElTooltip, ElTag } from 'element-plus';
import DeviceDetail from '@/views/project/device/deviceDetail.vue';
import FacilityDetail from '@/views/project/facility/facilityDetail.vue';

const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const sysParamsList = app.sysParamsMap['cameraTypeIds'].match(/\d+/g);
// 资产分类类型  1: 设备  2: 设施  3: 其它
const assetClassificationType = ref<number>(0);
let recordDeviceList = [] as Array<any>;
let recordAssetClassificationList = [] as Array<any>;
let allList = ref([]);
let recordProfessionTypeList = [] as Array<any>;
const assetClassificationList = ref<Array<any>>([]);
const professionTypeList = ref<Array<any>>([]);
const monitoringManagementList = ref<Array<any>>([]);
const mileageList = ref<Array<any>>([]);
const propsTree = {
  label: 'name',
  children: 'children',
  isLeaf: 'leaf',
  value: 'code'
};
const propsTreeAdd = {
  label: 'name',
  children: 'children',
  isLeaf: 'leaf',
  value: 'id'
};
const state = reactive({
  loading: false,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  deviceCategoryId: '1002',
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      projectId: undefined,
      deviceTypeId: undefined,
      name: '',
      code: '',
      findDeviceCategoryCode: undefined
    }
  } as ProjectDeviceQueryParam,

  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index + 1);
      }
    },
    {
      label: '资产名称',
      prop: 'name'
    },
    {
      label: '编码',
      prop: 'code',
      render(scope: any) {
        return h(
          ElTooltip,
          {
            content: scope.row.code,
            placement: 'top',
            effect: 'light'
          },
          {
            default: () =>
              h(
                'svg',
                {
                  t: '1732088238092',
                  class: 'icon',
                  viewBox: '0 0 1024 1024',
                  version: '1.1',
                  xmlns: 'http://www.w3.org/2000/svg',
                  pId: '4406',
                  width: '20',
                  height: '20'
                },
                [
                  h('path', {
                    d: 'M597.333333 597.333333h85.333334v-85.333333h85.333333v128h-85.333333v42.666667h-85.333334v-42.666667h-85.333333v-128h85.333333v85.333333z m-384-85.333333h256v256H213.333333v-256z m85.333334 85.333333v85.333334h85.333333v-85.333334H298.666667zM213.333333 213.333333h256v256H213.333333V213.333333z m85.333334 85.333334v85.333333h85.333333V298.666667H298.666667z m213.333333-85.333334h256v256h-256V213.333333z m85.333333 85.333334v85.333333h85.333334V298.666667h-85.333334z m85.333334 384h85.333333v85.333333h-85.333333v-85.333333z m-170.666667 0h85.333333v85.333333h-85.333333v-85.333333z',
                    fill: '#8a969c',
                    pId: '4407'
                  })
                ]
              )
          }
        );
      }
    },
    {
      label: '资产大类',
      prop: 'assetTypeBig',
      render(scope: any) {
        return h('div', {}, [
          scope.row.assetTypeBig,
          // scope.row.monitor
          //   ? h(ElTag, { effect: 'dark', type: 'warning', size: 'small' }, '物')
          //   : ''
        ]);
      }
    },
    {
      label: '资产分类',
      prop: 'assetType',
      showOverflowTooltip: false,
      render(scope: any) {
        return h(
          ElTooltip,
          {
            content: scope.row.assetTypeFullStr,
            placement: 'top',
            effect: 'light'
          },
          {
            default: () => h('span', {}, scope.row.assetType)
          }
        );
      }
    },
    {
      label: '起始里程号',
      prop: 'startMileage'
    },
    {
      label: '结束里程号',
      prop: 'endMileage',
      render(scope: any) {
        return scope.row.endMileage ? scope.row.endMileage : '---';
      }
    },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 202,
      list: [
        {
          class: 'icon-yanjing02-mianxing',
          label: '查看',
          filter(scope: any) {
            return !scope.row.viewpoint;
          },
          click(scope: any) {
            state.currDevice = scope.row;
            // 打开视口弹框
            viewDeviceVisible.value = true;
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            updateDevice(scope);
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            deleteDevice(scope);
          }
        },
        // {
        //   class: 'icon-a-18Fshexiangji',
        //   label: '配置外参',
        //   filter(scope: any) {
        //     return sysParamsList.some(
        //       (item: number) => Number(item) === scope.row.deviceTypeId
        //     );
        //   },
        //   click(scope: any) {
        //     state.currDevice = scope.row;
        //     state.cameraVisible = true;
        //   }
        // },
        // {
        //   class: 'icon-yanjing02-mianxing',
        //   label: '查看视口',
        //   filter(scope: any) {
        //     return scope.row.viewpoint;
        //   },
        //   style: {
        //     color: '#1890FF'
        //   },
        //   click(scope: any) {
        //     state.currDevice = scope.row;
        //     // 打开视口弹框
        //     viewpointVisible.value = true;
        //   }
        // },
        // {
        //   class: 'icon-yanjing02-mianxing',
        //   label: '查看视口',
        //   filter(scope: any) {
        //     return !scope.row.viewpoint;
        //   },
        //   click(scope: any) {
        //     state.currDevice = scope.row;
        //     // 打开视口弹框
        //     viewpointVisible.value = true;
        //   }
        // }
      ]
    }
  ] as TableColumnCtx,
  deviceList: [] as ProjectDevicePageResult,
  deviceTypeList: [] as ProjectPageResult,
  manufacturerList: [] as ManufacturerPageResult[],
  searchConfig: [
    // {
    //   tag: 's-select',
    //   prop: 'deviceParentTypeId',
    //   placeholder: '请选择设备大类',
    //   options: [],
    //   checkStrictly: true,
    //   clearable: true,
    //   onChange: findSonList
    // },
    // {
    //   tag: 's-select',
    //   prop: 'deviceTypeId',
    //   placeholder: '请选择设备小类',
    //   options: [],
    //   checkStrictly: true,
    //   noDataText: '请先选择设备大类',
    //   clearable: true
    // },
    {
      tag: 'el-tree-select',
      prop: 'findDeviceCategoryCode',
      placeholder: '请选择资产分类',
      data: assetClassificationList,
      props: propsTree,
      checkStrictly: true,
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '资产名称',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'code',
      placeholder: '编码',
      maxlength: '255',
      clearable: true
    }
  ] as FormConfig,
  dialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  saveLoading: false,
  form: {
    rules: {
      deviceCategoryId: [
        { required: true, message: '请选择资产分类', trigger: 'change' }
      ],
      majorType: [
        { required: true, message: '请选择设施类型', trigger: 'change' }
      ],
      name: [{ required: true, message: '请输入资产名称', trigger: 'blur' }],
      sequenceCode: [
        { required: true, message: '请输入编码', trigger: 'blur' },
        {
          trigger: 'blur',
          validator: (rule: any, value: any, callback: any) => {
            if (!value) {
              callback(new Error('请输入编码'));
            } else {
              const { code, majorTypeCode, assetClassificationCode } =
                currStructure.value;
              const { sequenceCode, id } = state.form.data as any;
              const groupCode = `${code || ''}-${majorTypeCode || ''}-${
                assetClassificationCode || ''
              }-${sequenceCode || ''}`;
              if (
                recordDeviceList.find(
                  item => item.code === groupCode && item.id !== id
                )
              ) {
                callback(new Error('编码已经存在'));
              } else {
                callback();
              }
            }
          }
        }
      ],
      deviceTypeId: [
        { required: true, message: '请选择物联设备类型', trigger: 'change' }
      ],
      startMileage: [
        { required: true, message: '请输入里程号', trigger: 'blur' }
      ],
      endMileage: [
        { required: true, message: '请输入里程号', trigger: 'blur' }
      ]
    } as FormRules,
    list: [
      {
        tag: 'el-input',
        prop: 'name',
        label: '设备名称',
        span: 11.5,
        placeholder: '请输入设备名称',
        maxlength: '255',
        rules: [{ required: true, message: '设备名称不能为空' }]
      },
      {
        tag: 'el-input',
        prop: 'code',
        label: '设备编号',
        span: 11.5,
        offset: 1,
        placeholder: '请输入设备编号',
        maxlength: '255'
      },
      // {
      //   tag: 'el-tree-select',
      //   prop: 'structureId',
      //   label: '项目结构',
      //   span: 11.5,
      //   offset: 1,
      //   placeholder: '请选择项目结构',
      //   data: [],
      //   renderAfterExpand: false,
      //   checkStrictly: true // 可以选择任意节点
      // },
      {
        tag: 'el-tree-select',
        prop: 'deviceCategoryId',
        label: '资产分类',
        span: 11.5,
        placeholder: '请选择资产分类',
        data: [],
        rules: [{ required: true, message: '资产分类不能为空' }]
      },
      {
        tag: 's-select',
        prop: 'deviceParentTypeId',
        label: '设备大类',
        span: 11.5,
        offset: 1,
        placeholder: '请选择设备大类',
        options: [],
        rules: [{ required: true, message: '设备大类不能为空' }],
        onChange: deviceTypeParentChange
      },
      {
        tag: 's-select',
        prop: 'deviceTypeId',
        label: '设备小类',
        span: 11.5,
        placeholder: '请选择设备小类',
        options: [],
        rules: [{ required: true, message: '设备小类不能为空' }],
        onChange: changeDeviceType
      },
      {
        tag: 's-select',
        prop: 'manufacturerId',
        label: '厂商名称',
        span: 11.5,
        offset: 1,
        placeholder: '请选择厂商名称',
        options: [],
        rules: [{ required: true, message: '厂商名称不能为空' }],
        onChange: manufacturerChange
      },
      {
        tag: 's-select',
        prop: 'productId',
        label: '产品型号',
        span: 11.5,
        placeholder: '请选择产品型号',
        options: [],
        rules: [{ required: true, message: '产品型号不能为空' }],
        onChange: productChange
      },
      {
        tag: 'el-input',
        prop: 'modelSize',
        label: '设备规格',
        span: 11.5,
        offset: 1,
        maxlength: '255',
        placeholder: '请输入设备规格'
      },
      {
        tag: 'el-input',
        prop: 'num',
        label: '数量',
        span: 11.5,
        maxlength: '10',
        placeholder: '请输入数量'
      },
      {
        tag: 's-select',
        prop: 'unit',
        label: '计量单位',
        span: 11.5,
        offset: 1,
        placeholder: '请选择计量单位',
        options: app.dictMap['material_unit'].map((i: any) => ({
          label: i.name,
          value: i.code
        }))
      },
      {
        tag: 'el-input',
        prop: 'installPosition',
        label: '安装位置',
        span: 11.5,
        maxlength: '255',
        placeholder: '请输入安装位置'
      },
      {
        tag: 'el-input',
        prop: 'startMileage',
        label: '里程号',
        span: 11.5,
        offset: 1,
        maxlength: '255',
        placeholder: '请输入里程号'
      },
      {
        tag: 'el-input',
        prop: 'installCompany',
        label: '安装单位',
        span: 11.5,
        maxlength: '255',
        placeholder: '请输入安装单位'
      },
      {
        tag: 'el-date-picker',
        prop: 'installDate',
        label: '安装日期',
        span: 11.5,
        offset: 1,
        placeholder: '请选择安装日期'
      },
      {
        tag: 'el-date-picker',
        prop: 'useDate',
        label: '启用日期',
        span: 11.5,
        placeholder: '请选择启用日期'
      },
      {
        tag: 'el-switch',
        prop: 'monitor',
        label: '是否采集数据',
        span: 11.5,
        offset: 1,
        inlinePrompt: true,
        activeText: '是',
        inactiveText: '否'
      },
      {
        tag: 'el-input',
        prop: 'protocolCode',
        label: '协议编码',
        span: 11.5,
        maxlength: '255',
        placeholder: '请输入协议编码'
      },
      {
        tag: 'el-input',
        prop: 'psn',
        label: '协议序列号',
        span: 11.5,
        offset: 1,
        maxlength: '19',
        placeholder: '请输入协议序列号'
      },
      {
        tag: 'el-input',
        prop: 'gatewayCode',
        label: '网关编号',
        span: 11.5,
        maxlength: '255',
        placeholder: '请输入网关编号'
      }
    ] as FormConfig,
    data: {} as api.Device,
    isEdit: true
  },
  formRef: {} as FormRef,
  project: {} as Project,
  cameraVisible: false,
  currDevice: {} as ProjectDeviceItem
});

const {
  loading,
  total,
  pageSizes,
  queryParams,
  columns,
  deviceList,
  deviceTypeList,
  manufacturerList,
  searchConfig,
  dialog,
  saveLoading,
  form,
  formRef,
  project,
  cameraVisible,
  currDevice
} = toRefs(state);

const getCode = computed(() => {
  const { code, majorTypeCode, assetClassificationCode } = currStructure.value;
  let codeStr = '';
  if (code) {
    codeStr += `${code}-`;
  }
  if (majorTypeCode) {
    codeStr += `${majorTypeCode}-`;
  }
  if (assetClassificationCode) {
    codeStr += `${assetClassificationCode}-`;
  }
  return codeStr;
});

let viewpointVisible = ref<boolean>(false);
let viewDeviceVisible = ref<boolean>(false);
// 初始化
onMounted(async () => {
  state.project = sessionStorage.get('project');
  // getDeviceList();
  getDeviceTypeList();
  initOptions();
  await fetchAssetClassification(1002);
  // getCategoryTreeData();
  await getDeviceList();
});

// 项目空间分解
// 查询 - tree
let query = ref<string>('');
function onQueryChanged(val: string) {
  query.value = val;
}

// 根据structureId获取设备列表
let currStructure = ref<any>({});
function nodeClickHandle(data: any, isTreeClick?: boolean, node?: any) {
  if (data.type === 'structure') {
    queryParams.value.params.structureId = data.id;
    currStructure.value = data;
    queryParams.value.params.findDeviceCategoryCode = queryParams.value.params
      .findDeviceCategoryCode
      ? queryParams.value.params.findDeviceCategoryCode
      : '';
    getDeviceList();
  } else {
    deviceList.value = [];
    queryParams.value.params.structureId = undefined;
    currStructure.value = {};
  }
}

// 获取项目结构树
let projectList = ref<Project[]>([]);
let treeData = ref<any[]>([]);
let params = ref<api.ProjectIdDto>({
  projectId: 0
}); // 查询参数
async function getProjectList() {
  const api = await proxy.$api();
  const res = await api.api.projectRest.singleTreeData.request(params.value);
  if (res && res.success) {
    res.result.forEach(item => {
      item.parent = true;
      item.leaf = false;
    });
    treeData.value = treeListUtil(res.result); //平面树化为深度树
    if ('children' in treeData.value[0]) {
      projectList.value = [treeData.value[0].children[0]];
    } else {
      projectList.value = [treeData.value[0]];
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
}

//项目懒加载
async function load(node: any, resolve: any, isFilter?: boolean) {
  // if(node.level === 0) {
  //   if(app.projectId){
  //     params.value.projectId = app.projectId;
  //     await getProjectList();
  //     resolve(treeData.value)
  //   }
  //
  // } else {
  // 获取项目和空间数据
  const data = node.data;
  let list = [] as any;
  const projectId = data.type === 'structure' ? data.projectId : data.id;
  const id = data.type === 'structure' ? data.id : undefined;
  list = await getTreeData(projectId || app.projectId, id, data);
  resolve(data.children ? data.children.concat(list) : list);
  console.log(list, 'console.log(list)');
  console.log(data, 'data');
  // }
}

// 获取结构数据
async function getTreeData(projectId: number, id?: number, parentData?: any) {
  let queryForm = { type: 'structure', projectId } as api.TreeCondition;
  id ? (queryForm.id = id) : 0;
  const api = await proxy.$api();
  const res = await api.api.structureRest.treeData.request(queryForm);
  if (res && res.success) {
    console.log(res.result, 'dataresult');
    return res.result.map((item: { entity: any; parent: any; type: any }) => ({
      ...item.entity,
      parent: item.parent,
      type: item.type,
      parentData: parentData,
      facility: Boolean(item.entity.facility)
    }));
  } else {
    if (res) ElMessage.error(res.message);
    return [];
  }
}

// 获取资产数据
async function getCategoryTreeData() {
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.list.request({
    currPage: 1,
    pageSize: 1,
    params: {
      code: 'device_category'
    }
  });
  if (res && res.success && res.result && res.result.list.length) {
    getCategorySubTreeData({
      id: res.result.list[0].id,
      type: res.result.list[0].code
    });
  } else {
    ElMessage.error(res.message);
    return [];
  }
}

// 获取资产子树数据
async function getCategorySubTreeData(queryParams: api.TreeCondition) {
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.subTree.request(queryParams);
  if (res && res.success && res.result) {
    res.result.forEach((item: any) => {
      (item.pid = item.parentId),
        (item.value = item.id),
        (item.label = item.name);
    });
    state.form.list[2].data = listToTree(res.result);
  } else {
    ElMessage.error(res.message);
    return [];
  }
}

// watch(
//   () => state.dialog.visible,
//   (val) => {
//     if(val) {
//       getStructureList();
//     }
//   },
//   {
//     deep: true,
//     immediate: true
//   }
// )

// 分页
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getDeviceList();
}

// 重置
function resetSearch() {
  state.queryParams = {
    currPage: 1,
    pageSize: 10,
    params: {
      projectId: state.project.id,
      deviceTypeId: undefined,
      name: '',
      code: ''
    }
  };
  getDeviceList();
}

// 查询
async function getDeviceList() {
  state.queryParams.params.projectId = state.project.id;
  if(currStructure.value.id) state.queryParams.params.structureId = currStructure.value.id;
  state.loading = true;
  if (state.queryParams.params.code === '') {
    delete state.queryParams.params.code;
  }
  const queryParams = { ...state.queryParams };
  // state.queryParams.deviceCategoryId
  let obj = JSON.parse(JSON.stringify(state.queryParams));
  if (
    !obj.params.findDeviceCategoryCode ||
    obj.params.findDeviceCategoryCode == ''
  ) {
    obj.params.findDeviceCategoryCode = 'S';
  }
  const api = await proxy.$api();
  // const res = await api.api.deviceRest.list.request(obj);
  const res = await api.api.trafficDeviceRest.list.request(obj);
  if (res && res.success) {
    let assetTypeBig  = ''//资产分类大类
    let assetTypeFullStr = '';//资产分类全程
    let assetType = ''//资产分类加省略号

    state.deviceList = res.result.list.map(item => {
      let paths = [] as Array<any>;
      if (item.deviceCategoryId) {
        const deviceCategory = recordAssetClassificationList.find(
          item1 => item1.id === item.deviceCategoryId
        );
        // paths = getParentDataPaths(allList.value, item);
        const parentNodes:any  = findParentNodes(assetClassificationList.value,item.deviceCategoryId)||[]
        assetTypeBig = parentNodes[0]?.name||'--'
        assetTypeFullStr = parentNodes.map((item:any) => item.name)?.join('/')||'--'
        assetType = assetTypeFullStr.length <= 2 ? (assetTypeFullStr||'--') : `${assetTypeFullStr.substring(0, 2)}.../${parentNodes[parentNodes.length-1].name}`
      }

      let assetClass = paths.length ? paths[0].name : '';
      // let assetType = '';
      // paths.shift();
      // for (const index in paths) {
      //   if (Number(index) === 0) {
      //     assetType += `${
      //       assetTypeFullStr.length <= 2
      //         ? assetTypeFullStr
      //         : assetTypeFullStr.substring(0, 2)
      //     }`;
      //     if (paths.length > 2) {
      //       assetType += `${assetTypeFullStr.length <= 2 ? '/...' : '...'}`;
      //     } else {
      //       assetType += `${assetTypeFullStr.length > 2 ? '...' : ''}`;
      //     }
      //   } else if (Number(index) + 1 >= paths.length) {
      //     assetType += `/${assetTypeFullStr}`;
      //   }
      // }
      return {
        ...item,
        assetClass,
        assetType,
        assetTypeBig,//资产分类大类
        assetTypeFullStr,
        startMileageStr: item.startMileage || item.mileage
      };
    });
    state.total = res.result.total;
    state.loading = false;
  } else {
    state.loading = false;
    if (res) ElMessage.error(res.message);
  }
  // 更新记录数据
  // getAllDeviceList();
}
// interface TreeNode {
//   id: number;
//   children?: TreeNode[];
// }
// function findParentNodes(tree: TreeNode[], targetId: number, path: TreeNode[] = []): TreeNode[] | null {
//   for (const node of tree) {
//     // 将当前节点加入路径
//     const currentPath = [...path, node];

//     // 如果找到目标节点，返回当前路径
//     if (node.id === targetId) {
//       return currentPath;
//     }

//     // 如果有子节点，递归查找
//     if (node.children) {
//       const result = findParentNodes(node.children, targetId, currentPath);
//       if (result) {
//         return result;
//       }
//     }
//   }

//   // 如果没有找到目标节点，返回 null
//   return null;
// }
// 获取设备大类
async function getDeviceTypeList() {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 999,
    params: { projectId: state.project.id }
  });
  if (res && res.success) {
    const list = res.result.list.filter((item: any) => !item.parentId);
    state.searchConfig[0].options = list.map((itm: any) => ({
      label: itm.name,
      value: itm.id
    }));
    state.form.list[3].options = list.map((itm: any) => ({
      label: itm.name,
      value: itm.id,
      code: itm.code
    }));
  } else {
    ElMessage.error(res.message);
  }
}

// 查询下拉框 - 获取设备小类
async function findSonList(id: number) {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.getSonListByParentId.request({
    currPage: 1,
    pageSize: 999,
    params: { id: id }
  });
  if (res && res.success) {
    state.searchConfig[1].options = res.result.map((item: any) => ({
      label: item.name,
      value: item.id
    }));
  } else {
    ElMessage.error(res.message);
  }
}

// 设备大类改变时执行
function deviceTypeParentChange(id: number) {
  getDeviceTypeListByParent(id);
  const device = state.form.list[3].options?.find(item => item.value === id);
  state.form.data.deviceParentType = device.label;
  state.form.data.deviceParentTypeCode = device.code;
  state.form.data.deviceTypeId = undefined;
  state.form.data.deviceType = '';
  state.form.data.productId = undefined;
  state.form.data.product = '';
  state.form.data.manufacturerId = undefined;
  state.form.data.manufacturer = '';
}

// 设备小类改变时执行
function changeDeviceType(id: number) {
  const device = state.form.list[4].options?.find(item => item.value === id);
  state.form.data.deviceType = device.label;
  state.form.data.productId = undefined;
  state.form.data.product = '';
  state.form.data.manufacturerId = undefined;
  state.form.data.manufacturer = '';
  getManufacturerList();
}

// 厂商改变时执行
function manufacturerChange(id: number) {
  const device = state.form.list[5].options?.find(item => item.value === id);
  state.form.data.manufacturer = device.label;
  state.form.data.productId = undefined;
  state.form.data.product = '';
  getProductList();
}

// 产品型号改变时执行
function productChange(id: number) {
  const device = state.form.list[6].options?.find(item => item.value === id);
  state.form.data.product = device.label;
}

// 添加下拉框 - 获取设备小类
async function getDeviceTypeListByParent(id: number) {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.getSonListByParentId.request({
    currPage: 1,
    pageSize: 999,
    params: { id: id }
  });
  if (res && res.success) {
    state.form.list[4].options = res.result.map((item: any) => ({
      label: item.name,
      value: item.id,
      code: item.code
    }));
  } else {
    ElMessage.error(res.message);
  }
}

// 获取厂商列表
async function getManufacturerList() {
  const api = await proxy.$api();
  const res = await api.api.manufacturerRest.productList.request({
    currPage: 1,
    pageSize: 9999,
    params: { deviceTypeId: state.form.data.deviceTypeId }
  });
  if (res && res.success) {
    state.manufacturerList = res.result.list;
    const list = res.result.list.map((item: any) => ({
      label: item.manufacturer,
      value: item.manufacturerId,
      code: item.code
    }));
    // 去重
    let map = new Map();
    for (let item of list) {
      if (!map.has(item.value)) {
        map.set(item.value, item);
      }
    }
    state.form.list[5].options = [...map.values()];
  } else {
    ElMessage.error(res.message);
  }
}

// 获取型号列表
function getProductList() {
  const productList = state.manufacturerList.filter(
    (item: any) => item.manufacturerId === state.form.data.manufacturerId
  );
  state.form.list[6].options = productList.map((item: any) => ({
    label: item.name,
    value: item.id,
    code: item.code
  }));
}

// 获取结构列表
async function getStructureList() {
  const api = await proxy.$api();
  const res = await api.api.projectRest.structureList.request({
    projectId: state.project.id
  });
  if (res && res.success) {
    res.result.forEach((item: any) => {
      (item.pid = item.parentId),
        (item.value = item.id),
        (item.label = item.name);
    });
    state.form.list[1].data = listToTree(res.result as any);
  } else {
    ElMessage.error(res.message);
  }
}

// 添加
function addDevice() {
  assetClassificationType.value = 0;
  state.form.data = {};
  if (JSON.stringify(currStructure.value) !== '{}') {
    getMileageList(currStructure.value.id)
    state.dialog = {
      title: '添加',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    };
  } else {
    ElMessage.warning('请先选择空间！！');
  }
}

// 保存
function save() {
  state.formRef.validate!(async (valid: any) => {
    if (valid) {
      const { code, majorTypeCode, assetClassificationCode } =
        currStructure.value;
      let {
        sequenceCode,
        installDate,
        useDate,
        startMileage,
        endMileage,
        monitor
      } = state.form.data as any;
      // 里程判断...
      if (assetClassificationType.value !== 1) {
        monitor = false;
        const index1 = mileageList.value.findIndex(
          item => item.mileage === startMileage
        );
        const index2 = mileageList.value.findIndex(
          item => item.mileage === endMileage
        );
        if (index1 !== -1 && index2 !== -1 && index1 >= index2) {
          ElMessage.error('结束里程号必须大于起始里程号');
          return;
        }
      }
      // 整理入参...
      const params = {
        ...state.form.data,
        projectId: state.project.id,
        project: state.project.name,
        structureId: currStructure.value.id,
        installDate: installDate ? new Date(installDate).getTime() : undefined,
        useDate: useDate ? new Date(useDate).getTime() : undefined,
        majorType: undefined,
        sequenceCode: undefined,
        code: `${code || ''}-${majorTypeCode || ''}-${
          assetClassificationCode || ''
        }-${sequenceCode || ''}`
      } as any;
      if (!monitor) {
        params.deviceTypeId = undefined;
        params.protocolCode = undefined;
        params.psn = undefined;
        params.gatewayCode = undefined;
      }
      if (assetClassificationType.value === 1) {
        params.endMileage = undefined;
      } else if (
        assetClassificationType.value === 2 ||
        assetClassificationType.value === 3
      ) {
        params.useDate = undefined;
        params.monitor = false;
        params.deviceTypeId = undefined;
        params.protocolCode = undefined;
        params.psn = undefined;
        params.gatewayCode = undefined;
        if (assetClassificationType.value === 3) {
          params.installCompany = undefined;
        }
      }
      // 请求...
      const api = await proxy.$api();
      const res = await api.api.deviceRest.save.request(params);
      if (res && res.success) {
        ElMessage.success(res.message);
        state.dialog.visible = false;
        state.saveLoading = false;
        getDeviceList();
      } else {
        // state.dialog.visible = false;
        state.saveLoading = false;
        if (res) ElMessage.error(res.message);
      }
    }
  });
}

// 编辑
let currExampleObject = ref<any>({});
async function updateDevice(val: any) {
  // state.form.data = currExampleObject.value = {...val.row};
  // if(state.form.data.deviceParentTypeId) {
  //   getDeviceTypeListByParent(state.form.data.deviceParentTypeId);
  // }
  // if(state.form.data.deviceTypeId) {
  //   await getManufacturerList();
  // }
  // if(state.form.data.manufacturerId) {
  //   await getProductList();
  // }
  getMileageList(val.row.structureId)
  currExampleObject.value = { ...val.row };
  const formData = { ...val.row };
  assetClassificationType.value = 0;
  // formData.
  // 数据回显...
  let temp = recordAssetClassificationList.find(
    item => item.id === formData.deviceCategoryId
  );
  if (temp) {
    const parent = getParentData(recordAssetClassificationList, temp);
    if (parent) {
      assetClassificationType.value =
        parent.code === 'E' ? 1 : parent.code === 'S' ? 2 : 3;
    }
  }
  // 回显编码...
  const codes = formData.code.split('-');
  currStructure.value.code = codes[0] || '';
  currStructure.value.majorTypeCode = codes[1] || '';
  currStructure.value.assetClassificationCode = codes[2] || '';
  codes.splice(0, 3);
  formData.sequenceCode = codes.join('-') || '';
  // 回显设施类型...
  temp = recordProfessionTypeList.find(
    item => item.code === currStructure.value.majorTypeCode
  );
  if (temp) {
    formData.majorType = temp.id || '';
  }
  // 删除多余字段
  delete formData.assetClass;
  delete formData.assetType;
  delete formData.assetTypeFullStr;
  delete formData.startMileageStr;
  state.form.data = formData;
  state.dialog = {
    title: '编辑',
    visible: true,
    type: 'update',
    ico: 'icon-wenbenshuru'
  };
}

// 删除
async function deleteDevice(val: any) {
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning'
  }).then(async () => {
    const api = await proxy.$api();
    const res = await api.api.deviceRest.remove.request({ id: val.row.id });
    if (res && res.success) {
      ElMessage.success(res.message);
      getDeviceList();
    } else {
      ElMessage.error(res.message);
    }
  });
}

const initOptions = () => {
  assetClassificationList.value = [];
  professionTypeList.value = [];
  getAssetClassification(1, 'device_category').then(data => {
    recordAssetClassificationList = data as Array<any>;
    // assetClassificationList.value = listToTree(data as any)
    //   .filter((item: any) => {
    //     return item.code == 'S';
    //   })
    //   .map((it: any) => {
    //     return [...it.children];
    //   })[0];
  });
  getAssetClassification(250, 'facility_type').then(data => {
    recordProfessionTypeList = data as Array<any>;
    professionTypeList.value = listToTree(data as Array<any>);
  });
  getMonitoringManagementList();
  // getMileageList();
};

const getMonitoringManagementList = async () => {
  monitoringManagementList.value = [];
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 99999
  });
  if (res && res.success) {
    res.result.list.forEach((item: any) => {
      (item.pid = item.parentId),
        (item.value = item.id),
        (item.label = item.name);
    });
    const tempArray = listToTree(res.result.list) || [];
    monitoringManagementList.value = tempArray;
  } else {
    ElMessage.error(res.message);
  }
};

const getAssetClassification = (id, type) => {
  // eslint-disable-next-line no-async-promise-executor
  return new Promise(async resolve => {
    const api = await proxy.$api();
    const res = await api.api.sysCategoryRest.subTree.request({ id, type });
    if (res && res.success) {
      res.result.forEach((item: any) => {
        (item.pid = item.parentId),
          (item.value = item.id),
          (item.label = item.name);
      });
      resolve(res.result || []);
    } else {
      ElMessage.error(res.message);
      resolve([]);
    }
  });
};

const getMileageList = async (structureId:number) => {
  mileageList.value = [];
  const api = await proxy.$api()
  api.api.trafficStructureRest.findTrafficMileage.request({
    structureId: structureId,
    projectId: app.projectId
  }).then(res => {
    if (res && res.result && Array.isArray(res.result)) {
      mileageList.value =(res.result || []).map(item =>  ({label: item.mileage, value: item.mileage, businessValue: item.mileageValue}))
    }
  })
};

const changeMajorType = val => {
  currStructure.value.majorTypeCode = '';
  if (val) {
    const temp = recordProfessionTypeList.find(item => item.id === val);
    if (temp) {
      currStructure.value.majorTypeCode = temp.code;
    }
  }
};

const changeAssetClassification = val => {
  currStructure.value.assetClassificationCode = '';
  if (val) {
    const temp = recordAssetClassificationList.find(item => item.id === val);
    if (temp) {
      currStructure.value.assetClassificationCode = temp.code;
      const parent = getParentData(recordAssetClassificationList, temp);
      if (parent) {
        assetClassificationType.value =
          parent.code === 'E' ? 1 : parent.code === 'S' ? 2 : 3;
      }
    }
  }
};

const getParentData = (dataList: Array<any>, data) => {
  const parent = dataList.find(item => item.id === data.parentId);
  if (!parent) {
    return data;
  }
  return getParentData(dataList, parent);
};

const getParentDataPaths = (dataList: Array<any>, data, paths?: Array<any>) => {
  let pathArray = paths || [];
  if (!pathArray.length) {
    pathArray?.unshift(data);
  }
  const parent = dataList.find(item => item.id === data.deviceCategoryId);
  if (!parent) {
    return pathArray;
  }
  pathArray?.unshift(parent);
  return getParentDataPaths(dataList, parent, pathArray);
};

const getAllDeviceList = async () => {
  const api = await proxy.$api();
  const { projectId, structureId } = state.queryParams.params;
  // const res = await api.api.deviceRest.list.request({
  const res = await api.api.trafficDeviceRest.list.request({
    currPage: 1,
    pageSize: 9999,
    params: { projectId, structureId }
  });
  if (res && res.success) {
    recordDeviceList = res.result.list || [];
  }
};

provide('getSearchForm', () => state.queryParams);
// 获取资产分类列表
const fetchAssetClassification=async (id)=>{
const api = await proxy.$api();
const res = await api.api.sysCategoryRest.list.request({id:id,type:'sys_category'});
if(res&&res.success){
  allList.value=res.result.list||[]
  let arrayList = arrayToTree(res.result.list as Array<any>)
  if(arrayList.length>0){
    assetClassificationList.value=arrayList[0].children.find(ite=>ite.code=='S').children||[]
  }else{
   assetClassificationList.value=[]
  }
}else{
  ElMessage.error(res.message);
  return []
}
}
function arrayToTree(list) {
  const map = {};
  const roots = [];
  list.forEach(item => {
    map[item.id] = { ...item, children: [] };
  });
  list.forEach(item => {
    if (item.parentId) {
      if (map[item.parentId]) {
        map[item.parentId].children.push(map[item.id]);
      }
    } else {
      roots.push(map[item.id]);
    }
  });
  if(roots.length>0){
    return roots.filter(item=>item.code=='device_category')
  }
  return roots;
}
</script>
  <style rel="stylesheet/scss" lang="scss" scoped>
.device-container {
  :deep(.el-form-item--default) {
    width: 420px;
  }
}

:deep(.el-main) {
  .mainTitle {
    margin-bottom: 15px;
  }
}
.asset-classification-form {
  display: flex;
  flex-wrap: wrap;
  :deep(.el-form-item:nth-child(odd)) {
    margin-right: 50px;
  }
  :deep(.el-form-item:nth-child(1)),
  :deep(.el-form-item:nth-child(2)) {
    margin-top: 0;
  }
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
:deep(.el-card__body) {
  padding: 20px 0 !important;
  > .table {
    padding-left: 20px;
  }
  .el-aside > .title {
    font-size: 14px !important;
  }
  .mainTitle h4 {
    font-size: 14px !important;
    font-weight: 400 !important;
  }
}
</style>
