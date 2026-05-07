<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-03-27 15:10:40
 * @Description:
 * @FilePath: \suit-its-front\src\views\projectDashboard\index.vue
 * @LastEditTime: 2025-04-17 15:21:07
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
  <div class="porjectDashboard-container">
     <div class="top-title-bg">
      <img v-if="optionsList.length >1 || user.roles.map(item=>item.code).includes('super_admin')" class="back-icon" src="@/assets/images/project/projectDashboard/backIcon.png" @click="handleBack"/>
      <el-select class="select-style" v-model="projectId" filterable placeholder="请输入" :suffix-icon="IconDropDown" v-if="app.projectStatus" @change="change">
        <el-option
          v-for="item in optionsList"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        />
      </el-select>
     </div>
      <div v-for="(item,index) in dataList" :key="index" class="project-content-item" :style="item.style">
        <img :src="getAssetsFile(`images/project/projectDashboard/${item.icon}.png`)" @click="handleClick(item)"/>
      </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'ProjectDashboard'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, ref, watch } from 'vue';
import useStore from '@/store';
import {getAssetsFile} from '@/utils/index'
import { useRouter } from 'vue-router';
import {resetRouter} from "@/router";
// import { CaretBottom } from '@element-plus/icons-vue';

import IconDropDown from '@/components/IconDropDown/index.vue';
import {sessionStorage} from "@/utils/storage";
import {FormConfig, FormRef, Org, Project, ProjectPageResult} from '@/types';
import { ElMessage } from 'element-plus';
const router = useRouter();
const { permission,app,user } = useStore();
const routes = computed(() => permission.routes);

const optionsList = ref<ProjectPageResult>([])
const projectId = ref()
const project = ref()
const dataList = ref([
  {
    name:'路网运行监测',
    icon:'icon1',
    style:{left:'312px',top:'433px'},
  },
  {
    name:'机电设备养护管理',
    icon:'icon2',
    style:{left:'96px',top:'617px'},
  },
  {
    name:'道路资产管理',
    icon:'icon3',
    style:{left:'412px',top:'743px'},
  },
  {
    name:'能力中台',
    icon:'icon4Bottom',
    style:{left:'48%',transform:'translatex(-50%)',bottom:'20%'},
  },
  {
    name:'智慧出行服务',
    icon:'icon5',
    style:{right:'413px',top:'743px'},
  },
  {
    name:'全息隧道专题',
    icon:'icon6',
    style:{right:'96px',top:'617px'},
  },
  {
    name:'应急处置',
    icon:'icon7',
    style:{right:'333px',top:'433px'},
  }
])
const handleClick = (item:any)=>{
  const path= getItemRoute(routes.value.find((itemCon:any)=>itemCon.name == item.name),null)
  app.toggleSidebar(true)
  const baseUrl = window.location.origin;  // 获取当前域名
  // if(path){
  //   window.open(`${baseUrl}/#${path}`, '_blank');
  // }
  if(path){
    let childPath = import.meta.env.VITE_APP_PATH
    if(childPath) childPath = `/${import.meta.env.VITE_APP_PATH}`
    window.open(`${baseUrl+childPath}/#${path}`, '_blank');
  }
  // path&&router.push({path: `${path}`})
}
const getItemRoute = (item:any,path:any)=>{
  if(!item){
    ElMessage.error('请配置路由')
    return
  }
  if(!item?.children?.length){
    return path+item.path
  }else{
    // 找到第一个显示的子集
    return getItemRoute(item.children.find((itemCon:any)=>!itemCon?.meta.hidden),`${item.path}/`)
  }
}
// 返回按钮
function handleBack(){
  if(app.projectStatus) {
    sessionStorage.remove('project')
    app.setProjectId(undefined)
    sessionStorage.remove('bimView')
    app.changeStatus(false)
    // 清空路由
    resetRouter()
    router.push({path: '/'})
  }
}
// 更改下拉框
function change() {
  let project = optionsList.value.filter((item:any) => item.id === projectId.value)[0]
  sessionStorage.set('project', project);
  app.setProjectId(project.id);
  app.setBimServerUrl();
  // 清空路由
  resetRouter()
  router.push({path: '/'})
}
watch(()=>app.projectStatus,()=>{
  project.value = sessionStorage.get('project');
    optionsList.value = sessionStorage.get('projectList')
    if(project.value) {
      projectId.value = project.value.id
      project.value.id && (app.setProjectId(project.value.id))
    }
},{
  immediate:true,
  deep:true
})

 // 返回
const handleClickBack = ()=>{
  if(app.projectStatus) {
    sessionStorage.remove('project')
    app.setProjectId(undefined)
    sessionStorage.remove('bimView')
    app.changeStatus(false)
    // 清空路由
    resetRouter()
    router.push({path: '/'})
  }
}
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.porjectDashboard-container {
  // min-width:1920px;
  // min-height:1080px;
  // min-height: 1080px;
  position: relative;
  width:100%;
  height:100%;
  background:#001635 url('@/assets/images/project/projectDashboard/bgImg.png') no-repeat center center;
  background-size: 100% 100%;
  .top-title-bg{
    width:100%;
    height:90px;
    background: url('@/assets/images/project/projectDashboard/topTitleBg.png') no-repeat center center;
    .back-icon{
      cursor: pointer;
      margin-left: 28px;

    }
    :deep(.el-select){
      width:600px;
      margin-left: 50%;
      transform: translateX(-50%);
      .el-select__wrapper {
        background: transparent;
        border-radius: 0;
        box-shadow: none;
        &.is-focused {
          border: none!important;
          box-shadow: none!important;
        }
        .el-select__selection{
          .el-select__input-wrapper{
            min-height:60px;
            line-height:60px;
            .el-select__input{
              height:60px;
              font-size: 44px;
              color: #fff!important;
              &::placeholder{
                color: #fff!important;
              }
            }
          }
        }
        .el-select__placeholder{
          color:#fff;
          font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
          font-size: 44px;
          height:60px;
          line-height:60px;
        }
      }
    }
  }
  .project-content-item{
    position: absolute;
    width:267px;
    height:163px;
    display: inline-block;
    img{
      cursor: pointer;
    }
  }

}
</style>
