<template>
  <div class="display-content-wrap">
    <!-- v-for="(item,index) in dataList" :key="index" -->
    <div class="display-content">
      <effectDisplay 
        :effect-show="effectShow"
        :board-list="boardList"
        :board-form="boardForm">
      </effectDisplay>
    </div>
  </div>
</template>

<script setup lang="ts">
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();

const props = defineProps({
  dataList:{
    type:Array,
    default:()=>[]
  },
  itemCon:{
    type:Object,
    default:()=>{}
  }
})
const effectShow = ref(true)
const boardForm = ref({
  showtype:null,//显示方式 字典 display_mode
  showtime:null,//显示时间默认10s
})
const boardList = ref<any>([])
// 获取详情
const getDetailApi = async()=>{
  const params = {
    params:{
      parentId:props.itemCon.publishedTemplateInfo.id
    }
  }
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplatePublishRest.list.request(params)
  if(res.success){
    await setObj(res.result.list)
  }
}
async function setObj(list:any){
   for(let i=0;i<list.length;i++){
      const item = list[i]
      if(item?.content){
        const paramsValue =JSON.parse(item.paramsValue)
        const list = paramsValue.slice(0,-2)
        const afterList = paramsValue.slice(-2)//最后两个参数是显示方式和显示时间
        boardForm.value.showtype = afterList[0]
        boardForm.value.showtime = afterList[1]

        const content = JSON.parse(item.content)
        const listContent = content.materialTxt.split('\\')
        const fsStrings = listContent.filter(item => typeof item === 'string' && item.startsWith('F'))
        const TColor = listContent.filter(item => typeof item === 'string' && item.startsWith('T'))
        const obj:any = {
          id:item.id,
          code:item.code*1,//命令内容
          commandType:item.businessType,//命令类型
          // content:JSON.parse(item.content),
          // content:item.content,
          content:item,
          textObj:{
            textSize:fsStrings[0].slice(2,fsStrings[0].length),
            textFont:setFontSize(fsStrings[0][1]),
            textColor:strToRgba(TColor[0].slice(1))
          }
        }
        await getParamsList(obj,obj.code)
        await setImg(list,obj)
        boardList.value.push(obj)
        console.log(boardList.value,'boardList.value')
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
  if (str.length !== 12) return
  // if (str.length !== 12) throw new Error('字符串长度应为12');
  const r = parseInt(str.slice(0, 3), 10);
  const g = parseInt(str.slice(3, 6), 10);
  const b = parseInt(str.slice(6, 9), 10);
  // const a = parseInt(str.slice(9, 12), 10) / 255;
  // , ${a}
  return `rgba(${r}, ${g}, ${b})`;
}
async function setImg(list:any[],obj:any){
  for(let i=0;i<list.length;i++){
   const item = list[i]
   const index = i
   obj[`parameter${index}`] = item
   await getOneParamsApiece([item],index,obj)
  }
}
// 获取单个参数下拉 获取图片
async function getOneParamsApiece(list:any[],index:number,obj:any){
  if(!list.length) return
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplatePicRest.getPics.request(list)
  if(res&&res.success){
    obj['fileName'+index] = `${app.fileUrl}img/${res.result[0]?.name}` 
  }
}
//获取参数列表 传命令内容id
async function getParamsList(obj:any,code:any){
  const params = {
    params:{
      controlCommandTemplateId:code,
    }
  }
  const api = await proxy.$api()
  const res = await api.api.opCtrlcmdTemplateParamRest.list.request(params)
  if(res.success){
    const list = res.result.list.slice(0,-2)//除去最后两个参数 显示方式 显示时间的参数
    // list.sort((a, b) => {
    //   if (a.type === 'num' && b.type !== 'num') {
    //     return -1; // a排到前面
    //   } else if (a.type !== 'num' && b.type === 'num') {
    //     return 1;  // b排到前面
    //   }
    //   return 0; // 保持原有顺序
    // });
    obj.parameterScopeList = list
  }
}
onMounted(()=>{
  getDetailApi()
})
</script>

<style scoped lang="scss">
.display-content-wrap{
  position:absolute;
  z-index: 999;
  // transform: rotate(180deg);
  border:1px solid red;
  .display-content{
    cursor: pointer;
    position:absolute;
    z-index: 999;
    background: red;
    color:#fff
  }
}
</style>
