<template>
  <div class="app-container">
    <HeaderCard title="物联测控管理" />

    <Explain v-model:modelVisible="isVisible" :desc="pageDesc" style="margin-top: 20px;" />

    <CardContent :style="{height: `calc(100% - ${isVisible ? '243' : '103'}px)`}" style="margin: 24px 0 29px;">
      <template #left>
        <TreeSearch
          ref="treeSearchRef"
          placeholder="请输入"
          btn-text="添加"
          :props-config="{selectLabel: 'name', selectValue: 'id', label: 'name', styleGroup: 2}"
          v-model:model-value="queryParams.params.name"
          :data-list="treeData"
          :menu-list="menuList"
          @search="getDeviceTypeList"
          @nodeClick="nodeClickHandle"
          @clickBtn="addDeviceType"
          @clickMenu="getMenuList"
        />
      </template>
      <template #right>
        <div class="search-content">
          <div class="title">监测参数</div>

          <div class="btn-group">
            <div @click="addMeasure" class="btn">新增参数</div>
          </div>
        </div>

        <div class="table-content">
          <div class="header-content">
            <div style="flex-shrink: 0; width: 70px;"></div>
            <div style="flex: 1;">监测参数名称</div>
            <div style="flex: 1;">监测参数类型</div>
            <div style="flex: 1;">编码</div>
            <div style="flex: 1;">操作</div>
          </div>

          <div class="body-content">
            <div v-for="(item, index) in measureList" :key="index" class="body-row">
              <div class="row-content">
                <div style="flex-shrink: 0; width: 70px;" class="row-item">
                  <svg @click="changeFoldState(item, false)" v-if="item.isUnfold" t="1732584556010" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4264" width="14" height="14"><path d="M707.323 960.556l56.093-54.503-403.917-392.469 403.917-392.475-56.093-54.502L247.32 513.584l460.004 446.972z m0 0z" p-id="4265" fill="#8c8c8c"></path></svg>
                  <svg @click="changeFoldState(item, true)" v-else t="1732584580270" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4522" width="14" height="14"><path d="M927.804 352.193l-415.804 415.632-415.803-415.632 63.616-63.445 352.209 352.017 352.102-352.017z" fill="#8c8c8c" p-id="4523"></path></svg>
                </div>
                <div style="flex: 1;" class="row-item">{{ item.name || '' }}</div>
                <div style="flex: 1;" class="row-item">{{ item.typeStr || '' }}</div>
                <div style="flex: 1;" class="row-item">{{ item.code || '' }}</div>
                <div style="flex: 1;" class="row-item">
                  <div @click="updateMeasure({ row: item })" class="btn primary">编辑</div>
                  <div v-if="item.type != 'control'&&item.type != 'adjustment'&& item.type!=='board_command'" @click="thresholdMeasure({ row: item })" class="btn">默认阈值</div>
                  <div @click="deleteMeasure({ row: item })" class="btn danger">删除</div>
                </div>
              </div>

              <div v-if="item.isUnfold" class="desc-content">
                <div v-if="item.type === 'measure'" class="desc">
                  <div class="label-item">
                    <span>上限值</span>
                    <span>{{ item.maxLimit }}</span>
                  </div>
                  <div class="label-item">
                    <span>下限值</span>
                    <span>{{ item.minLimit }}</span>
                  </div>
                  <div class="label-item">
                    <span>最大值</span>
                    <span>{{ item.maxValue }}</span>
                  </div>
                  <div class="label-item">
                    <span>最小值</span>
                    <span>{{ item.minValue }}</span>
                  </div>
                  <div class="label-item">
                    <span>采集周期</span>
                    <span>{{ item.period }}</span>
                  </div>
                  <div class="label-item">
                    <span>基准值</span>
                    <span>{{ item.standard }}</span>
                  </div>
                  <div class="label-item">
                    <span>单位</span>
                    <span>{{ item.unit }}</span>
                  </div>
                </div>
                <div v-else-if="['status', 'control', 'board_command'].includes(item.type) && configObject[item.id]" class="desc-list">
                  <div v-for="(item1, index1) in configObject[item.id]" :key="index1" class="list-item">
                    <div>{{ index1 + 1 }}</div>
                    <div>
                      <span>值：</span>
                      <span>{{ item.type==='status' ? item1.value : item1.statusValue }}</span>
                    </div>
                    <div>
                      <span>释义：</span>
                      <span>{{ item1.name }}</span>
                    </div>
                    <div>
                      <span>复位状态：</span>
                      <!-- <span>{{ item1.state ? '是' : '否' }}</span> -->
                      <span>{{ item1.resetState ? '是' : '否' }}</span>
                    </div>

                    <div v-if="item.type!=='control' && item.type!=='board_command'">
                      <span>二维图标：</span>
                      <div v-if="item1.iconCode&&!isImage(item1.iconCode)" style="display: flex; align-items: center;">
                        <svg-icon color="#999" :icon-class="item1.iconCode" style="height: 20px; width: 26px; margin-right: 5px" />
                        <span>{{ item1.iconName }}</span>
                      </div>
                      <img
                       v-else-if="item1.iconCode&&isImage(item1.iconCode)"
                    :src="app.fileUrl + 'img/' + item1.iconCode"
                    class="single-uploader__image"
                      />
                      <svg v-else t="1733899749758" class="icon" viewBox="0 0 1152 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1603" width="20" height="20"><path d="M871.125 433.75a119.85 119.85 0 1 0 0-239.66 119.85 119.85 0 0 0 0 239.66z m209.622-399.318H102.272c-38.955 0-69.93 31.701-69.93 70.656v817.067c0 38.954 30.975 70.656 69.93 70.656h978.475c38.954 0 69.93-31.702 69.93-70.656V105.088c0-38.955-30.976-70.656-69.93-70.656z m-257.28 493.44a42.837 42.837 0 0 0-31.958-15.488c-12.714 0-21.674 5.973-31.957 14.208l-46.677 39.467c-9.728 6.997-17.494 11.733-28.672 11.733a41.301 41.301 0 0 1-27.478-10.24 338.09 338.09 0 0 1-10.752-10.24L511.701 412.075a55.04 55.04 0 0 0-41.685-18.774c-16.725 0-32.213 8.278-41.941 19.499L112.213 793.643V143.53c2.475-16.982 15.702-29.227 32.683-29.227h892.928c17.237 0 31.19 12.757 32.213 29.952l0.726 649.899L823.38 527.872z" p-id="1604" fill="#cccccc"></path></svg>
                    </div>
                   <!-- <div style="flex: 1;"> -->
                   <div v-if="item.type!=='control' && item.type!=='board_command'">
                     <span>颜色：</span>
                     <span>{{ colorOptions[item1.warnColor] || '' }}</span>
                   </div>
                  </div>
                </div>
                <div v-else-if="['adjustment'].includes(item.type) && configObject[item.id]" class="desc-list">
                  <div v-for="(item1, index1) in configObject[item.id]" :key="index1" class="list-item">
                    <div>
                      <span>状态值范围：</span>
                      <span>{{ item1.minValue }}--{{ item1.maxValue }}</span>
                    </div>
                    <div>
                      <span>复位状态：</span>
                      <span>{{ item1.resetValue !== null && item1.resetValue !== undefined ? item1.resetValue : '无' }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </CardContent>

    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable @close="close">
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <s-form
        :list="form.list"
        v-model="form.data"
        :isEdit="form.isEdit"
        :formRef="formRef"
        label-width="120px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      <div class="upload">
        <p>图片(与设备相关的各类图片)</p>
        <el-upload
        action="#"
        ref="uploadRef"
        :auto-upload="false"
        :http-request="upload"
        :limit="3"
        :on-remove="handleRemove"
        multiple
        :on-change="handleChangePic"
        :file-list="imgList"
        list-type="picture-card"
      >
        <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
      </el-upload>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
    <MyContextMenu ref="myContextMenu" v-model:show="showRightMenu" :menuList="menuList"></MyContextMenu>


    <el-drawer v-model="measureDialog.visible" :destroy-on-close="true" size="45%" class="drawer-content">
      <template #header>
        <h4>{{ measureDialog.title }}</h4>
      </template>
      <template #default>
        <s-form
          :list="measureFormConfig"
          v-model="measureForm.measurePoint"
          isEdit
          :formRef="measureFormRef"
          label-width="100px"
          label-position="top"
          requireAsteriskPosition="right"
          class="el-form_fourH"
        />
        <EditTable
          style="margin-top: 30px;"
          title="状态值"
          v-model:tableData="measureForm.configList"
          :type="measureForm.measurePoint.type"
          v-if="measureForm.measurePoint && ['status', 'control','adjustment', 'board_command'].includes(measureForm.measurePoint.type)"
        />
      </template>
      <template #footer>
        <div class="dialog-footer dialog-footer_center">
          <el-button @click="measureDialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="saveMeasureForm">保存</el-button>
        </div>
      </template>
    </el-drawer>
    <!-- 阈值侧边栏 -->
    <HandleDrawer
      v-model:drawerVisible="drawerVisible"
      :info="deviceInfo"
      :id="deviceInfo.id"
      @refreshData="getTableList">
    </HandleDrawer>
  </div>
</template>
<script lang="ts">
export default {
  name: 'device'
}
</script>
<script setup lang="ts">
import {TableColumnsCtx} from '@suit/components-front/packages/Table/src/types'
import { reactive, getCurrentInstance, ref, onMounted, toRefs, computed, h, nextTick } from 'vue'
import {api} from '@/api/api'
import { DeviceTypeResult, FormConfig, FormRef, TreeTableRef } from '@/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useStore from '@/store'
import Measure from './measure.vue'
import { deepCloneArray, transformTozTreeFormat, expandChange, tableRowClass } from '@/utils'
import TreeTableSearch from '@/utils/treeTableSearch'
import { FilePageResult } from '@/types';
import rootNode from '@/assets/img/rootnode.png'
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
import MyContextMenu from "@/views/project/bim/model/components/myContextMenu.vue";
import { Rule } from 'async-validator';
import HeaderCard from '../components/HeaderCard.vue'
import Explain from '../components/Explain.vue'
import CardContent from '../components/CardContent.vue'
import TreeSearch from '../components/TreeSearch.vue'
import iconJson from "@/iconfont/iconfont.json";
import HandleDrawer from './components/HandleDrawer.vue';


const iconList =  [] as Array<any>;
initIcon()
function initIcon() {
  iconJson.glyphs.forEach((item:any) => {
    iconList.push({name:item.name,fontClass:item.font_class})
  })
}

const getIconName = (fontClass) => {
  console.log(fontClass, 'fontClass')
  const code = fontClass && fontClass.indexOf('Icon:') === 0 ? fontClass.substring(5) : fontClass
  const temp = iconList.find(item => item.fontClass === code)
  return temp ? temp.name : ''
}
const colorOptions = {
  'gray': '灰色',
  'green': '绿色',
  'blue': '蓝色',
  'yellow': '黄色',
  'orange': '橙色',
  'red': '红色'
}
const searchValue = ref<string>('');
let pageDesc = ref<string>('这是物联测控管理页面')
let isVisible = ref<boolean>(true)
let query = ref<string>('');
let treeData = ref<any[]>([])
let categoryNodeData = ref<any>({})
let showRightMenu = ref<boolean>(false)
let menuList = ref<any[]>([]);
let currentCategory = ref<any>({});
const treeSearchRef = ref<any>(null);
const state = reactive({
  // 遮罩层
  loading: true,
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  // 分页数据
  deviceTypeList: [] as DeviceTypeResult[],
  orginalData: [] as DeviceTypeResult[],
  columns: [
    {
      prop: 'name',
      label: '测点名称',
      // label: '设备类型名称',
      // render(scope: any) {
      //   if(scope.row.treeLevel === 1) {
      //     return h('div', {}, [
      //     h('img', {
      //       style:'margin-right: 10px; object-fit: cover; height: 16px;',
      //       src: rootNode } ),
      //     h('span', {}, scope.row.name)
      //   ])
      //   } else {
      //     return h('div', {}, [
      //     h('span', {}, scope.row.name)
      //     ])
      //   }
      // }
      // isTree: true
    },
    {
      prop: 'code',
      label: '测点code'
      // label: '设备类型编码'
    },
    {
      prop: 'typeStr',
      label: '测点类型'
    },
    // {
    //   prop: 'monitorEquipment',
    //   label: '监测设备'
    // },
    // {
    //   prop: 'remark',
    //   label: '描述'
    // },
    {
      isOperate: true,
      label: '操作',
      fixed: 'right',
      width: 162,
      list: [
        // {
        //   class: 'icon-xinzeng-tianjia',
        //   label: '新增',
        //   filter(scope: any) {
        //     return !scope.row.parentId;
        //   },
        //   click(scope: any) {
        //     addDeviceType(scope)
        //   }
        // },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            // updateDeviceType(scope)
            updateMeasure(scope)
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          privilege: 'P_sblx_scsblx',
          // filter(scope: any) {
          //   return scope.row.leaf
          // },
          click(scope: any) {
            // deleteDeviceType(scope)
            deleteMeasure(scope)
          }
        },
        // {
        //   class: 'icon-details_fill',
        //   label: '测点详情',
        //   filter(scope: any) {
        //     return scope.row.parentId
        //   },
        //   click(scope: any) {
        //     measure(scope)
        //   }
        // }
      ]
    }
  ] as TableColumnsCtx,
  measureList: [],
  measureForm: {
    configList: [] as Array<api.MeasurePointConfig>,
    measurePoint: {} as api.MeasurePoint
  } as api.MeasureAndConfigDto,
  measureFormConfig: [] as Array<any>,
  tableSearchForm: {
    name: '',
    type: '',
    id: 0
  },
  // 查询
  queryParams: {
    currPage: 1,
    pageSize: 1000,
    params: {
      name: '',
      code: ''
    }
  },
  // 查询
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '监测参数名称',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 's-select',
      prop: 'type',
      placeholder: '请选择监测参数类型',
      options: app.dictMap['measure_type'].map((i: any) => ({ label: i.name, value: i.code})),
      clearable: true
    }
  ] as FormConfig,
  // searchConfig: [
  //   {
  //     tag: 'el-input',
  //     prop: 'name',
  //     placeholder: '请输入名称或编码关键字',
  //     maxlength: '255',
  //     clearable: true
  //   },
  //   // {
  //   //   tag: 'el-input',
  //   //   prop: 'code',
  //   //   placeholder: '设备类型编码',
  //   //   clearable: true
  //   // }
  // ] as FormConfig,
  // 弹框
  dialog: {
    title: '添加设备类型',
    visible: false,
    type: 'create',
    ico: ''
  },
  measureDialog: {
    title: '添加',
    visible: false,
    type: 'create',
    ico: ''
  },
  // 添加form表单
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '设备类型名称',
      span: 24,
      placeholder: '请输入设备类型名称',
      maxlength: '255',
      rules: [{ required: true, message: '设备类型名称不能为空'}]
    },{
      tag: 'el-input',
      prop: 'code',
      label: '设备类型编码',
      span: 24,
      placeholder: '请输入设备类型编码',
      maxlength: '255',
      rules: [{ required: true, message: '设备类型编码不能为空'}]
    },
    // {
    //   tag: 'el-input',
    //   prop: 'monitorEquipment',
    //   label: '监测设备',
    //   placeholder: '请输入监测设备',
    // },
    {
      tag: 'el-input',
      prop: 'remark',
      label: '工作原理描述',
      span: 24,
      maxlength: '255',
      placeholder: '请输入设备类型描述',
      type: 'textarea'
    }] as FormConfig,
    data: {} as api.DeviceType,
    isEdit: true
  },
  formRef: {} as FormRef,
  measureFormRef: {} as FormRef,
  saveLoading: false,
  // 测点
  measureVisible: false,
  deviceTypeId: 0,
  treeTableSearch: new TreeTableSearch({
    color: 'red',
    filterAttrs: ['name', 'code']
  }),
  imgList: [] as FilePageResult,
  deleteImgId: [] as number[],
  formData: new FormData(),
  list: [] as any[]
})

const {
  loading,
  total,
  measureFormRef,
  measureDialog,
  pageSizes,
  deviceTypeList,
  orginalData,
  columns,
  queryParams,
  searchConfig,
  dialog,
  form,
  formRef,
  saveLoading,
  measureVisible,
  deviceTypeId,
  tableSearchForm,
  measureList,
  treeTableSearch,
  measureFormConfig,
  measureForm,
  imgList,
  formData
} = toRefs(state);

  // 初始化
  onMounted(() => {
    getDeviceTypeList();
  })

  // 上传之前判断
  // function handleBeforeUpload(file: UploadRawFile) {
  //   const testmsg = /^image\/(jpeg|png|jpg)$/.test(file.type)
  //   const isLt2M = file.size / 1024 / 1024 < 10;
  //   if(!testmsg) {
  //     ElMessage.warning('请上传图片');
  //   }
  //   if (!isLt2M) {
  //     ElMessage.warning('上传图片不能大于10M');
  //   }
  //   return true;
  // }
  //
    function close() {
      state.imgList = []
    }
  // 获取图片列表
  async function getImgList() {
    if (state.form.data.docId) {
      const api = await proxy.$api();
      const res = await api.api.docRest.attachList.request({ docId: state.form.data.docId });
      if(res && res.success) {
        for (let i = 0; i < res.result.length; i++) {
          state.imgList.push({
            url: app.fileUrl + 'img/' + res.result[i].fileName,
            id: res.result[i].id,
            name: res.result[i].originalFileName
          })
        }
      }else {
        ElMessage.error(res.message);
      }
    }
  }

  async function handleChangePic(file: any) {
    if(state.dialog.title === '编辑设备类型') {
      state.list = state.imgList
    }
    const ext = file.name.substring(file.name.lastIndexOf('.') + 1)
    const extension =
      ext === 'jpg' || ext === 'png' || ext === 'webp' || ext === 'gif'
    if (!extension) {
        ElMessage.error('只能上传图片')
        state.imgList = state.list.map((inner: any) => {
          if (inner.uid !== file.uid) {
            return inner
          }
        })
        return false
    }
    const isLt2M = file.size / 1024 / 1024 < 10;
    if (!isLt2M) {
      ElMessage.error('上传图片不能大于10M');
      state.imgList = state.list.map((inner: any) => {
        if (inner.uid !== file.uid) {
          return inner
        }
      })
      return false
    }
    if(state.dialog.title === '添加设备类型') {
      state.list.push(file)
    }
    return true;
  }

  //删除
  function handleRemove(file: any) {
    state.list = state.list.filter((inner: any) => {
        if(inner.uid !== file.uid) {
          return inner
        }
    })
    if (file.status === 'success') {
      state.deleteImgId.push(file.id)
    }
  }


  async function upload(file: any) {
    state.formData.append('attach', file.file);
  }
  // table - 查询
  async function getDeviceTypeList() {
    treeSearchRef.value?.clearAddDom()
    treeData.value = [];
    state.orginalData = [];
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.list.request(state.queryParams);
    // const res = await api.api.deviceTypeRest.listChildrenAndParent.request({});
    if(res && res.success) {
      resetExpendStatus(res.result.list)
      treeData.value = transformTozTreeFormat(treeData.value)
      state.queryParams.params.name && searchFun();
      state.total = res.result.total;
      state.loading = false;
    } else {
      ElMessage.error(res.message);
    }
  }

  function resetExpendStatus(result: DeviceTypeResult[]) {
    const oldData = treeData.value.slice()
    if (oldData.length === 0) {
      treeData.value = result
      state.orginalData = deepCloneArray(treeData.value)
      return
    }
    treeData.value = result.map((item: any, index) => {
      const find = oldData.find((innerItem: any) => innerItem.id === item.id)
      if (find) {
        return { ...find, ...item }
      } else {
        return item
      }
    })
    state.orginalData = treeData.value.slice(0)
  }

  // 重置
  function resetSearch() {
    state.tableSearchForm.name = ''
    state.tableSearchForm.type = ''
    getMeasureList()
  }

  /** 列表关键字搜索
   * @function searchFun
   */
  // const treeTableRef = ref<TreeTableRef>({
  //   search: () => {},
  // });
  function searchFun() {
    // (treeTableRef.value as TreeTableRef).search(state.queryParams.params.name);
    const treeTableSearchObj = state.treeTableSearch.search(
      state.orginalData,
      state.queryParams.params.name
    )
    state.deviceTypeList = treeTableSearchObj.searchData
    state.deviceTypeList = transformTozTreeFormat(state.deviceTypeList)
  }

  // const filterTableData = computed(() => {
  //   return state.deviceTypeList.filter((item: any) => !state.queryParams.params.name || item.name.toLowerCase().includes(state.queryParams.params.name.toLowerCase()))
  // })

  // 添加
  function addDeviceType(val?: any) {
    state.form.data = {}
    state.dialog = {
      title: '添加设备类型',
      visible: true,
      type: 'create',
      ico: 'icon-tianjia1'
    }
    state.list = []
    if(val) {
      state.form.data.parentId = val.id;
      state.form.data.parentCode = val.code;
      state.form.data.parentName = val.name;
      state.dialog.ico = 'icon-xinzeng-tianjia'
    }
  }

  // 保存
  const uploadRef = ref()
  function save() {
    state.formRef.validate!(async (valid:any) => {
      if(valid) {
        state.formData = new FormData()
        uploadRef.value.submit()
        if (state.deleteImgId && state.deleteImgId.length > 0) {
          state.formData.append('delIds', String(state.deleteImgId))
        } else {
          state.formData.append('delIds', String([]))
        }
        if (state.form.data.docId ) {
          state.formData.append('docId', String(state.form.data.docId))
        }
        const api = await proxy.$api();
        const res1 = await api.api.docRest.uploadDoc.request({},{ data:state.formData});
        if(res1.success) {
          state.form.data.docId = res1.result.id
        } else {
          if(res1) ElMessage.error(res1.message)
        }
        // 表单保存
        state.saveLoading = true
        // const api = await proxy.$api();
        const res = await api.api.deviceTypeRest.saveDeviceType.request(state.form.data);
        // const res = await api.api.deviceTypeRest.save.request(JSON.stringify(state.form.data));
        if(res && res.success) {
          state.saveLoading = false;
          ElMessage.success(res.message);
          state.dialog.visible = false;
          getDeviceTypeList();
        } else {
          state.saveLoading = false;
          if(res) ElMessage.error(res.message);
          // state.dialog.visible = false;
        }
      }
    })
  }

  // 编辑
  function updateDeviceType(val: any) {
    state.form.data = {...val};
    state.dialog = {
      title: '编辑设备类型',
      visible: true,
      type: 'update',
      ico: 'icon-wenbenshuru'
    };
    getImgList();
  }

  // 删除
  function deleteDeviceType(val: any) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.deviceTypeRest.remove.request({id: val.id});
        if(res && res.success) {
          ElMessage.success(res.message);
          getDeviceTypeList();
        } else {
          ElMessage.error(res.message);
        }
      })
  }

  // 测点详情
  function measure(val: any) {
    state.deviceTypeId = val.row.id;
    state.measureVisible = true;
  }
const layoutStyle = computed(() => {
  return {
    height: isVisible.value ? 'calc(100vh - 270px)' : 'calc(100vh - 185px)',
    marginTop: isVisible.value ? 0 : '15px'
  }
})
function nodeClickHandle(data: any, isTreeClick?: boolean, node?: any) {
  currentCategory.value = data
  getMeasureList()
}
const getMenuList = (event: any, data: any, isShow: boolean) => {
  if (!isShow) {
    return
  }
  if (data.treeLevel === 1) {
    menuList.value = [
      { name: '新增', click: addDeviceType, param: data },
      { name: '修改', click: updateDeviceType, code: 'dbs_category_update', param: data }
    ]
    if (!data.children || !data.children.length) {
      // menuList.value.push({ name: '删除', color: '#ff0000', click: deleteDeviceType, code: 'dbs_category_delete', param: data })
    }
  } else if (data.treeLevel === 2) {
    menuList.value = [
      { name: '修改', click: updateDeviceType, code: 'dbs_category_update', param: data }
    ]
  }
  if (treeSearchRef.value) {
    nextTick(() => {
      treeSearchRef.value.changeMenuState(event, data, isShow, menuList.value)
    })
  }
}
function foldMenu(event: any, data: any){
  if (data.treeLevel === 1) {
    menuList.value = [
      { name: '新增', click: addDeviceType, param: data },
      { name: '修改', click: updateDeviceType, code: 'dbs_category_update', param: data }
    ]
    if (!data.children || !data.children.length) {
      menuList.value.push({ name: '删除', color: '#ff0000', click: deleteDeviceType, code: 'dbs_category_delete', param: data })
    }
  } else if (data.treeLevel === 2) {
    menuList.value = [
      { name: '修改', click: updateDeviceType, code: 'dbs_category_update', param: data }
    ]
  }
  categoryNodeData.value = data
  showRightMenu.value = !showRightMenu.value;
  const clientHeight = document.body.clientHeight || 0
  let { clientX, clientY } = event
  if (clientY + 96 >= clientHeight) {
    clientY = clientY - 96
  }
  const dom = document.getElementsByClassName('myContextMenu')[0] as any
  dom.style.top = clientY + 'px';
  dom.style.left = clientX + 'px';
}
// 查询
async function getMeasureList() {
  if (!currentCategory.value) {
    return
  }
  const params = { ...state.tableSearchForm }
  params.id = currentCategory.value.id;
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.measureList.request(params);
  if(res && res.success) {
    state.measureList = res.result.map(item => {
      const temp = app.dictMap['measure_type'].find(item1 => item1.code === item.type)
      return {
        ...item,
        typeStr: temp ? temp.name : ''
      }
    });
    if (!state.measureList.length) {
      menuList.value.push({ name: '删除', color: '#ff0000', click: deleteDeviceType, code: 'dbs_category_delete', param: currentCategory.value || {} })
    }
  } else {
    ElMessage.error(res.message)
  }
}
const addMeasure = () => {
  if (JSON.stringify(currentCategory.value) === "{}" || currentCategory.value.treeLevel === 1) {
    return
  }
  getFormConfig()
  state.measureForm = {
    configList: [],
    measurePoint: {}
  };
  state.measureDialog = {
    title: '添加',
    visible: true,
    type: 'create',
    ico: 'icon-tianjia1'
  }
}
function changeHandle(val: any) {
    // debugger
  if(!state.measureForm.measurePoint?.id) {
    state.measureForm.configList = [];
  }
  getFormConfig(['measure', 'status', 'control','adjustment', 'board_command'].findIndex(item => item === val) + 1)
}
// 大小比较校验
function validatePass1() {
  return (rule:Rule, value:string, callback:any) => {
    if (state.measureForm.measurePoint && state.measureForm.measurePoint.minLimit && state.measureForm.measurePoint.minLimit >= Number(value) ) {
      callback(new Error('上限值应大于下限值'))
    } else {
      callback()
    }
  }
}
function validatePass2() {
  return (rule:Rule, value:string, callback:any) => {
    if (state.measureForm.measurePoint && state.measureForm.measurePoint.maxLimit && state.measureForm.measurePoint.maxLimit <= Number(value) ) {
      callback(new Error('下限值应小于上限值'))
    } else {
      callback()
    }
  }
}
function validatePass3() {
  return (rule:Rule, value:string, callback:any) => {
    if ((state.measureForm.measurePoint && state.measureForm.measurePoint.minValue && state.measureForm.measurePoint.minValue >= Number(value))
      || (state.measureForm.measurePoint && state.measureForm.measurePoint.maxLimit && Number(value) >= state.measureForm.measurePoint.maxLimit) ) {
      callback(new Error('最大值应大于最小值小于上限值'))
    } else {
      callback()
    }
  }
}
function validatePass4() {
  return (rule:Rule, value:string, callback:any) => {
    if ((state.measureForm.measurePoint && state.measureForm.measurePoint.maxValue && state.measureForm.measurePoint.maxValue <= Number(value))
      || (state.measureForm.measurePoint && state.measureForm.measurePoint.minLimit && Number(value) <= state.measureForm.measurePoint.minLimit) ) {
      callback(new Error('最小值应小于最大值大于下限值'))
    } else {
      callback()
    }
  }
}
// 获取表单配置 1: 遥测量  2: 遥信量  3: 遥控量  4: 遥调量 5: 情报板命令
const getFormConfig = (type = 1) => {
  const formConfig = [
    {
      tag: 'el-input',
      prop: 'name',
      label: '监测参数名称',
      span: 24,
      placeholder: '请输入监测参数名称',
      maxlength: '255',
      rules: [{ required: true, message: '监测参数名称不能为空'}],
      filterType: [1, 2, 3, 4, 5]
    },
    {
      tag: 'el-input',
      prop: 'code',
      label: '编码',
      span: 24,
      offset: 0.5,
      placeholder: '请输入编码',
      maxlength: '255',
      rules: [{ required: true, message: '编码不能为空'}],
      filterType: [1, 2, 3, 4, 5]
    },
    {
      tag: 's-select',
      prop: 'type',
      label: '监测参数类型',
      span: 24,
      offset: 0.5,
      placeholder: '请选择监测参数类型',
      options: app.dictMap['measure_type'].map((i: any) => ({ label: i.name, value: i.code})),
      rules: [{ required: true, message: '监测参数类型不能为空'}],
      onChange: changeHandle,
      filterType: [1, 2, 3, 4, 5]
    },
    {
      tag: 'el-input',
      prop: 'unit',
      label: '单位',
      span: 24,
      placeholder: '请输入单位',
      maxlength: '30',
      rules: [{ required: true, message: '单位不能为空'}],
      filterType: [1]
    },
    {
      tag: 'el-input',
      prop: 'maxLimit',
      label: '上限值',
      span: 24,
      maxlength: '30',
      type: 'number',
      // min: '0',
      placeholder: '请输入上限值',
      rules: [{validator: validatePass1(), trigger: 'blur'}],
      filterType: [1]
    },
    {
      tag: 'el-input',
      prop: 'minLimit',
      label: '下限值',
      span: 24,
      offset: 0.5,
      maxlength: '30',
      type: 'number',
      // min: '0',
      placeholder: '请输入下限值',
      rules: [{validator: validatePass2(), trigger: 'blur'}],
      filterType: [1]
    },
    {
      tag: 'el-input',
      prop: 'maxValue',
      label: '最大值',
      span: 24,
      offset: 0.5,
      maxlength: '30',
      type: 'number',
      // min: '0',
      placeholder: '请输入最大值',
      rules: [{validator: validatePass3(), trigger: 'blur'}],
      filterType: [1]
    },
    {
      tag: 'el-input',
      prop: 'minValue',
      label: '最小值',
      span: 24,
      maxlength: '30',
      type: 'number',
      // min: '0',
      placeholder: '请输入最小值',
      rules: [{validator: validatePass4(), trigger: 'blur'}],
      filterType: [1]
    },
    {
      tag: 'el-input',
      prop: 'period',
      label: '采集周期',
      span: 24,
      maxlength: '255',
      placeholder: '请输入采集周期',
      filterType: [1, 2, 3]
    },
    {
      tag: 'el-input',
      prop: 'period',
      label: '数值',
      span: 24,
      maxlength: '255',
      placeholder: '请输入数值',
      filterType: []
    },
    {
      tag: 'el-input',
      prop: 'period',
      label: '时间单位',
      span: 24,
      maxlength: '255',
      placeholder: '请输入时间单位',
      filterType: []
    },
    {
      tag: 'el-input',
      prop: 'standard',
      label: '基准值',
      span: 24,
      offset: 1,
      maxlength: '255',
      placeholder: '请输入基准值',
      filterType: [1]
    }
  ]
  state.measureFormConfig = formConfig.filter(item => item.filterType.includes(type)).map(item => ({...item, filterType: undefined}))
}
const saveMeasureForm = () => {
  state.measureFormRef.validate!(async (valid:any) => {
    if (valid) {
      if(state.measureForm.measurePoint?.id) {
        /**
         * 判断测点类型是否由状态值改为其它值
         *  是：判断状态值数据原来有值，现在为空
         */
        // if(state.measureForm.measurePoint?.type !== 'status' && state.measureForm.measurePoint?.type !== 'control' && state.measureForm.configList && state.measureForm.configList.length > 0) {
        // if(state.measureForm.measurePoint?.type !== 'status' && state.measureForm.measurePoint?.type !== 'control' && state.measureForm.configList && state.measureForm.configList.length > 0) {
        if(state.measureForm.measurePoint?.type !== 'status' && state.measureForm.measurePoint?.type !== 'control' && state.measureForm.measurePoint?.type !== 'board_command' && state.measureForm.measurePoint?.type !== 'adjustment' && state.measureForm.configList && state.measureForm.configList.length > 0) {
          ElMessageBox.confirm('已经添加了状态值，确定要删除吗？', '警告', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
            customClass: 'warning',
          })
            .then(async () => {
              await postSaveMeasureAndConfig();
            })
            .catch(() => {

            })
        } else {
          await postSaveMeasureAndConfig();
        }
      } else {
        await postSaveMeasureAndConfig();
      }
    }
  })
}
  //判断图片方法
  const isImage=(url)=>{
    if(!url) return
    const imageExtensions = ['jpg', 'png', 'webp', 'gif'];
    return imageExtensions.includes(url.substring(url.lastIndexOf('.') + 1))
  }
// 保存调接口
async function postSaveMeasureAndConfig() {
  state.saveLoading = true;
  if(state.measureForm.measurePoint) state.measureForm.measurePoint.deviceTypeId = currentCategory.value.id;
  // if(state.measureForm.measurePoint?.type !== 'status' && state.measureForm.measurePoint?.type !== 'control') state.measureForm.configList = [];
  if(state.measureForm.measurePoint?.type !== 'status' && state.measureForm.measurePoint?.type !== 'control' && state.measureForm.measurePoint?.type !== 'board_command' && state.measureForm.measurePoint?.type !== 'adjustment') state.measureForm.configList = [];
  state.measureForm.configList?.forEach((item: api.MeasurePointConfig) => {
    if(!item.measurePointId) {
      delete item.recordCreateDate
      if(state.measureForm.measurePoint?.id) item.measurePointId = state.measureForm.measurePoint.id;
    }
  })

  let obj={
    ...state.measureForm,
    // configList: state.measureForm?.configList?.map(item => ({ ...item, state: item.state ? 1 : 0, iconCode: item.iconCode ? (isImage(item.iconCode) ?  item.iconCode: `Icon:${item.iconCode}` ) : undefined})) || []
    configList: state.measureForm?.configList?.map(item => ({ ...item, resetState: item.resetState ? 1 : 0, iconCode: item.iconCode ? (isImage(item.iconCode) ?  item.iconCode: `Icon:${item.iconCode}` ) : undefined})) || []
  }
  if(['adjustment','control', 'board_command'].includes(obj.measurePoint?.type)) {
    obj.controlConfigList=obj.configList
    obj.configList = [];
  }
  if(obj.measurePoint?.type === 'control' || obj.measurePoint?.type === 'board_command') {
    if(obj.controlConfigList.length>1){
    const allResetStateFalse =  obj.controlConfigList.every(item =>!item.resetState);
    if(allResetStateFalse){ state.saveLoading = false; ElMessage.error('复位状态值不可全部关闭'); return}
    }
  }
  // if(obj.measurePoint?.type === 'control') {
  //   const allResetStateFalse =  obj.controlConfigList.every(item =>!item.resetState);
  //   if(allResetStateFalse){ ElMessage.error('不可全部关闭'); return}
  // }
  // state.saveLoading = false;
  // return
  if(obj.measurePoint?.type === 'adjustment') {
    if(obj.controlConfigList[0].maxValue<obj.controlConfigList[0].minValue){
      state.saveLoading = false;
      ElMessage.error('最大值应大于最小值');
      return;
    }
     if(obj.controlConfigList[0].maxValue<obj.controlConfigList[0].resetValue||obj.controlConfigList[0].resetValue<obj.controlConfigList[0].minValue){
      state.saveLoading = false;
      ElMessage.error('复位值应在最小值和最大值之间');
      return;
    }
  }
  state.saveLoading = false;
  const api = await proxy.$api();
  // const res = await api.api.deviceTypeRest.saveMeasureAndConfig.request({
  //   ...state.measureForm,
  //   configList: state.measureForm?.configList?.map(item => ({ ...item, state: item.state ? 1 : 0, iconCode: item.iconCode ? `Icon:${item.iconCode}` : undefined })) || []
  // } as any);
  const res = await api.api.deviceTypeRest.saveMeasureAndConfig.request(obj);
  if(res && res.success) {
    if(state.measureForm.configList) {
      configObject.value[res.result.id] = [...state.measureForm.configList];
    }
    state.saveLoading = false;
    ElMessage.success(res.message);
    state.measureDialog.visible = false;
    getMeasureList();
  } else {
    state.saveLoading = false;
    if(res) ElMessage.error(res.message);
    // state.dialog.visible = false;
  }
}
// 获取单个测点及测点配置
let configObject = ref<Record<number, api.MeasurePointConfig[]>>({});
let alertConfigList = ref<Record<number, api.MeasurePointConfig[]>>({});
async function getMeasureAndConfig(row: any) {
  // if(configObject.value[row.id] === undefined) {
    const api = await proxy.$api();
    // const res = await api.api.deviceTypeRest.saveMeasureAndConfig.request({id: row.id});
    const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({id: row.id});
    if(res && res.success) {
      if(['adjustment','control', 'board_command'].includes(row.type)) {
        //  configObject.value[row.id] = res.result.controlConfigList.map(item => ({...item, state: !!item.state, iconCode: item.iconCode && item.iconCode.indexOf('Icon:') === 0 ? item.iconCode.substring(5) : item.iconCode, iconName: getIconName(item.iconCode)}))
         configObject.value[row.id] = res.result.controlConfigList.map(item => ({...item, resetState: !!item.resetState, iconCode: item.iconCode && item.iconCode.indexOf('Icon:') === 0 ? item.iconCode.substring(5) : item.iconCode, iconName: getIconName(item.iconCode)}))
      }else{
        // configObject.value[row.id] = state.measureForm.configList = res.result.configList.map(item => ({...item, state: !!item.state, iconCode: item.iconCode && item.iconCode.indexOf('Icon:') === 0 ? item.iconCode.substring(5) : item.iconCode, iconName: getIconName(item.iconCode)}));
        configObject.value[row.id] = state.measureForm.configList = res.result.configList.map(item => ({...item, resetState: !!item.resetState, iconCode: item.iconCode && item.iconCode.indexOf('Icon:') === 0 ? item.iconCode.substring(5) : item.iconCode, iconName: getIconName(item.iconCode)}));
      }
      row = res.result.measurePoint
      alertConfigList.value[row.id] =res.result.alertConfigList
    }
  // } else {
  //   state.measureForm.configList = JSON.parse(JSON.stringify(configObject.value[row.id]));
  // }
}
// 编辑
async function updateMeasure(val: any) {
  // val && val.row && val.row.type !== 'measure' && await getMeasureAndConfig(val.row);
  val && val.row && await getMeasureAndConfig(val.row);
  state.measureForm.measurePoint = { ...val.row }
  getFormConfig(['measure', 'status', 'control','adjustment', 'board_command'].findIndex(item => item === state.measureForm?.measurePoint?.type) + 1)
  state.measureDialog = {
    title: '编辑',
    visible: true,
    type: 'update',
    ico: 'icon-wenbenshuru'
  }
  if(['adjustment','control', 'board_command'].includes(val.row.type)) {
    measureForm.value.configList= configObject.value[val.row.id]
  }
   measureForm.value.alertConfigList= alertConfigList.value[val.row.id]
}
// 阈值
let drawerVisible = ref<boolean>(false);
let deviceInfo=reactive<any>({channelSelectinfo:{}})
async function thresholdMeasure(val: any) {
  if(val.row.type === 'status'){
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({
    id:val.row.id,
  });
  if(res.success) {
    const { configList } = res.result;
    deviceInfo.channelSelectinfo = val.row;// console.log('选择的测控参数',channel.value);
    deviceInfo.channelSelectinfo.configList = configList;
    drawerVisible.value = true;
  }
  }else{
  deviceInfo.channelSelectinfo = val.row;
  drawerVisible.value = true;
  }
}
function getTableList() {
  getMeasureList();
}
// 删除
function deleteMeasure(val: any) {
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  })
    .then(async () => {
      const api = await proxy.$api();
      const res = await api.api.deviceTypeRest.deleteMeasure.request({id: val.row.id});
      if(res && res.success) {
        ElMessage.success(res.message);
        getMeasureList();
      } else {
        ElMessage.error(res.message);
      }
    })
}

const changeFoldState = (data: any, isUnfold: boolean) => {
  if (isUnfold && !configObject.value[data.id]) {
    getMeasureAndConfig(data)
  }
  data.isUnfold = isUnfold
}
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
 .upload {
  margin-top: 30px;
    p {
      font-weight: 400;
      color: var(--el-text-color-secondary);
      margin:0 0 12px 0 !important;
    }
    .single-uploader {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
      text-align: center;
      width: 146px;
      height: 146px;
      &:hover {
        border-color: var(--el-color-primary);
      }

      &__image {
        width: 146px;
        height: 146px;
        display: inline-block;
        margin-right: 5px;
      }

      &__plus {
        width: 146px;
        // height: 157px;
        height: 146px;
        font-size: 28px;
        // color: map.get($icon-color, '');
        color:var(--icon-color-default);
        text-align: center;
      }

      &__remove {
        font-size: 12px;
        color: var(--el-color-error) !important;
        margin-top: 0px !important;
        position: absolute;
        right: 0;
        top: 0;
        color: var(--el-color-primary);
      }
    }
  }
.title-container {
  height: 50px;
  :deep(.el-card) {
    height: inherit;
  }
  :deep(.el-card__body) {
    display: flex;
    justify-content: space-between;
    // align-items: center;
    padding: 8px 30px 0px 30px !important;
    height: 100%;
  }

  :deep(.table){
    margin-top: 8px;
  }
}
.add {
  width: 99%;
  height: 32px;
  background: var(--el-color-primary);
  margin: 0 0 20px 0;
  color: var(--el-text-color-base);
  margin-top: 12px;
}
:deep(.drawer-content .el-form-item--default .el-form-item__content .el-select) {
  //width: 180px !important;
  width: calc(45vw - 50px) !important;
}
:deep(.drawer-content .el-form_fourH .el-form-item--default .el-form-item__content .el-input.el-input--default) {
  //width: 420px !important;
  width: calc(45vw - 50px) !important;
}
:deep(.el-form_fourH .el-row .el-col:nth-of-type(1) .el-form-item) {
  margin-top: 0;
}
:deep(.nodeCtx) {
  flex: 1;
}
.category-info{
  font-size: 14px;
  background-color: var(--el-bg-color-list);
  margin-top: 10px;
  padding:15px 20px 20px 15px;
  border-radius: 4px;
  .property-info{
    height: 35px;
    display: flex;
    justify-content: start;
  }
}
:deep(.searchBarWrapper) {
  margin-top: 20px;
  >div:last-child button{
    margin: 0;
  }
}
.search-content {
  margin: 18px 24px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .title {
    font-size: 14px;
    font-weight: bold;
    color: #262626;
    line-height: 30px;
  }
  .btn-group {
    display: flex;
    align-items: center;
    height: 100%;
    line-height: 30px;
    .btn {
      background: #4f7aff;
      padding: 0 13px;
      border-radius: 2px;
      font-size: 12px;
      font-weight: 350;
      color: #FFFFFF;
      margin-left: 20px;
      cursor: pointer;
    }
  }
}
.table-content {
  width: calc(100% - 48px);
  margin: auto;
  height: calc(100% - 66px);
  overflow-y: auto;
  &::-webkit-scrollbar {
    display: none;
  }
  .header-content {
    display: flex;
    align-items: center;
    height: 44px;
    line-height: 44px;
    background-color: #e9e9e9;
    font-size: 12px;
    font-weight: bold;
    color: #8C8C8C;
    text-align: center;
  }
  .primary {
    color: #4F7AFF;
  }
  .danger {
    color: #FF0000;
  }
  .body-content {
    .body-row {
      .row-content {
        height: 47px;
        font-size: 14px;
        font-weight: 500;
        color: #262626;
        display: flex;
        line-height: 14px;
        &:nth-child(odd) {
          background: #fafafa;
        }
        &:nth-child(even) {
          background: #ffffff;
        }
        .row-item {
          display: flex;
          align-items: center;
          justify-content: center;
          .btn {
            margin-left: 22px;
            cursor: pointer;
            &:nth-of-type(1) {
              margin-left: 0;
            }
          }
          svg {
            cursor: pointer;
          }
        }
      }
      .desc-content {
        background: #f2f2f2;
        .desc {
          padding: 22px 130px 0;
          display: flex;
          flex-wrap: wrap;
          .label-item {
            display: flex;
            align-items: center;
            line-height: 14px;
            margin-bottom: 22px;
            width: 240px;
            font-size: 14px;
            font-weight: 350;
            span:nth-of-type(1) {
              color: #8c8c8c;
            }
            span:nth-of-type(2) {
              color: #262626;
              margin-left: 30px;
            }
          }
        }
        .desc-list {
          padding: 16px 60px;
          .list-item {
            margin-top: 12px;
            display: flex;
            justify-content: space-around;
            flex-wrap: wrap;
            min-height: 44px;
            line-height: 14px;
            background: #ffffff;
            font-size: 14px;
            font-weight: 350;
            border-radius: 4px;
            &:nth-of-type(1) {
              margin-top: 0;
            }
            > div {
              flex-shrink: 0;
              display: flex;
              align-items: center;
              color: #262626;
              &:nth-of-type(1) {
                padding-left: 52px;
              }
              span:nth-of-type(1) {
                color: #8c8c8c;
              }
            }
          }
        }
      }
    }
  }
}
:deep(.el-drawer__header) {
  background: #FAFAFA;
  margin-bottom: 0 !important;
  color: #333333 !important;
  padding-top: 0;
  line-height: 50px;
  h4 {
    margin: 0;
  }
}
.single-uploader__image {
  width: 30px;
  height: 30px;
  object-fit: contain;
}
</style>
