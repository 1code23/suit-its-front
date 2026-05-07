<template>
<!--  <div class="app-container">-->
<!--    <HeaderCard title="机电测控屏配置" />-->
<!--    <div class="tabBtn">-->
<!--     <div class="button-group">-->
<!--        <button -->
<!--          v-for="option in options" -->
<!--          :key="option.value" -->
<!--          :class="{ active: selected === option.value }" -->
<!--          @click="selectOption(option.value)"-->
<!--        >-->
<!--          {{ option.label }}-->
<!--        </button>-->
<!--      </div>-->
<!--    </div>-->
<!--    <div v-if="selected == '4'">-->
<!--    <Explain v-model:modelVisible="visible" desc="这是机电测控屏配置页面" style="margin-top: 20px;" />-->
<!--    <CardContent :style="{height: `calc(100% - ${visible ? '243' : '103'}px)`}" style="margin: 0px 0 29px;">-->
<!--      <template #left>-->
<!--        <LeftSearchList-->
<!--          ref="leftSearchListRef"-->
<!--          @search="queryTreeByName"-->
<!--          @clickBtn="addDic"-->
<!--          @clickDataItem="getChildCategoryData"-->
<!--          @clickMenu="getMenuList"-->
<!--          v-model="searchValue"-->
<!--          :data-list="categoryData"-->
<!--          :menu-list="menuList"-->
<!--          placeholder="栏目分类"-->
<!--          btn-text="新增分类"-->
<!--          title="栏目分类"-->
<!--        />-->
<!--      </template>-->
<!--      <template #right>-->
<!--        <DescContent title="栏目分类信息" :name="currentCategory.name" :desc="currentCategory?.entity?.description" />-->

<!--        <div class="search-content">-->
<!--          <div class="search-input">-->
<!--            <input v-model="params.searchKey" type="text" placeholder="栏目名称/专题名称/编码" />-->
<!--            <svg @click="searchTable" t="1732514094631" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4257" width="14" height="14"><path d="M757.372928 734.871552l260.227072 218.35776a0.512 0.512 0 0 1 0.063488 0.720896l-38.887424 46.343168a0.512 0.512 0 0 1-0.720896 0.063488L713.900032 778.704896c-75.71456 66.17088-174.798848 106.26048-283.246592 106.26048C192.809984 884.9664 0 692.13184 0 454.259712 0 216.38656 192.809984 23.552 430.65344 23.552s430.65344 192.83456 430.65344 430.706688c0 107.191296-39.15264 205.236224-103.933952 280.612864z m-326.719488 88.56576c203.866112 0 369.13152-165.286912 369.13152-369.178624 0-203.890688-165.265408-369.1776-369.13152-369.1776-203.866112 0-369.13152 165.286912-369.13152 369.1776 0 203.891712 165.265408 369.1776 369.13152 369.1776z" fill="#D9D9D9" p-id="4258"></path></svg>-->
<!--          </div>-->

<!--          <div class="btn-group">-->
<!--            <div @click="addChild" class="btn">新增栏目</div>-->
<!--          </div>-->
<!--        </div>-->

<!--        <el-table-->
<!--          :data="elTableData"-->
<!--          row-key="id"-->
<!--          border-->
<!--          stripe-->
<!--          size="mini"-->
<!--          :tree-props="{ children:'child' }"-->
<!--        >-->
<!--          <el-table-column prop="name" label="名称" min-width="100px">-->
<!--            <template #default="scope">-->
<!--              <div :class="[scope.row.treeLevel > 1 ? 'is-parent-line' : '']"></div>-->
<!--              <div :class="[!scope.row.leaf ? 'is-child-line' : '']"></div>-->
<!--              <div v-for="(item, index) in scope.row.peerClass || []" :key="index" :class="[item]"></div>-->
<!--              <span>{{ scope.row.name }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->
<!--          <el-table-column prop="code" label="编码"/>-->
<!--          <el-table-column prop="belongStandard" label="专题描述"/>-->
<!--          &lt;!&ndash; <el-table-column prop="source" label="来源"/>-->
<!--          <el-table-column prop="description" label="描述"/> &ndash;&gt;-->
<!--          <el-table-column label="操作" width="206px">-->
<!--            <template #default="scope">-->
<!--              <div class="btn-content" style="width: 206px;">-->
<!--                <div @click="updateDict(scope, true)" class="btn primary">编辑</div>-->
<!--                <div @click="addChild(scope)" v-if="scope.row.treeLevel === 1" class="btn primary">添加</div>-->
<!--                <div @click="addChild(scope)" v-if="scope.row.treeLevel != 1" class="btn success">设计</div>-->
<!--                &lt;!&ndash; <div @click="updateToUp(scope)" v-if="scope.row.numberChildren !== 1" class="btn primary">上移</div>-->
<!--                <div @click="updateToDown(scope)" v-if="scope.row.numberChildren !== scope.row.totalChildren" class="btn primary">下移</div> &ndash;&gt;-->
<!--                <div @click="delDict(scope, true)" v-if="scope.row.leaf" class="btn danger">删除</div>-->
<!--              </div>-->
<!--            </template>-->
<!--          </el-table-column>-->
<!--        </el-table>-->
<!--      </template>-->
<!--    </CardContent>-->

<!--    <MyContextMenu ref="myContextMenu" v-model:show="showRightMenu" :menuList="menuList"></MyContextMenu>-->

<!--    &lt;!&ndash; 表单弹窗 &ndash;&gt;-->
<!--    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>-->
<!--      <template #header v-if="dialog.ico">-->
<!--        <div class="my-header">-->
<!--          <i class="icon iconfont" :class="dialog.ico"></i>-->
<!--          <h4>{{ dialog.title }}</h4>-->
<!--        </div>-->
<!--      </template>-->
<!--      <s-form-->
<!--        v-if="!isSubcategory"-->
<!--        :list="isChildEdit ? form.list1 : form.list"-->
<!--        v-model="form.data"-->
<!--        :isEdit="form.isEdit"-->
<!--        :formRef="formRef"-->
<!--        key="formRef"-->
<!--        label-width="100px"-->
<!--        label-position="top"-->
<!--        requireAsteriskPosition="right"-->
<!--      />-->
<!--      &lt;!&ndash; 添加栏目弹窗 &ndash;&gt;-->
<!--      <el-form-->
<!--        v-else-->
<!--        key="formRef1"-->
<!--        label-position="top"-->
<!--        label-width="100px"-->
<!--        class="form-container"-->
<!--        ref="formRef1"-->
<!--        :rules="rules"-->
<!--        :model="form.data"-->
<!--      >-->
<!--        <el-form-item label="栏目名称" prop="name">-->
<!--          <el-input v-model="form.data.name" placeholder="请输入栏目名称" />-->
<!--        </el-form-item>-->
<!--        <el-form-item label="栏目编码" prop="code">-->
<!--          <el-input v-model="form.data.code" placeholder="请输入栏目编码" />-->
<!--        </el-form-item>-->
<!--         &lt;!&ndash; <el-form-item v-if="isSubcategory" label="所属分类" prop="sysCategoryId">-->
<!--          <el-select v-model="form.data.sysCategoryId" clearable placeholder="请选择优先级">-->
<!--            <el-option v-for="item in categoryData" :key="item.id" :label="item.name" :value="item.id"/>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
<!--        <el-form-item label="所属标准" prop="belongStandard">-->
<!--          <el-select v-model="form.data.belongStandard" clearable placeholder="请选择所属标准">-->
<!--            <el-option v-for="item in ['国家标准', '地方标准', '行业标准', '企业标准', '无']" :key="item" :label="item" :value="item"/>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
<!--        <el-form-item label="来源" prop="source">-->
<!--          <el-input v-model="form.data.source" placeholder="请输入来源" />-->
<!--        </el-form-item>-->
<!--        <el-form-item label="字典描述" prop="description">-->
<!--          <el-input v-model="form.data.description" placeholder="请输入字典描述" />-->
<!--        </el-form-item> &ndash;&gt;-->
<!--      </el-form>-->
<!--      <template #footer>-->
<!--        <div class="dialog-footer">-->
<!--          <el-button @click="dialog.visible=false">取 消</el-button>-->
<!--          <el-button type="primary" @click="save">保存</el-button>-->
<!--        </div>-->
<!--      </template>-->
<!--    </el-dialog>-->
<!--    </div>-->
<!--   <div v-if="selected == '1'"><Presets></Presets></div>-->
<!--   <div v-if="selected == '2'"><ControlPageVue></ControlPageVue></div>-->
<!--    <div v-if="selected == '3'"><SpacePageVue></SpacePageVue></div>-->
<!--  </div>-->
</template>
<script lang="ts">
// export default {
//   name: 'dictionary'
// };
</script>
<script setup lang="ts">
// // 组件依赖
// import {getCurrentInstance, onMounted, reactive, toRefs, ref, h, computed} from "vue";
// import {TableColumnsCtx} from "@suit/components-front/packages/Table/src/types";
// import MyContextMenu from "@/views/project/bim/model/components/myContextMenu.vue";
// // import ControlPageVue from "./controlPage.vue";
// import Presets from "./otherPage/Presets.vue";
// import ControlPageVue from "./otherPage/index.vue";
//
// import SpacePageVue from "./spacePage.vue";
// import { DictPageResult} from "@/types";
// import {ElMessage, ElMessageBox} from "element-plus/es";
// import {FormRules} from "element-plus";
// import {FormConfig, FormRef} from "@/types";
// import {api} from "@/api/api";
// import { deepCloneArray, setArrangeOrder, transformTozTreeFormat, expandChange, tableRowClass } from '@/utils';
// import TreeTableSearch from '@/utils/treeTableSearch';
// import rootNode from '@/assets/img/rootnode.png'
// import useStore from "@/store";
// const { app } = useStore();
// const { proxy }: any = getCurrentInstance();
// import HeaderCard from '@/views/system/components/HeaderCard.vue';
// import CardContent from '@/views/system/components/CardContent.vue';
// import LeftSearchList from './components/LeftSearchList.vue';
// import DescContent from './components/DescContent.vue';
// import Explain from './components/Explain.vue'
// import { async } from 'fast-glob';
//
// const selected = ref('1');  // 默认选中第一个按钮
// const options = [
//   { label: '预设结构图', value: '1' },
//   { label: '实时管控页面配置', value: '2' },
//   { label: '空间监测配置', value: '3' },
// ];
// const selectOption = (value: string) => {
//   selected.value = value;  // 更新选中的选项
// };
//
// // 弹框类型 - 1: 新增  2: 空编辑  3: 删除
// let operationType = 1
// let isVisible = ref<boolean>(true)
// let leftSearchListRef = ref<any>(null)
// let recordCategoryData = [] as Array<any>
// let recordTableData = [] as Array<any>
// let categoryData = ref<any[]>([]);
// let isChildEdit = ref<boolean>(false);
// let isSubcategory = ref<boolean>(false);
// let formData = ref<api.SysCategoryExt>({})
// let currentCategory = ref<any>({});
// let showRightMenu = ref<boolean>(false)
// let saveLoading = ref<boolean>(false);
// let visible = ref<boolean>(false);
// let searchValue = ref<string>('');
// let elTableData = ref<DictPageResult>([]);
// const rootCategoryId = app.rootSysCategoryMap.get('dic_category')?.id
// let currNode = null as any
// let menuList = ref<any[]>([])
// let menuData = null as any
//
// let currentRow = ref<any>(null)
// const rules = ref<FormRules>({
//   sysCategoryId: [{ required: true, trigger: 'blur', message: '请选择所属分类' }],
//   belongStandard: [{ required: true, trigger: 'blur', message: '请选择所属标准' }],
//   name: [{ required: true, trigger: 'blur', message: '请输入字典名称' }],
//   code: [{ required: true, trigger: 'blur', message: '请输入字典编码' }],
// })
// let operateList = ref<any[]>([
//   {
//     class: 'icon-xinzeng-tianjia',
//     label: '新增',
//     filter(scope:any) {
//       return true;
//     },
//     click(scope:any) {
//       addChild(scope)
//     },
//   },
//   {
//     class: 'icon-wenbenshuru',
//     label: '编辑',
//     filter(scope:any) {
//       return true;
//     },
//     click(scope:any) {
//       updateDict(scope, true)
//     },
//   },
//   {
//     class: 'icon-shanchu1',
//     label: '删除',
//     filter(scope:any) {
//       return scope.row.leaf;
//     },
//     click(scope:any) {
//       delDict(scope, true)
//     },
//   },
//   {
//     class: 'icon-shangyi',
//     label: '上移',
//     filter(scope: any) {
//       return scope.row.numberChildren !== 1
//     },
//     click(scope: any) {
//       updateToUp(scope)
//     }
//   },
//   {
//     class: 'icon-xiayi',
//     label: '下移',
//     filter(scope: any) {
//       return scope.row.numberChildren !== scope.row.totalChildren
//     },
//     click(scope: any) {
//       updateToDown(scope)
//     }
//   }
// ]);
// const state = reactive({
//   // 遮罩层
//   loading: false,
//   columns: [
//     {
//       prop: 'name',
//       label: '名称',
//       render(scope: any) {
//         if(scope.row.treeLevel === 1) {
//           return h('div', {}, [
//           h('img', {
//             style:'margin-right: 10px; object-fit: cover; height: 16px;',
//             src: rootNode } ),
//           h('span', {}, scope.row.name)
//         ])
//         } else {
//           return h('div', {}, [
//           h('span', {}, scope.row.name)
//           ])
//         }
//       }
//       // isTree: true,
//     },
//     {
//       prop: 'code',
//       label: '编码',
//     },
//     {
//       prop: 'description',
//       label: '描述',
//     },
//     {
//       isOperate: true,
//       label: '操作',
//       fixed: 'right',
//       width: 245,
//       list: [
//         {
//           class: 'icon-xinzeng-tianjia',
//           // filter(scope:any) {
//           //   return !scope.row.parentId;
//           // },
//           label: '新增',
//           click(scope:any) {
//             addChild(scope)
//           },
//         },
//         {
//           class: 'icon-wenbenshuru',
//           label: '编辑',
//           click(scope:any) {
//             updateDict(scope, true)
//           },
//         },
//         {
//           class: 'icon-shanchu1',
//           label: '删除',
//           filter(scope:any) {
//             return scope.row.leaf;
//           },
//           click(scope:any) {
//             isChildEdit.value = true
//             delDict(scope, true)
//           },
//         },
//         {
//           class: 'icon-shangyi',
//           label: '上移',
//           filter(scope: any) {
//             return scope.row.numberChildren !== 1
//           },
//           click(scope: any) {
//             updateToUp(scope)
//           }
//         },
//         {
//           class: 'icon-xiayi',
//           label: '下移',
//           filter(scope: any) {
//             return scope.row.numberChildren !== scope.row.totalChildren
//           },
//           click(scope: any) {
//             updateToDown(scope)
//           }
//         }
//       ]
//     }
//   ] as TableColumnsCtx,
//   data: [] as DictPageResult,
//   orginalData: [] as DictPageResult,
//   // 弹窗
//   dialog: {
//     title: '',
//     visible: false,
//     type: 'create',
//     ico: ''
//   },
//   // 表单
//   form: {
//     list: [
//       {
//         tag: 'el-input',
//         prop: 'name',
//         label: '分类名称',
//         span: 24,
//         placeholder: '请输入分类名称',
//         maxlength: "30",
//         rules: [{ required: true, message: '分类名称不能为空', trigger: 'blur' }],
//       },
//       {
//         tag: 'el-input',
//         prop: 'code',
//         label: '分类编码',
//         span: 24,
//         placeholder: '请输入分类编码',
//         maxlength: "255",
//         rules: [{ required: true, message: '分类编码不能为空', trigger: 'blur' }],
//       },
//       // {
//       //   tag: 'el-input',
//       //   prop: 'description',
//       //   label: '分类描述',
//       //   span: 24,
//       //   placeholder: '请输入分类描述',
//       //   maxlength: "255",
//       //   rules: [{ required: true, message: '分类描述不能为空', trigger: 'blur' }],
//       // }
//     ] as FormConfig,
//     list1: [
//       {
//         tag: 'el-input',
//         prop: 'name',
//         label: '栏目名称',
//         span: 24,
//         placeholder: '请输入栏目名称',
//         maxlength: "30",
//         rules: [{ required: true, message: '栏目名称不能为空', trigger: 'blur' }],
//       },
//       {
//         tag: 'el-input',
//         prop: 'code',
//         label: '栏目编码',
//         span: 24,
//         placeholder: '请输入栏目编码',
//         maxlength: "255",
//         rules: [{ required: true, message: '栏目编码不能为空', trigger: 'blur' }],
//       }
//     ] as FormConfig,
//     // data: {} as api.SysDic,
//     data: {} as any,
//     isEdit: true
//   },
//   formRef: {
//   } as FormRef,
//   formRef1: {
//   } as FormRef,
//   params: {
//     searchKey: ''
//   },
//   searchConfig: [
//     {
//       tag: 'el-input',
//       prop: 'searchKey',
//       placeholder: '请输入关键字',
//       maxlength: "30",
//       clearable: true
//     }
//   ] as FormConfig,
//   treeTableSearch: new TreeTableSearch({
//     color: 'red',
//     filterAttrs: ['name', 'code']
//   })
// });
// let treeParams = ref<api.TreeCondition>({
//   id: 312,
//   type: 'dic_category'
// });
// const rootCategoryCode = 'dic_category'
// const {
//   loading,
//   columns,
//   data,
//   orginalData,
//   form,
//   dialog,
//   formRef,
//   formRef1,
//   params,
//   searchConfig,
// } = toRefs(state);
//
//   // 初始化
//   onMounted(() => {
//     init()
//   });
//   function init() {
//     getCategoryData()
//   }
// async function getCategoryData() {
//   recordCategoryData = await getRootTreeData(rootCategoryCode, rootCategoryId)
//   queryTreeByName('')
// }
// async function getRootTreeData(type: string, id: number) {
//   treeParams.value = {type, id}
//   const api = await proxy.$api();
//   const res = await api.api.sysCategoryRest.treeData.request(treeParams.value);
//   if (res && res.success) {
//     return res.result
//   } else {
//     ElMessage.error(res.message);
//     return []
//   }
// }
//   const searchTable = () => {
//     const { searchKey } = state.params
//     const tempArray = [] as Array<any>
//     for (const item of recordTableData) {
//       if (item.name.indexOf(searchKey) !== -1 || item.code.indexOf(searchKey) !== -1) {
//         tempArray.push(item)
//       } else if (Array.isArray(item.child)) {
//         const temps = [] as Array<any>
//         for (const item1 of item.child) {
//           if (item1.name.indexOf(searchKey) !== -1 || item1.code.indexOf(searchKey) !== -1) {
//             temps.push(item1)
//           }
//         }
//         if (temps.length) {
//           tempArray.push({ ...item, child: temps })
//         }
//       }
//     }
//     elTableData.value = tempArray
//   }
//
//   async function getDictList() {
//     state.data = [];
//     elTableData.value = [];
//     state.orginalData = [];
//     const api = await proxy.$api();
//     const res = await api.api.dicRest.list.request({})
//     if(res && res.success) {
//       getLineClass(res.result)
//       resetExpendStatus(setArrangeOrder(res.result));
//       recordTableData = transformTozTreeFormat(elTableData.value).map(item => ({ ...item, children: undefined, child: item.children || [] })).filter(item => currentCategory.value.id === item.sysCategoryId)
//       elTableData.value = JSON.parse(JSON.stringify(recordTableData))
//       console.log(setArrangeOrder(res.result),8787);
//       if (!elTableData.value.length && !menuList.value.find(item => item.name === '删除')) {
//         menuList.value.push({ name: '删除', color: '#ff0000', click: row => delDict(row, false), code: 'dbs_category_delete', param: data })
//         if (leftSearchListRef.value && menuData) {
//           leftSearchListRef.value.changeMenuState(menuData.event, menuData.data, menuData.isShow, menuList.value)
//         }
//       }
//       state.loading = false;
//     } else {
//       state.loading = false;
//       if(res) ElMessage.error(res.message);
//     }
//   }
//
//   const getParent = (data: any, array: Array<any>): Array<any> => {
//     let tempArray = [] as Array<any>
//     if (data.parentId) {
//       const temp = array.find(item => item.id === data.parentId)
//       if (temp) {
//         tempArray.push(temp, getParent(temp, array))
//       }
//     }
//     return tempArray
//   }
//
//   const getLineClass = (array: Array<any>) => {
//     array.forEach(item => {
//       const temps = getParent(item, array)
//       const peerClass = [] as Array<any>
//       for (const item1 of temps) {
//         peerClass.push(`is-peer-line-${item1.treeLevel}`)
//       }
//       item.peerClass = peerClass
//     })
//   }
//
//   function resetExpendStatus(result: DictPageResult) {
//     const oldData = state.data.slice()
//     if (oldData.length === 0) {
//       // state.data = result
//       elTableData.value = result
//       state.orginalData = deepCloneArray(state.data)
//       return
//     }
//     // state.data = result.map((item: any, index) => {
//     elTableData.value = result.map((item: any, index) => {
//       const find = oldData.find((innerItem: any) => innerItem.id === item.id)
//       if (find) {
//         return { ...find, ...item }
//       } else {
//         return item
//       }
//     })
//     state.orginalData = state.data.slice(0)
//   }
//
//   // 保存
//   function save(){
//     state.form.data.name = state.form.data.name?.replace(/\s+/g, '') // 去掉名称中的空格
//     state.form.data.code = state.form.data.code?.replace(/\s+/g, '') // 去掉编码中的空格
//     const formRefData = isSubcategory.value ? formRef1.value : formRef.value
//     // formRefData.validate!(async (valid:any) => {
//     //   if (valid) {
//     //     const api = await proxy.$api();
//     //     const params = { ...state.form.data } as any
//     //     if (!isChildEdit.value) {
//     //       params.sysCategoryId = rootCategoryId
//     //     } else if (!isSubcategory.value) {
//     //       params.sysCategoryId = operationType === 1 ? currentRow.value.id : currentRow.value.parentId
//     //       params.parentId = operationType === 1 ? currentRow.value.id : currentRow.value.parentId
//     //     }
//     //     let res = null as any
//     //     if (isChildEdit.value) {
//     //       res = await api.api.dicRest.save.request(params)
//     //     } else {
//     //       params.parentId = params.sysCategoryId
//     //       params.sysCategoryId = undefined
//     //       res = await api.api.sysCategoryRest.save.request(params)
//     //     }
//     //     // const res = await api.api.dicRest.save.request(state.form.data)
//     //     if (res && res.success) {
//     //       ElMessage.success(res.message);
//     //       state.dialog.visible = false;
//     //       if (isChildEdit.value) {
//     //         getDictList()
//     //       } else {
//     //         getCategoryData()
//     //       }
//     //     }
//     //   }
//     // })
//   }
//   // 添加子集
//   function addChild(val:any) {
//     if (!currentCategory.value.name) {
//       return
//     }
//     operationType = 1
//     isChildEdit.value = true;
//     if (val.row) {
//       currentRow.value = val.row;
//       isSubcategory.value = false
//       state.form.data = {}
//     } else {
//       currentRow.value = null
//       isSubcategory.value = true
//       state.form.data = {
//         sysCategoryId: currentCategory.value.id
//       } as any
//     }
//     state.dialog = {
//       title: '添加栏目',
//       visible: true,
//       type: 'create',
//       ico: 'icon-xinzeng-tianjia'
//     }
//   }
//   // 编辑栏目
//   function updateDict(val: any, isChild = false){
//     const newVal = val.row ? val.row : { ...val, ...val.entity, row: val.entity, entity: undefined }
//
//     operationType = 2
//     isChildEdit.value = isChild;
//     currentRow.value = newVal;
//     state.dialog = {
//       title: '修改栏目',
//       visible: true,
//       type: 'edit',
//       ico: 'icon-wenbenshuru'
//     };
//     if (newVal) {
//       isSubcategory.value = newVal.treeLevel === 1
//       state.form.data = {...newVal}
//     } else {
//       isSubcategory.value = false
//       // state.form.data = {...currNode}
//       state.form.data = {...currentRow.value}
//     }
//
//   }
//   // 删除字典
//   function delDict(val:any, isEdit: any){
//     isChildEdit.value = isEdit
//     // operationType = 3
//     // currentRow.value = val?.row || val?.entity || null;
//     // ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
//     //   confirmButtonText: '确定',
//     //   cancelButtonText: '取消',
//     //   type: 'warning',
//     //   customClass: 'warning',
//     // })
//     //   .then(async () => {
//     //     const api = await proxy.$api();
//     //     let res = null as any
//     //     if (isChildEdit.value) {
//     //       res = await api.api.dicRest.remove.request({id: val.row.id});
//     //     } else {
//     //       res = await api.api.sysCategoryRest.remove.request({id: val.entity.id});
//     //     }
//     //     if(res && res.success) {
//     //       ElMessage.success(res.message);
//     //       if (isChildEdit.value) {
//     //         getDictList();
//     //       } else {
//     //         getCategoryData();
//     //       }
//     //     } else {
//     //       ElMessage.error(res.message);
//     //     }
//     //   })
//     //   .catch(() => ElMessage.info('已取消删除'));
//   }
//   // 添加分类
//   function addDic() {
//     operationType = 1
//     isChildEdit.value = false;
//     isSubcategory.value = false
//     state.form.data = {}
//     state.dialog = {
//       title: '添加分类',
//       visible: true,
//       type: 'create',
//       ico: 'icon-tianjia1'
//     }
//   }
//
//   // 重置
//   function resetSearch() {
//     state.params.searchKey = '';
//     searchFun();
//   }
//
//   /** 列表关键字搜索
//    * @function searchFun
//    */
//   // const treeTableRef = ref<TreeTableRef>({
//   //   search: () => {},
//   // });
//   function searchFun() {
//     if (!currNode) {
//       return
//     }
//     state.data = currNode.child.filter(item => item.name.indexOf(state.params.searchKey || '') !== -1 || item.code.indexOf(state.params.searchKey || '') !== -1) || []
//     console.log(currNode, 'sss')
//     console.log(state.data, 'state.data')
//     // (treeTableRef.value as TreeTableRef).search(state.params.searchKey);
//     // const treeTableSearchObj = state.treeTableSearch.search(
//     //   state.orginalData,
//     //   state.params.searchKey
//     // )
//     // state.data = treeTableSearchObj.searchData
//     // state.data = transformTozTreeFormat(state.data)
//   }
//
//   // 上移
//   async function updateToUp(val: any) {
//     // const api = await proxy.$api();
//     // const res = await api.api.dicRest.updateToUp.request({id: val.row.id});
//     // if(res.success) {
//     //   ElMessage.success(res.message);
//     //   getDictList();
//     // } else {
//     //   ElMessage.error(res.message);
//     // }
//   }
//
//   // 下移
//   async function updateToDown(val: any) {
//     // const api = await proxy.$api();
//     // const res = await api.api.dicRest.updateToDown.request({id: val.row.id});
//     // if(res.success) {
//     //   ElMessage.success(res.message);
//     //   getDictList();
//     // } else {
//     //   ElMessage.error(res.message);
//     // }
//   }
// const layoutStyle = computed(() => {
//   return {
//     height: isVisible.value ? 'calc(100vh - 270px)' : 'calc(100vh - 185px)',
//     marginTop: isVisible.value ? 0 : '15px'
//   }
// })
// // 查
// function queryTreeByName(val: string) {
//   categoryData.value = recordCategoryData.filter(item => item?.name?.indexOf(val || '') !== -1) || []
// }
// async function getChildCategoryData(data: any) {
//   currentCategory.value = data
//   getDictList()
//   // const {type, id, entity} = data
//   // const code  = entity.code
//   // await getTreeData(type, id, code, entity)
//   // state.data = node.child || []
//   // currNode = data
// }
// function foldMenu(event: any, data: any){
//   currNode = data
//   showRightMenu.value = !showRightMenu.value;
//   const clientHeight = document.body.clientHeight || 0
//   let { clientX, clientY } = event
//   if (clientY + 96 >= clientHeight) {
//     clientY = clientY - 96
//   }
//   const dom = document.getElementsByClassName('myContextMenu')[0] as any
//   dom.style.top = clientY + 'px';
//   dom.style.left = clientX + 'px';
// }
// // 查询所有系统分类类型
// async function getTreeData(type: string, id?: number, partialParentCode?: string, parentData?: any) {
//   // let queryForm = {type} as api.TreeCondition;
//   // id ? queryForm.id = id : 0
//   // const api = await proxy.$api();
//   // const res = await api.api.sysCategoryRest.treeData.request(queryForm);
//   // saveLoading.value = false;
//   // if(res && res.success) {
//   //   let list = [] as any[];
//   //   let data = [...elTableData.value]
//   //   res.result.forEach((item: any) => {
//   //     const {parent, type} = item;
//   //     const obj = {...item.entity, parent, type, parentCode:partialParentCode, parentData}
//   //     list.push(obj)
//   //     const index = data.findIndex((row: any) => row.id === obj.id);
//   //     index !== -1 ? data[index] = item : data.push(obj)
//   //   })
//   //   if(parentData.parentId === rootCategoryId) elTableData.value = list
//   //   orginalData.value = [...data]
//   //   return list
//   // } else {
//   //   return []
//   // }
// }
// // 查询分类子树
// async function treeData(row: any, treeNode: any, resolve: any) {
//   const parentCode = row.treeLevel >= 2 ? row.code : '';
//   let list = [] as any[];
//   list = await getTreeData("sys_category", row.id, parentCode, row);
//   resolve(list)
// }
//
// const getMenuList = (event: any, data: any, isShow: boolean) => {
//   if (!isShow) {
//     return
//   }
//   menuList.value = [
//     { name: '修改', click: updateDict, code: 'dbs_category_update', param: data },
//     { name: '删除', click: deleteDict, code: 'dbs_category_leftdelete', param: data,color: '#FF4D4F' }
//   ]
//   menuData = { event, data, isShow }
// }
// // 左侧删除分类
// async function deleteDict(row: any) {
//   console.log(row, 'row数据');
// }
</script>

<style scoped rel="stylesheet/scss" lang="scss">
//.app-container{
//  .category-info{
//    font-size: 14px;
//    background-color: var(--el-bg-color-list);
//    margin-top: 10px;
//    padding:15px 20px 20px 15px;
//    border-radius: 4px;
//    .property-info{
//      height: 35px;
//      display: flex;
//      justify-content: start;
//    }
//  }
//  :deep(.searchBarWrapper) {
//    margin-top: 20px;
//    >div:last-child button{
//      margin: 0;
//    }
//  }
//  .title-container {
//    height: 50px;
//    :deep(.el-card) {
//      height: inherit;
//    }
//    :deep(.el-card__body) {
//      display: flex;
//      justify-content: space-between;
//      // align-items: center;
//      padding: 8px 30px 0 30px !important;
//      height: 100%;
//    }
//    :deep(.table) {
//      margin-top: 8px;
//    }
//  }
//  .add {
//    width: 99%;
//    height: 32px;
//    background: var(--el-color-primary);
//    margin: 0 0 20px 0;
//    color: var(--el-text-color-base);
//  }
//  .nodeMenu{
//    display: none;
//    position: absolute;
//    right: 14px;
//    transform : rotate(0.25turn);
//    opacity: 0.5;
//  }
//  .tree {
//    :deep(.el-tree-node__content) {
//      &:hover {
//        .nodeMenu {
//          display: inline-block;
//        }
//      }
//    }
//  }
//  :deep(.el-tree) {
//    position: relative;
//    height: calc(100% - 84px);
//    overflow-y: auto;
//    &::-webkit-scrollbar {
//      display: none;
//    }
//  }
//  :deep(.el-aside) {
//    overflow: initial !important;
//  }
//  :deep(.close.expand) {
//
//  }
//  .content-container {
//    :deep(.input) {
//      margin-bottom: 12px;
//    }
//
//    // 添加
//    .add {
//      width: 99%;
//      height: 32px;
//      background: var(--el-color-primary);
//      margin: 0 0 20px 0;
//      color: var(--el-text-color-base);
//    }
//  }
//}
//
//.title-container {
//  height: 50px;
//  :deep(.el-card) {
//    height: inherit;
//  }
//  :deep(.el-card__body) {
//    display: flex;
//    justify-content: space-between;
//    // align-items: center;
//    padding: 8px 30px 0 30px !important;
//    height: 100%;
//  }
//  :deep(.table) {
//    margin-top: 8px;
//  }
//}
//.add {
//  width: 99%;
//  height: 32px;
//  background: var(--el-color-primary);
//  margin: 0 0 20px 0;
//  color: var(--el-text-color-base);
//}
//.nodeMenu{
//  display: none;
//  position: absolute;
//  right: 14px;
//  transform : rotate(0.25turn);
//  opacity: 0.5;
//}
//.tree {
//  :deep(.el-tree-node__content) {
//    &:hover {
//      .nodeMenu {
//        display: inline-block;
//      }
//    }
//  }
//}
//:deep(.el-tree) {
//  position: relative;
//  height: calc(100% - 84px);
//  overflow-y: auto;
//  &::-webkit-scrollbar {
//    display: none;
//  }
//}
//:deep(.el-aside) {
//  overflow: initial !important;
//}
//:deep(.close.expand) {
//
//}
//.search-content {
//  margin: 18px 24px;
//  height: 30px;
//  display: flex;
//  align-items: center;
//  justify-content: space-between;
//  .search-input {
//    padding: 0 12px 0 16px;
//    border: 1px solid #D9D9D9;
//    border-radius: 2px;
//    width: 200px;
//    box-sizing: border-box;
//    display: flex;
//    align-items: center;
//    height: 100%;
//    input {
//      background: none;
//      outline: none;
//      border: none;
//      width: calc(100% - 14px);
//      &::placeholder {
//        font-size: 12px;
//      }
//    }
//    svg {
//      flex-shrink: 0;
//      cursor: pointer;
//    }
//  }
//  .btn-group {
//    display: flex;
//    align-items: center;
//    height: 100%;
//    line-height: 30px;
//    .btn {
//      background: #4f7aff;
//      padding: 0 13px;
//      border-radius: 2px;
//      font-size: 12px;
//      font-weight: 350;
//      color: #FFFFFF;
//      margin-left: 20px;
//      cursor: pointer;
//    }
//  }
//}
//.table-content {
//  margin: 0 24px;
//  border: 1px solid #D9D9D9;
//  //border-bottom: none;
//  height: calc(100% - 175px);
//  overflow-y: auto;
//  overflow-x: auto;
//  &::-webkit-scrollbar {
//    display: none;
//  }
//  .table-header {
//    display: flex;
//    height: 44px;
//    background: #e9e9e9;
//    color: #8c8c8c;
//    font-size: 12px;
//    font-weight: bold;
//    line-height: 12px;
//    border-bottom: 1px solid #D9D9D9;
//    .header-item {
//      display: flex;
//      align-items: center;
//      justify-content: center;
//      border-left: 1px solid #D9D9D9;
//      &:nth-of-type(1) {
//        border-left: none;
//      }
//    }
//  }
//  .table-body {
//    .body-row {
//      .top-content {
//        background: #FAFAFA;
//      }
//      .children-content {
//        background: #fff;
//      }
//      .top-content, .children-content {
//        display: flex;
//        min-height: 47px;
//        font-size: 14px;
//        font-weight: 350;
//        line-height: 14px;
//        color: #262626;
//        border-bottom: 1px solid #D9D9D9;
//        .body-row-item {
//          display: flex;
//          align-items: center;
//          justify-content: center;
//          border-left: 1px solid #D9D9D9;
//          &:nth-of-type(1) {
//            border-left: none;
//          }
//          svg {
//            cursor: pointer;
//          }
//          .btn {
//            margin-left: 12px;
//            cursor: pointer;
//            &:nth-of-type(1) {
//              margin-left: 0;
//            }
//          }
//          .primary {
//            color: #4F7AFF;
//          }
//          .danger {
//            color: #FF0000;
//          }
//        }
//      }
//    }
//  }
//}
//
//:deep(.el-table) {
//  width: calc(100% - 24px);
//  margin: auto;
//  // 背景样式
//  .el-table__header-wrapper .el-table__cell {
//    background-color: #e1e1e1 !important;
//  }
//  .el-table__row:hover .el-table__cell {
//    background-color: #eaeaea !important;
//  }
//  .el-table__cell {
//    background-color: #fff !important;
//  }
//  .el-table__row--level-0 .el-table__cell {
//    background-color: #fafafa !important;
//  }
//  // 线条样式
//  @for $i from 0 through 50 {
//    .el-table__row--level-#{$i} {
//      .is-parent-line {
//        position: absolute;
//        width: 1px;
//        height: 50%;
//        border: 1px dashed #7f7f7f;
//        top: 0;
//        left: #{77 + 15.8 * ($i - 1)}px;
//        &::after {
//          content: "";
//          position: absolute;
//          width: 16px;
//          height: 1px;
//          border: 1px dashed #7f7f7f;
//          bottom: 0;
//          transform: translateY(3px);
//        }
//      }
//      .is-child-line {
//        position: absolute;
//        width: 1px;
//        height: 50%;
//        border: 1px dashed #7f7f7f;
//        top: 50%;
//        left: #{77 + 15.8 * $i}px;
//      }
//    }
//    .is-peer-line-#{$i} {
//      position: absolute;
//      width: 1px;
//      height: 50%;
//      border: 1px dashed #7f7f7f;
//      top: 0;
//      left: #{77 + 15.8 * ($i - 1)}px;
//    }
//    @for $j from 0 to $i {
//      .el-table__row--level-#{$i}:has(+ .el-table__row--level-#{$j}) {
//        > td:nth-of-type(1) .cell > div[class^="is-peer-line-"] {
//          height: 100%;
//        }
//        .is-peer-line-#{$i} {
//          height: 50% !important;
//        }
//      }
//    }
//    .el-table__row--level-#{$i}:has(+ .el-table__row--level-#{$i}), .el-table__row--level-#{$i}:has(+ .el-table__row--level-#{$i + 1}) {
//      > td:nth-of-type(1) .cell > div[class^="is-peer-line-"] {
//        height: 100%;
//      }
//    }
//  }
//  .cell:has(.el-table__expand-icon) {
//    .is-child-line {
//      display: none;
//    }
//  }
//  .cell:has(.el-table__expand-icon--expanded) {
//    .is-child-line {
//      display: block;
//    }
//  }
//  .el-table__row {
//    td:has(.cell > .el-table__expand-icon) {
//      padding-top: 0;
//      padding-bottom: 0;
//    }
//    .el-table__expand-icon {
//      width: 20px !important;
//      height: 50px !important;
//      display: flex !important;
//      transform: rotate(0) !important;
//      .el-icon {
//        content: url('@/assets/icons/add.svg');
//        width: 20px !important;
//        height: 20px !important;
//        display: inline-block;
//        align-self: center;
//        position: absolute;
//      }
//    }
//  }
//}
//:deep(.el-table__expand-icon--expanded) {
//  .el-icon {
//    content: url('@/assets/icons/minus.svg') !important;
//    width: 20px !important;
//    height: 20px !important;
//    transform: rotate(0) !important;
//    display: inline-block;
//  }
//}
//:deep(.is-link) {
//  border: initial !important;
//}
//:deep(.el-button:not(.el-button-text):hover) {
//  color: var(--el-button-hover-link-text-color) !important;
//}
//.btn-content {
//  display: flex !important;
//  text-align: center;
//  align-items: center;
//  border-left: 1px solid #D9D9D9;
//  &:nth-of-type(1) {
//    border-left: none;
//  }
//  svg {
//    cursor: pointer;
//  }
//  .btn {
//    margin-left: 12px;
//    cursor: pointer;
//    &:nth-of-type(1) {
//      margin-left: 0;
//    }
//  }
//  .primary {
//    color: #4F7AFF;
//  }
//  .danger {
//    color: #FF0000;
//  }
//  .success {
//    color: #67C23A;
//  }
//}
//// tabBtn自定义
//.tabBtn{
//  .button-group {
//  display: flex;
//  margin-top: 20px;
//
//}
//
//.button-group button {
//  // margin-right: 10px;
//  padding: 10px 20px;
//  border: none;
//  background-color: #f5f5f5;
//  cursor: pointer;
//  border: 1px solid #D9D9D9;
//  // border-radius: 8px;
//}
//
//.button-group button.active {
//  background-color: #409eff; /* 活动状态的背景色 */
//  color: white;
//  border: 1px solid #409eff;
//  // border-radius: 8px;
//}
//}
</style>
