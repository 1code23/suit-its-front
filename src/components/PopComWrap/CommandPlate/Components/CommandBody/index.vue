<template>
  <div class="command-body">
    <el-button  v-show="!info?.isView" type="primary" @click="handleAddCommand"><el-icon><CirclePlus /></el-icon>添加命令</el-button>
    <ul v-show="!info?.isView">
      <li v-for="(item, index) in boardList" :key="index">
        <CommandItem :detailItem="item" :detailIndex="index" :listAllObj="listAllObj" @setTextObj="setTextObj($event,item)" @setParamsObj="setParamsObj($event,item)"></CommandItem>
        <span v-show="boardList.length > 1"  class="el-icon-remove-outline" @click="removeCommand(item,index)" ><el-icon><Delete /></el-icon></span>
      </li>
    </ul>
    <CommandImg :form="form" :boardList="boardList" :isView="info?.isView"></CommandImg>
    <div class="bottom-btn"  v-if="!info?.isView">
      <el-button type="primary" @click="handleSubmit">提交</el-button>
      <el-button @click="handleCancel">取消</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref,computed} from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import CommandItem from '@/components/PopComWrap/CommandPlate/Components/CommandItem/index.vue'
import CommandImg from '@/components/PopComWrap/CommandPlate/Components/CommandImg/index.vue'
const { proxy }: any = getCurrentInstance();
const emits = defineEmits(['closeDialog'])
const props = defineProps({
  info:{
    type:Object,
    default:()=>{}
  }
})

const form = ref({
  showtype: '1',//显示方式 字典 display_mode
  showtime: 10,//显示时间默认10s
})
const boardList = ref<any>([])//列表
const listAllObj = ref({})
const controlPointId = ref()//存储 测点id
// 添加命令
function handleAddCommand(){
  boardList.value.push({})
}
// 移除命令
function removeCommand(item:any,index:number){
  ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  }).then(()=>{
    boardList.value.splice(index,1)
    item.id&&removeApi(item.id)
  }).catch(()=>{})

}
// 移除命令api
async function removeApi(id:number){
  const params = {
    id, //1121
  }
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplatePublishRest.remove.request(params)
}
// 命令列表
async function getLeftList(){
  if(!props.info?.deviceTypeId) return
  const params = {
    deviceTypeId: props.info.deviceTypeId, //1121
  }
  const api = await proxy.$api()
  const res = await api.api.opControlCommandTemplateRest.listAll.request(params)
  if(res.success){
    const listObj = res.result.reduce((total:any,item:any)=>{
      if(!total[item.businessType]){
        total[item.businessType]=[]
      }
      total[item.businessType].push(item)
      return total
    },{})
    listAllObj.value = listObj
  }
}
function setTextObj(value:any,item:any){
  item.textObj = value
}
// 参数赋值
function setParamsObj(value:any,item:any){
  for(let i in value){
    item[i] = value[i]
  }
}
const parentId = ref()
const saveList = ref<any[]>([])//保存的数据
// 提交
async function handleSubmit(){
  if(!parentId.value){//父级id不存在需要单独存储一条父级
    await saveOneApi()
  }

  await saveApiList()
  props.info?.onSubmit({
    id:parentId.value,
    name:boardList.value.map((item:any)=>item?.content?.name).join('、'),
    controlValue:saveList.value.map(item=>JSON.parse(item.content)),
    controlPointId:controlPointId.value,//测点id
    controlType:'board_command'
  })//将外部需要用到的数据返回出去
  handleCancel()
}
async function saveApiList(){
  for(let i=0; i< boardList.value.length;i++){
    await saveApi(boardList.value[i])
  }
}
// 取消
function handleCancel(){
  emits('closeDialog')
}
// 第一次添加一个空的
async function saveOneApi(){
  const params = {
    name:boardList.value.map(item=>item?.content?.name).join('、'),
    state:true,
    deviceTypeId:boardList.value[0]?.content?.deviceTypeId,//设备类型id
  }
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplatePublishRest.save.request(params)
  if(res.success){
    parentId.value = res.result.id
  }
}
// 保存接口
async function saveApi(item:any){
  const {commandType,content,code,id} = item
  const paramsValue:any = []
  for(let i in item){
    if(i.includes('parameter')&&i!='parameterScopeList'){
      paramsValue.push(item[i])
    }
  }
  paramsValue.push(form.value.showtype)//显示方式
  paramsValue.push(form.value.showtime)//显示时间
  let contentItem:any = content?.content
  paramsValue.forEach((item,index)=>{
    contentItem = contentItem.replace(`{${index}}`, item);
  })
  const params = {
    id,
    code,
    name:content?.name,
    state:true,
    deviceTypeId:content?.deviceTypeId,//设备类型id
    content:contentItem,//模板json
    paramsValue,
    businessType:commandType,//命令类型
    controlCommandTemplateId:content?.id,//模板id
    parentId:parentId.value
  }
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplatePublishRest.save.request(params)
  if(res.success){
    saveList.value.push(res.result)
  }
}
// 获取详情
const getDetailApi = async()=>{
  boardList.value = []
  if(props.info.clickItem.controlValue) {
    const params = {
      params:{
        parentId:props.info.clickItem.controlValue
      }
    }
    const api = await proxy.$api()
    const res = await api.api.opCtrlcmdTemplatePublishRest.list.request(params)
    if(res.success){
      res.result.list.forEach((item:any,index:number)=>{
        if(item?.content){
          const paramsValue =JSON.parse(item.paramsValue)
          const list = paramsValue.slice(0,-2)
          const afterList = paramsValue.slice(-2)//最后两个参数是显示方式和显示时间
          form.value.showtype = afterList[0]
          form.value.showtime = afterList[1]

          const obj:any = {
            id:item.id,
            code:item.code,//命令内容
            commandType:item.businessType,//命令类型
            content:JSON.parse(item.content),
          }
          list.forEach((item:any,index:number)=>{
            obj[`parameter${index}`] = item
          })
          boardList.value.push(obj)
        }
      })
      parentId.value = props.info.clickItem.controlValue//存储父级id
    }
  }
}

// 获取测控id
async function pageMeasureApi(){
  const params = {
    currPage: 1,
    pageSize: 10,
    params: {
      deviceTypeId: props.info.deviceTypeId,
      type: "board_command"
    }
  }
  const api = await proxy.$api()
  const res = await api.api.deviceTypeRest.pageMeasure.request(params)
  if(res.success){
    if(res.result.list.length){
      const item = res.result.list[0]
      controlPointId.value = item.id
    }
  }
}
onMounted(async()=>{
  await pageMeasureApi()
  await getLeftList()
  if(props.info?.clickItem?.controlValue){//编辑
    console.log('编辑')
    getDetailApi()
  }else{//新增
    console.log('新增')
  }
})
</script>

<style scoped lang="scss">
.command-body{
  padding-top: 20px;
  ul{
    li{
      position: relative;
      > .el-icon-remove-outline {
        cursor: pointer;
        color: #f56c6c;
        font-size: 18px;
        margin-left: 8px;
        margin-top: 8px;
        position: absolute;
        right: 20px;
        top: 50%;
        transform: translateY(-50%);
      }
    }
  }
  .bottom-btn{
    text-align: right;
  }
  .el-button{
    width: 100px;
  }
}
</style>
