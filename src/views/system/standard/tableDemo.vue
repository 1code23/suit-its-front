<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2023-04-10 10:14:40
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-04-25 14:21:24
 * @FilePath: \suit-admin\src\views\system\standard\tableDemo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <h3 id="15">15.表格</h3>
    <h4>普通表格</h4>
    <div class="button-card">
      <div class="button-card-button-area">
        <table-list
          highlight-current-row
          :columns="columns"
          :data="tableData"
          :tooltip-effect="'light'"
          stripe
        ></table-list>
        <Pagination
          :total="total"
          :limit="queryParams.pageSize"
          :page="queryParams.currPage"
          :pageSizes="pageSizes"
          @pagination="currentChange"
        ></Pagination>
      </div>
      <div class="button-card-text-area">
        带有分页，斑马纹以及选中效果的普通表格
      </div>
    </div>
    <br />
    <h4>树形表格</h4>
    <div class="button-card">
      <div class="button-card-button-area">
        <table-list
          highlight-current-row
          @expand-change="expandChange"
          :row-class-name="tableRowClass"
          :rowKey="'id'"
          :columns="treeColumns"
          :data="tableTreeData"
          class="treeTable"
          :tooltip-effect="'light'"
        ></table-list>
      </div>
      <div class="button-card-text-area">
        可展开，带有高亮显示当前展开节点的树形表格
      </div>
    </div>
    <h4>视图表格</h4>
    <div class="button-card">
      <div class="button-card-button-area">
        <table-list
          highlight-current-row
          :columns="imgColumns"
          :data="imgTableData"
          :tooltip-effect="'light'"
          class="viewTable"
        ></table-list>
        <Pagination
          highlight-current-row
          :row-class-name="tableRowClass"
          :total="total"
          :limit="queryParams.pageSize"
          :page="queryParams.currPage"
          :pageSizes="pageSizes"
          @pagination="currentChange"
        ></Pagination>
      </div>
      <div class="button-card-text-area">
        带视图查看的表格
      </div>
    </div>
    <MyContextMenu ref="myContextMenu" :show="showRightMenu" :style="{top: menuPosition.top ,left : menuPosition.left}" :menuList="menuList"></MyContextMenu>
  </div>
</template>
<script lang="ts">
export default {
  name: 'tableDemo'
};
</script>
  <script setup lang="ts">
import { onMounted, reactive, toRefs,h,ref} from 'vue';
import { ElMessage } from 'element-plus';
import { expandChange, tableRowClass } from '@/utils';
import MyContextMenu from '../../project/bim/model/components/myContextMenu.vue'
import viewImg from '@/assets/img/viewTable.png';
import { ElButton,ElSwitch } from 'element-plus';
let showRightMenu = ref(false)
let menuPosition = ref({
  top : '0px',
  left : '0px',
})
const state = reactive({
  treeColumns: [
  {
      label: '项目名称',
      prop: 'name',
    },
    {
      label: '项目编码',
      prop: 'code'
    },
    {
      label: '组织',
      prop: 'group'
    },
    {
      label: '状态',
      prop: 'state',
      render(scope:any) {
        return h(ElSwitch,{
          modelValue : scope.row.state,
          size: 'small',
          activeText : '启用',
          inactiveText : '关闭',
          inlinePrompt:true,
          onChange : ()=>{
            scope.row.state = !scope.row.state
          }
          })
      },
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 258,
      list: [
        {
          class: 'icon-map-site-full',
          label: '结构配置',
          click(scope: any) {
            Config(scope);
          }
        },
        {
          class: 'icon-shouquan',
          label: '权限设置',
          click(scope: any) {
            Authority(scope);
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            Edit(scope);
          }
        },
        {
          class: 'icon-details_fill',
          label: '详情',
          click(scope: any) {
            Detail(scope);
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            Remove(scope);
          }
        },
      ],
    }
  ] as any
  ,
  tableTreeData: [
  {
      id: 1,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,
      treeLevel: 1
    },
    {
      id: 2,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : false,
      treeLevel: 1
    },
    {
      id: 3,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,
      treeLevel: 1,
      children: [
        {
          id: 31,
          code: 'CQDD235',
          name: '太子湾',
          group: '中商集团',
          state : true,
          treeLevel: 2
        },
        {
          id: 32,
          code: 'CQDD235',
          name: '太子湾',
          group: '中商集团',
          state : true,
          treeLevel: 2
        }
      ]
    },
    {
      id: 4,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,
      treeLevel: 1
    },
    {
      id: 4,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,

      treeLevel: 1
    },
    {
      id: 5,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,
      treeLevel: 1},
      {
      id: 6,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,
      treeLevel: 1},
      {
      id: 7,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,
      treeLevel: 1},
      {
      id: 8,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,
      treeLevel: 1},
      {
      id: 9,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,
      treeLevel: 1},
      {
      id: 10,
      code: 'HAJMMA02',
      name: '杭州南站',
      group: '上汽集团',
      state : true,
      treeLevel: 1},

  ] as any,
  pageSizes: [10, 15, 50, 100],
  total: 0,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      orgId: ''
    }
  },
  tableData: [
    {
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    },
    {
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    },
    {
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    },
    {
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    },
    {
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    },
    {
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    },
    {
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    },
    {
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    },{
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    },{
      name: '杭州南站',
      code:'HJM693',
      group : '地下院',
      address: '上海市普陀区金沙江路 1518 弄'
    }
  ] as any,
  columns: [
  {
      label: '项目名称',
      prop: 'name',
    },
    {
      label: '项目编码',
      prop: 'code'
    },
    {
      label: '组织',
      prop: 'group'
    },
    {
      label: '地址',
      prop: 'address'
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 258,
      list: [
        {
          class: 'icon-map-site-full',
          label: '结构配置',
          click(scope: any) {
            Config(scope);
          }
        },
        {
          class: 'icon-shouquan',
          label: '权限设置',
          click(scope: any) {
            Authority(scope);
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            Edit(scope);
          }
        },
        {
          class: 'icon-details_fill',
          label: '详情',
          click(scope: any) {
            Detail(scope);
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            Remove(scope);
          }
        },
      ],
    }
  ] as any
  ,
  imgTableData : [
    {
      name : "杭州南站",
      img : "图片",
      type : "上汽集团",
      time : "2017-10-01 10:40",
      des : "这是一段描述",

    },
    {
      name : "南京南站",
      img : "图片",
      type : "奥迪集团",
      time : "2017-09-23 19:40",
      des : "这是一段描述",

    },
    {
      name : "海宁西站",
      img : "图片",
      type : "大众集团",
      time : "2022-11-20 19:40",
      des : "这是一段描述",

    },
    {
      name : "海宁西站",
      img : "图片",
      type : "大众集团",
      time : "2022-11-20 19:40",
      des : "这是一段描述",

    },
    {
      name : "海宁西站",
      img : "图片",
      type : "大众集团",
      time : "2022-11-20 19:40",
      des : "这是一段描述",

    },
    {
      name : "海宁西站",
      img : "图片",
      type : "大众集团",
      time : "2022-11-20 19:40",
      des : "这是一段描述",

    },
    {
      name : "海宁西站",
      img : "图片",
      type : "大众集团",
      time : "2022-11-20 19:40",
      des : "这是一段描述",

    },{
      name : "海宁西站",
      img : "图片",
      type : "大众集团",
      time : "2022-11-20 19:40",
      des : "这是一段描述",

    },
  ] as any
  ,
  imgColumns : [
    {
      label : "视图名称",
      prop : "name"
    },
    {
      label : "图片",
      prop : "img",
      render(scope : any){
        return h('div', {}, [
          h('img', {
            style:'width:115px, height: 80px,',
            src: viewImg}),
        ])
      }
    },
    {
      label : "视图类型",
      prop : "type",
      render(scope : any){
        return h('div', {}, [
          h('img', {
            style:'object-fit:cover;margin-right:5px; width:20px;height:20px;border-radius:50%',
            src: viewImg } ),
          h('span', {}, scope.row.type)
        ])
      }
    },
    {
      label : "创建时间",
      prop : "time"
    },
    {
      label : "描述",
      prop : "des"
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 258,
      list: [
        {
          class: 'icon-map-site-full',
          label: '结构配置',
          click(scope: any) {
            Config(scope);
          }
        },
        {
          class: 'icon-shouquan',
          label: '权限设置',
          click(scope: any) {
            Authority(scope);
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            Edit(scope);
          }
        },
        {
          class: 'icon-details_fill',
          label: '详情',
          click(scope: any) {
            Detail(scope);
          }
        },
        {
          class: 'icon-shanchu1',
          label: '删除',
          click(scope: any) {
            Remove(scope);
          }
        },
        {
          class: 'icon-a-zu19141',
          label: '详情',
          click(scope: any) {
            showMenu(scope)
          }
        },
      ],
    },
  ] as any,
  menuList: [
    {
      name: '上移',
      click: updateToUp,
      // code: 'dbs_sy',
      isNotAuth: true
    },
    {
      name: '下移',
      click: updateToDown,
      code: 'dbs_y',
      isNotAuth: true
    },
    {
      name: '降级',
      click: updateToDownLevel,
      code: 'dbs_jj',
      isNotAuth: true
    },
  ],
});

const { pageSizes,treeColumns,menuList,queryParams, total, columns, tableData, tableTreeData,imgColumns,imgTableData } =
  toRefs(state);
// 初始化
onMounted(() => {
  state.total = state.tableData.length;
});
function currentChange(val: any) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
}
function update(val: any) {
  ElMessage.success('编辑成功');
}



function showMenu(scope:any){
  let doc = {} as any;
    doc = document;
   
    let x= 0,y= 0;
    window.addEventListener('click', e => { 
      x = e.clientX+15;
      y = e.clientY+5;
    })
    setTimeout(()=>{
      menuPosition.value.top = y.toString()+"px"
      menuPosition.value.left = x.toString()+"px"
      showRightMenu.value = !showRightMenu.value
    },0)
  }

function updateToUp(){
  ElMessage.success("上移成功")
  showRightMenu.value = false
}
function updateToDown(){
  ElMessage.success("下移成功")
  showRightMenu.value = false
}
function updateToDownLevel(){
  ElMessage.success("降级成功")
  showRightMenu.value = false
}

function Remove(val: any) {
  ElMessage.success('删除成功');
}
function Config(val: any) {
  ElMessage.success('结构配置成功');
}
function Authority(val: any) {
  ElMessage.success('权限设置成功');
}
function Edit(val: any) {
  ElMessage.success('编辑成功');
}
function Detail(val: any) {
  ElMessage.success('显示详情成功');
}

</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.pagination-container {
  float: none;
}
.button-card {
  width: 100%;
  border-radius: 4px;
  background: white;
  border: 1px solid var(--el-border-color-lighter);
  display: inline-block;
  margin-bottom: 2%;
}
.button-card-button-area {
  border-bottom: 1px solid var(--el-border-color-lighter);
  padding:30px 40px;
}
.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;
}

:deep .viewTable .el-tooltip .iconfont:last-child{
  position: relative;
  top: -2px;
  font-size: 10px;
} 
</style>