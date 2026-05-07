<!-- 添加的单条命令 -->
<template>
  <div class="command-item-information-board">
    <el-card >
      <el-form ref="refFormCon">
        <el-row>
          <el-col :span='8'>
            <el-form-item :label="`命令类型${detailIndex+1}：`">
              <SelectDict v-model:currentCode="detailItem.commandType" dict-name="command_template_type" :clearable="true" place-text="命令类型" @change="handleChangeType"></SelectDict>
            </el-form-item>
          </el-col>
          <el-col :span='16'>
            <el-form-item :label="`命令内容${detailIndex+1}：`">
              <el-select v-model="detailItem.code" @change="handleChangeContent" clearable style="width: 100%!important;">
                <el-option v-for="(item) in commandContentList" :key="item.id" :label="item.name" :value="item.code"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item style="display: inline-block;"
              :label="'自定参数'+(parmsIndex+1)+':'"
              v-for="(parms, parmsIndex) in paramsList"
              :key="parmsIndex">
              <div class="parameters">
                <!-- 数字 -->
                <el-input-number
                  v-if="parms && parms.type == 'num'"
                  :min="parms.min"
                  :max="parms.max"
                  v-model="paramsObj['parameter'+(parmsIndex)]"
                ></el-input-number>
                <!-- 下拉 -->
                <template v-if="parms && parms.type == 'pic'">
                  <el-select v-model="paramsObj['parameter'+(parmsIndex)]" clearable @change="handleImgChange($event,parms.listAll,parmsIndex)">
                    <el-option v-for="(item) in parms.listAll" :key="item.id" :value="item.code" :label="item.mean"></el-option>
                  </el-select>
                </template>
              </div>
            </el-form-item>
            <div class="form_item">
              <el-form-item label="文字大小:" style="display:inline-block">
                <el-input disabled v-model="textObj.textSize"></el-input>
              </el-form-item>
              <el-form-item label="文字字体:" style="display:inline-block">
                <el-input disabled v-model="textObj.textFont"></el-input>
              </el-form-item>
              <el-form-item label="文字颜色:" style="display:inline-block">
                <el-input disabled v-model="textObj.textColor"></el-input>
              </el-form-item>
            </div>
          </el-col>
        </el-row>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import {defineModel} from 'vue'
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const emits = defineEmits(["setTextObj",'setParamsObj'])

const props = defineProps({
  detailItem:{
    type:Object,
    default:()=>{}
  },
  detailIndex:{
    type:Number,
    default:null
  },
  listAllObj:{//listAll 接口获取到的数据根据 type 分类后的数据
    type:Object,
    default:()=>{}
  }
})
const refFormCon = ref()
const commandContentList = ref<any[]>([])//命令内容列表
const paramsList = ref<any[]>([])//参数列表

// 参数
const paramsObj = ref<any>({})
// 文字
const textObj = ref({
  textSize:'',
  textFont:'',
  textColor:''
})
// 命令类型选择
const handleChangeType = (value:any)=>{
  commandContentList.value = props.listAllObj[value]//命令内容赋值
  // 清空后续内容
  for(let i in props.detailItem){
    paramsObj.value.parameterScopeList = []
    if(i.includes('fileName')||i.includes('parameter')||i=='code'||i=='content'||i=='textObj'){
      props.detailItem[i]= null//清空参数值
      paramsObj.value = {}//清空参数
    }
  }
}
// 文字字体
function setFontSize (value:any){
  switch(value){
    case 'h'://黑体
      return '黑体'
    case 'k'://楷体
      return '楷体'
      case 'f'://仿宋
      return '仿宋'
      case 's'://宋体
      return '宋体'
    default:
      return
  }

}
// 文字颜色
function strToRgba(str:string) {
  console.log(str,'88888888888')
  if (str.length !== 12) return
  // if (str.length !== 12) throw new Error('字符串长度应为12');
  const r = parseInt(str.slice(0, 3), 10);
  const g = parseInt(str.slice(3, 6), 10);
  const b = parseInt(str.slice(6, 9), 10);
  // const a = parseInt(str.slice(9, 12), 10) / 255;
  // , ${a}
  return `rgba(${r}, ${g}, ${b})`;
}
// 命令内容选择 获取参数列表 isClear=false 就是编辑的初始化
const handleChangeContent = async(value:any,isClear=true)=>{
  const item = commandContentList.value.find((item:any)=>item.code==value)

  // #region 文字
  if(item){
    // console.log(item,'item')
    const content = JSON.parse(item.content)
    const list = content.materialTxt.split('\\')
    
    // 查询数组中以"Fs"开头的字符串
    const fsStrings = list.filter(item => typeof item === 'string' && item.startsWith('F'))
    const TColor = list.filter(item => typeof item === 'string' && item.startsWith('T'))
    textObj.value.textFont = setFontSize(fsStrings[0][1])//字体
    textObj.value.textSize = fsStrings[0].slice(2,fsStrings[0].length)//字体大小
    textObj.value.textColor = strToRgba(TColor[0].slice(1))//颜色
    emits('setTextObj',textObj.value)
  }
  // #endregion 文字

  props.detailItem.content = item

  if(isClear){//编辑回显的时候不进行清空后续内容
    paramsObj.value.parameterScopeList = []
    for(let i in props.detailItem){
      // if(i=='parameterScopeList'){//清空参数 列表
      //   props.detailItem[i]= []
      // }
      if(i.includes('fileName')||i.includes('parameter')){
        props.detailItem[i]= null//清空参数值
        paramsObj.value = {}//清空参数
      }
    }
  }
  if(!value){
    paramsList.value = []//除去最后两个参数 显示方式 显示时间的参数
    paramsObj.value.parameterScopeList = []
    return
  }
  await getParamsList(item.id)//参数列表
}

//获取参数列表
async function getParamsList(value:number){
  const params = {
    params:{
      controlCommandTemplateId:value,
    }
  }
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplateParamRest.list.request(params)
  if(res.success){
    const list = res.result.list.slice(0,-2)
    // list.sort((a, b) => {
    //   if (a.type === 'num' && b.type !== 'num') {
    //     return -1; // a排到前面
    //   } else if (a.type !== 'num' && b.type === 'num') {
    //     return 1;  // b排到前面
    //   }
    //   return 0; // 保持原有顺序
    // });
    await setParamsList(list)
    paramsList.value = list//除去最后两个参数 显示方式 显示时间的参数
    paramsObj.value.parameterScopeList = paramsList.value
    // await setParamsList(res.result.list)
    // paramsList.value = res.result.list//除去最后两个参数 显示方式 显示时间的参数
    // paramsObj.value.parameterScopeList = paramsList.value
  }
}
//多条数据 获取图片类型的下拉
async function setParamsList(list:any[]){
  for(let i=0;i<list.length;i++){
    const item = list[i]
    const index = i
    item.value = ''
    if(item.type=='pic'){//图片类型
      item.paramsList = []
      await getOneParamsApiece(item.scope.split(','),item)//获取图片类型的下拉

    }else if(item.type=='num'){//数字类型
      const list = item.scope.split('~')
      item.min = list[0]
      item.max = list[1]
    }
  }
  // console.log(list,'9999999999')
  // 排序：将type等于num的对象放到前面

}
// 获取单个参数下拉
async function getOneParamsApiece(list:any[],item:any){
  if(!list.length) return
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplatePicRest.getPics.request(list)
  if(res&&res.success){
    item.listAll = res.result
  }else{
    item.listAll = []
  }
}

// 参数下拉选择
function handleImgChange(value:any,list:any[],idx:number){
  const item = list.find((item:any)=>item.code==value)
  if(item){
    const img = `${app.fileUrl}img/${item.name}`
    paramsObj.value['fileName'+idx] = img
  }
}

// 编辑状态下初始赋值
const initEdit = async()=>{
  if(props.detailItem?.commandType){//命令内容存在
    commandContentList.value = props.listAllObj[props.detailItem.commandType]//命令内容赋值
  }
  //命令内容
  await handleChangeContent(props.detailItem.code,false)
  for(let i in props.detailItem){
    if(i.includes('parameter')){
      paramsObj.value[i] = props.detailItem[i]//参数赋值
    }
  }
  paramsObj.value.parameterScopeList.forEach((item:any,index:number)=>{  
    if(item.type=='pic'){//图片下拉
      const listItem = item.listAll.find((itemCon:any)=>itemCon.id==paramsObj.value[`parameter${index}`])
      if(listItem) paramsObj.value['fileName'+index] = `${app.fileUrl}img/${listItem.name}`
      
    }
  })
}
watch(()=>paramsObj.value,(value:any)=>{
  emits('setParamsObj',value)
},{
  deep:true
})


onMounted(()=>{
  initEdit()
})
</script>

<style scoped lang="scss">
.command-item-information-board{
  padding-top: 20px;
  .el-card{
    padding: 20px;
    padding-bottom: 30px;
  }
  :deep(.el-form-item--default){
    margin-top: 0;
    margin-left: 10px;
    .el-form-item__content .el-input-number.el-input-number--default .el-input__inner{
      text-align: center;
    }
    .el-form-item__content .el-input-number.el-input-number--default,.el-form-item__content .el-select,.el-form-item__content .el-input.el-input--default{
      width: 200px!important;
    }
  } 
}
</style>
