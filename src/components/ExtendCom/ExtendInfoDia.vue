<template>
  <!-- 扩展信息 -->
  <el-dialog title="扩展信息" v-model="dialogVisible" :destroy-on-close="true" :close-on-click-modal="false" class="el-dialog_two" @close="close">
    <template #header>
      <div class="my-header">
        <i class="icon iconfont icon-map-site-full"></i>
        <h4>扩展信息</h4>
        <!-- 扩展字段按钮 -->
        <!-- <el-button type="primary" class="extendBtn" @click="tableExtClick">
          扩展字段
          <el-icon class="el-icon--right"><DArrowRight /></el-icon>
        </el-button> -->
        <!-- 添加实例级扩展字段按钮 -->
        <i class="icon iconfont icon-a-lujing6720 extendAdd" @click="tableExtClick"></i>
      </div>
    </template>
    <!-- 非关联字段 -->
    <el-form :model="formData" label-position="top" label-width="100px" :inline="true" class="no-assetlink-form">
      <el-form-item v-for="(item, index) in noAssetLinkData" :key="index" :label="item.name" :prop="item.code">
        <template #label>
          <span>{{ item.name }}</span>
          <!-- 编辑 -->
          <i v-if="isShowBtn(item)" class="icon iconfont icon-wenbenshuru" @click="editRecordExt(item, index)"></i>
          <!-- 删除 -->
          <i v-if="isShowBtn(item)" class="icon iconfont icon-close1" @click="deleteRecordExt(item, index)"></i>
        </template>
        <!-- String -->
        <el-input v-if="item.dataType === 'String'" v-model="formData[item.code]" :placeholder="'请输入' + item.name" clearable/>
        <!-- Double、Long -->
        <el-input-number
          v-if="item.dataType === 'Double' || item.dataType === 'Long'"
          v-model="formData[item.code]"
          :precision="item.dataType === 'Long' ? 0 : undefined"
          :controls="false"
        />
        <!-- Date -->
        <el-date-picker v-if="item.dataType === 'Date'" v-model="formData[item.code]" placeholder="请选择日期"/>
        <!-- Boolean -->
        <el-switch v-if="item.dataType === 'Boolean'" v-model="formData[item.code]"/>
        <!-- Json -->
        <VAceEditor
          v-if="item.dataType === 'Json'"
          v-model:value="formData[item.code]"
          lang="json"
          :theme="aceConfig.theme"
          :options="aceConfig.options"
          :readonly="aceConfig.readOnly"
          style="width: 28.6vw;height:270px"/>
        <!-- Long:DocInfo 附件 -->
        <ExtendDocBtn v-if="item.dataType === 'Long:DocInfo'" v-model:docId="formData[item.code]"/>
      </el-form-item>
    </el-form>
    <!-- 关联字段 -->
    <div class="links" :class="noAssetLinkData.length > 0 ? 'links_mar' : ''" v-for="(item, index) in assetLinkData" :key="index">
      <div class="link">
        <div class="link_item">
          <span class="title">{{ item.name }}</span>
          <!-- 编辑 -->
          <i v-if="isShowBtn(item)" class="icon iconfont icon-wenbenshuru" @click="editRecordExt(item, index)"></i>
          <!-- 删除 -->
          <i v-if="isShowBtn(item)" class="icon iconfont icon-close1" @click="deleteRecordExt(item, index)"></i>
        </div>
        <!-- 关联列表 -->
        <div class="content">
          <el-button type="primary" @click="addLink(item)">添加</el-button>
          <el-tag v-for="(data, idx) in linkDataMap[item.code]" :key="idx" closable type="info" effect="plain" @close="handleClose(item, idx)">
            {{ data.name }}
          </el-tag>
        </div>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer dialog-footer_center">
        <el-button @click="dialogVisible=false">取 消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="saveRecordExtList">保存</el-button>
      </div>
    </template>
  </el-dialog>
  <!-- 扩展字段弹框 -->
  <!-- <ExtendFieldDia v-model:visible="tableExtVisible" v-model:exampleTableExtList="exampleTableExtList" :tableExtList="tableExtList"/> -->
  <!-- 关联弹框 -->
  <el-dialog :title="dialog.title" v-model="dialog.visible" :destroy-on-close="true" :close-on-click-modal="false" class="el-dialog_two" @close="closeLink">
    <template #header>
      <div class="my-header">
        <h4>{{ dialog.title }}</h4>
      </div>
    </template>
    <component :is="component" ref="linkRef"/>
    <template #footer>
      <div class="dialog-footer dialog-footer_center">
        <el-button @click="dialog.visible = false">取 消</el-button>
        <el-button type="primary" @click="confirmHandle">确定</el-button>
      </div>
    </template>
  </el-dialog>
  <!-- 添加实例级扩展字段弹框 -->
  <el-dialog :title="extendDialog.title" v-model="extendDialog.visible" :close-on-click-modal="false" draggable>
    <template #header v-if="dialog.ico">
      <div class="my-header">
        <i class="icon iconfont" :class="dialog.ico"></i>
        <h4>{{ dialog.title }}</h4>
      </div>
    </template>
    <s-form
      :list="tableExtFormList"
      v-model="tableExtForm"
      :formRef="formRef"
      label-width="100px"
      label-position="top"
      requireAsteriskPosition="right"
      class="addRecordForm"
    />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="addRecordExt">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'ExtendInfoDia'
}
</script>
<script setup lang="ts">
import { api } from '@/api/api';
import { PropType, computed, getCurrentInstance, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import useStore from '@/store';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Dialog, FormConfig, FormRef, TableExt } from '@/types';
import Device from '@/components/AssetLinkDialog/Device.vue';
import { isJsonString } from '@/utils';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  definition: {
    type: Object as PropType<api.AssetDefinition>,
    default: () => {}
  },
  visible: {
    type: Boolean,
    default: false
  },
  currExampleObject: {
    type: Object as PropType<any>,
    default: () => {}
  }
})
const emits = defineEmits(['update:visible'])

  onMounted(() => {
    definitionList();
  })

  // 关联的组件
  let currTableName = ref<string>('')
  let components = {
    'Device': Device
  }
  const component = computed(() => {
    return components[currTableName.value]
  })

  let dialogVisible = ref<boolean>(false);
  let saveLoading = ref<boolean>(false);
  const aceConfig = {
    lang: 'json', //解析json
    theme: 'chrome', //主题
    readOnly: false, //是否只读
    options: {
      enableBasicAutocompletion: true,
      enableSnippets: true,
      enableLiveAutocompletion: true,
      tabSize: 2,
      showPrintMargin: false,
      fontSize: 13
    }
  }
  watch(
    () => props.visible,
    async(newVal: boolean) => {
      dialogVisible.value = newVal;
      if(newVal) {
        await getTableExtList();
        await getEecordExtList();
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  function close() {
    emits('update:visible', false)
  }

  function jsonFormat(code: string, dataValue: string) {
    formData.value[code] = JSON.stringify(JSON.parse(dataValue), null, 2)
  }

  function isShowBtn(data: any) {
    return tableExtList.value.findIndex(tableExt => tableExt.code === data.code) === -1
  }


  let extendDialog = ref<Dialog>({
    title: '添加',
    visible: false,
    ico: 'icon-tianjia1',
    type: 'create'
  })
  let tableExtForm = ref<TableExt>({
    projectId: app.projectId,
    code: ''
  })
  // 编码和类型都不可以编辑
  const tableExtFormList = computed(() => {
    const addList = [{tag: 'el-input', prop: 'name', label: '字段名称'}]
    const codeList = [{tag: 'el-input', prop: 'code', label: '字段编码'}]
    const keyList = addList.concat(codeList)
    // const keyList = extendDialog.value.type === 'create' ? addList.concat(codeList) : addList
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
    let formList = extendDialog.value.type === 'create' ? list.concat(dataType) : list
    return isShowAssetSelect.value ? formList.concat(tableName) : formList
  })

  // 当数据类型改变时
  let isShowAssetSelect = ref<boolean>(false)
  function dataTypeChange(value: string) {
    isShowAssetSelect.value = value === 'String:AssetLink'
  }

  // 获取资源列表
  let treeData = ref<Array<api.AssetDefinition>>([]);
  async function definitionList() {
    const api = await proxy.$api();
    const res = await api.api.assetRest.definitionList.request({});
    if(res && res.success) {
      treeData.value = res.result;
    } else {
      ElMessage.error(res.message);
    }
  }

  // 实例级扩展字段添加时 -- 取消
  function cancel() {
    extendDialog.value.visible = false;
  }

  // 实例级扩展字段添加时 -- 确定
  let currIndex = ref<number>(0);
  let formRef = ref<FormRef>({});
  function addRecordExt() {
    formRef.value.validate?.((valid: boolean) => {
      if(valid) {
        const list = [...assetLinkData.value, ...noAssetLinkData.value].filter(item =>
          item.code === tableExtForm.value.code
        );
        if((extendDialog.value.type === 'create' && list.length > 0)) {
          ElMessage.warning('字段编码不可重复')
          return
        } else if(extendDialog.value.type === 'update' && list.length > 0){
          if(JSON.stringify(currTableExt.value) !== JSON.stringify(list[0])) {
            ElMessage.warning('字段编码不可重复')
            return
          }
        }
        // 添加扩展字段 | 编辑扩展字段
        const type = extendDialog.value.type === 'create' ? 'add' : 'update';
        // 更新assetLinkData、noAssetLinkData
        updateDataList({...tableExtForm.value}, type);
        cancel();
      }
    })
  }

  // 实例级扩展字段 -- 编辑
  let currTableExt = ref<any>({})
  function editRecordExt(data: any, index: number) {
    tableExtForm.value = currTableExt.value = {...data};
    currIndex.value = index;
    extendDialog.value = {
      title: '编辑',
      visible: true,
      ico: 'icon-wenbenshuru',
      type: 'update'
    }
  }

  /**
   * 删除实例扩展字段
   * 1、只有在id不为空时，才调接口
   * 2、没有id只是前端暂存数据的删除
   */
  function deleteRecordExt(data: any, index: number) {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        currIndex.value = index;
        if(data.recordId) {
          // 调接口
          const api = await proxy.$api();
          const res = await api.api.assetRest.deleteRecordExt.request({...data});
          if(res && res.success) {
            ElMessage.success(res.message)
            // 更新assetLinkData、noAssetLinkData
            updateDataList(data, 'delete');
          } else {
            ElMessage.error(res.message)
          }
        } else {
          // 前端删除更新数据
          updateDataList(data, 'delete');
        }
      })
      .catch(() => {})
  }


  /**
   * 更新扩展字段
   * @param data 当前扩展字段数据
   * @param type 'delete' | 'update'
   * @param index 索引
   */
  function updateDataList(data: any, type: string) {
    let dataList = data.dataType === 'String:AssetLink' ? assetLinkData.value : noAssetLinkData.value;
    switch(type) {
      case 'delete':
        dataList.splice(currIndex.value, 1);
        break;
      case 'update':
        dataList[currIndex.value] = tableExtForm.value;
        break;
      case 'add':
        dataList.push({...tableExtForm.value});
        if(data.dataType === 'String:AssetLink' && tableExtForm.value.code) formData.value[tableExtForm.value.code] = undefined;
        break;
    }
  }
  //接口是否返回数据
  let isAnyData=ref(true)
  // 根据code获取扩展信息
  let queryForm = {} as api.AdvEntity;
  let recordExtList = ref<any[]>([])
  async function getEecordExtList() {
    queryForm.code = props.definition.code;
    queryForm.id = props.currExampleObject.id;
    console.log(props.currExampleObject,'props.currExampleObject')
    const api = await proxy.$api();
    const res = await api.api.assetRest.recordExtList.request(queryForm);
    if(res && res.success) {
      tableExtList.value.forEach((item) => {
      const hasCode = res.result.some(itm => itm.code === item.code);
      recordExtList.value = hasCode ? [...res.result] : recordExtList.value;
      isAnyData.value = hasCode;
      })
      /**
       * 筛选出实例级扩展字段
       * （1）扩展信息有数据，扩展字段列表为扩展信息list，在扩展信息列表中根据系统级扩展字段过滤出实例级的
       * （2）扩展信息没有数据，扩展字段为系统扩展字段list，实例级扩展字段为空
       */
      assetLinkData.value = []
      noAssetLinkData.value = []
      if(isAnyData.value){
        recordExtList.value.forEach(item => {
        if(item.dataType === 'Json') {
          jsonFormat(item.code, item.dataValue);
        } else {
          formData.value[item.code] = item.dataType === 'Boolean'
            ? item.dataValue === "true" ? true : false
            : item.dataValue
        }
        if(item.dataType === 'String:AssetLink') {
          assetLinkData.value.push(item)
          if(item.id) getLinkedAssetList(item.id, item.code)
        } else {
          noAssetLinkData.value.push(item);
          if(item.code && !formData.value[item.code]) formData.value[item.code] = undefined
        }
      });
      }else{
        linkDataMap.value = {}
        tableExtList.value.forEach(item => {
        if(item.dataType === 'String:AssetLink') {
          assetLinkData.value.push(item)
        } else {
          noAssetLinkData.value.push(item);
          if(item.code && !formData.value[item.code]) formData.value[item.code] = undefined
        }
      });
      }
    }
  }


  // 根据code获取扩展字段
  const queryTableExtForm = {
    projectId: app.projectId,
    tableName: ''
  } as api.TableExt;
  let assetLinkData = ref<Array<TableExt>>([])
  let noAssetLinkData = ref<Array<TableExt>>([])
  let formData = ref<any>({});
  let tableExtList = ref<Array<TableExt>>([])
  let exampleTableExtList = ref<Array<TableExt>>([])
  // let formList = computed(() => {
  //   return noAssetLinkData.value.map((item) => {
  //     return {
  //       tag: 'el-input',
  //       prop: item.code,
  //       label: item.name,
  //       span: 11.5
  //     }
  //   })
  // })
  // 获取项目级扩展字段
  async function getTableExtList() {
    queryTableExtForm.tableName = props.definition.code;
    noAssetLinkData.value = [];
    assetLinkData.value = [];
    const api = await proxy.$api();
    const res = await api.api.assetRest.tableExtList.request(queryTableExtForm);
    if(res && res.success) {
      tableExtList.value = res.result;
    } else {
      ElMessage.error(res.message);
    }
  }

  // 保存实例扩展信息
  async function saveRecordExtList() {
    let isJson = true;
    const tableRecordExtList = [...assetLinkData.value, ...noAssetLinkData.value].map((item: TableExt) => {
      // const tableRecordExtList = recordExtList.value.map((item: TableExt) => {
      let tableRecordExt = {...item} as any
      if(item.code) {
        tableRecordExt.recordId = props.currExampleObject.id;
        tableRecordExt.projectId = app.projectId;
        if(item.dataType === 'String:AssetLink') {
          if(tableRecordExt.dataValue === undefined) tableRecordExt.dataValue = item.assetCode;
        } else {
          if(item.dataType === 'Json') {
            if(!isJsonString(formData.value[item.code])) {
              isJson = isJsonString(formData.value[item.code])
              ElMessage.error(item.name + '格式错误！！请输入JSON格式。')
              return
            } else {
              tableRecordExt.dataValue = (formData.value[item.code].replace(/\s+/g, ""));
            }
          } else {
            tableRecordExt.dataValue = item.dataType === 'Double' || item.dataType === 'Long'
              ? Number(formData.value[item.code])
              : formData.value[item.code]
          }
        }
      }
      delete tableRecordExt.assetCode
      return tableRecordExt
    })
    if(isJson) {
      const api = await proxy.$api();
      const res = await api.api.assetRest.saveRecordExtList.request(tableRecordExtList);
      if(res && res.success) {
        let promiseList = [] as Array<any>
        // 保存关联信息  id为当前扩展信息对应的id
        for(let assetLink in linkDataMap.value) {
          if(linkDataMap.value[assetLink] ) {
            promiseList.push(new Promise((resolve: any) => {
              resolve(saveLinkList(res.result.find(item => item.code === assetLink).id, linkDataMap.value[assetLink].map(item => item.id)))
            }))
          }
        }
        Promise.all(promiseList).then(() => {
          emits('update:visible', false)
        })
      } else {
        ElMessage.error(res.message);
      }
    }
  }

  // 资源实体关联查询
  async function getLinkedAssetList(id: number, code?: string) {
    const api = await proxy.$api();
    const res = await api.api.assetRest.linkedAssetList.request({id});
    if(res && res.success) {
      if(code) linkDataMap.value[code] = res.result;
    } else {
      ElMessage.error(res.message);
    }
  }

  /**
   * 资源实体批量关联
   * @param id 资源实体id
   * @param linkSlaveIds 关联的资源ID列表
   */
  async function saveLinkList(id: number, linkSlaveIds: Array<number>) {
    const api = await proxy.$api();
    const res = await api.api.assetRest.saveLinkList.request({id, linkSlaveIds});
    if(res && res.success) {
      console.log(res);
    } else {
      ElMessage.error(res.message);
    }
  }

  // 扩展字段
  // let tableExtVisible = ref<boolean>(false);
  function tableExtClick() {
    // tableExtVisible.value = true;
    tableExtForm.value = {
      projectId: app.projectId,
      code: ''
    }
    extendDialog.value = {
      title: '添加',
      visible: true,
      ico: 'icon-tianjia1',
      type: 'create'
    }
  }

  // 关联
  let dialog = ref<Record<string, any>>({
    visible: false,
    title: ''
  })
  let currLinkAsset = ref<any>()
  function addLink(val: any) {
    console.log(val,'对话框内容')
    currLinkAsset.value = val;
    currTableName.value = val.tableName || val.assetCode;
    dialog.value = {
      visible: true,
      title: val.name
    }
  }

  function closeLink() {
    dialog.value.visible = false;
  }

  // 确定 - 关联
  let linkDataMap = ref<Record<number, any[]>>({});
  function confirmHandle() {
    const list = (linkDataMap.value[currLinkAsset.value.code] || []).concat(proxy.$refs.linkRef.getLinkList());
    const map = new Map();
    const newArr = list.filter(v => !map.has(v.id) && map.set(v.id, v));
    linkDataMap.value[currLinkAsset.value.code] = newArr;
    closeLink();
  }

  // 删除关联元素
  function handleClose(val: any, index: number) {
    // 删除元素
    linkDataMap.value[val.code].splice(index, 1);
  }

  onBeforeUnmount(() => {
    linkDataMap.value = {}
  })
</script>
<style lang="scss" scoped>
//@use 'sass:map';
//@use '@/styles/elementVar.scss' as *;
.links {
  .link {
    &:hover {
      .link_item > i {
        display: inline-block;
      }
    }
    .link_item {
      .title {
        font-size: 14px;
        font-weight: 700;
        text-align: left;
        color: var(--el-text-color-secondary);
      }
    }

    .content {
      margin-top: 14.5px;
      margin-bottom: 30px;

      .el-button {
        margin-bottom: 14px;
        margin-right: 14px;
      }

      .el-tag {
        height: 32px;
        margin-right: 14px;
        margin-bottom: 14px;
      }
    }
  }
}

.links_mar {
  margin-top: 30px;
}

// .extendBtn {
//   width: 95px;
//   line-height: 24px;
//   height: 24px;
//   background: var(--el-color-primary);
//   text-align: center;
//   color: var(--el-text-color-base);
//   cursor: pointer;
//   font-size: 14px;
//   font-family: Source Han Sans CN-Regular;
//   font-weight: 400;
//   margin-left: 14px;

//   .el-icon {
//     color: var(--el-text-color-base) !important;
//     font-size: 14px !important;
//     margin: 0 !important;
//   }
// }

.extendAdd {
  margin-left: 11px;
  cursor: pointer;
}

:deep(.el-form-item) {
  &:hover {
    .el-form-item__label > i {
      display: inline-block;
    }
  }
}

:deep(.el-form-item__label), .links .link .link_item {
  position: relative;
  i {
    font-size: 14px !important;
    color: var(--el-icon-color) !important;
    margin-left: 11px !important;
    display: none;
    cursor: pointer;

    &:last-child {
      position: absolute;
      right: 0;
      font-size: 12px !important;
    }
  }
}

:deep(.el-dialog) {
  :deep(.addRecordForm) {
    .el-form-item:nth-child(2) {
      margin-bottom: 30px !important;
    }
  }
}

.no-assetlink-form {
  .el-form-item {
    margin-right: 0 !important;


  }
  .el-form-item__label > span{
    font-weight: 700;
  }
}

</style>
<style lang="scss">
.addRecordForm {
  .el-row {
    .el-col:nth-child(2) {
      .el-form-item {
        margin-top: 30px !important;
      }
    }
  }
}
</style>
