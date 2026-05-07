<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-07-09 11:24:23
 * @Description:
 * @FilePath: \suit-its-front-yangxin\src\components\PopComWrap\CommandPlate\Components\CommandImg\index.vue
 * @LastEditTime: 2025-07-15 14:57:04
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
  <div class="command-img-con-item">
    <div class="form_item">
      <el-row v-show="!isView">
        <el-col :span="6">
          <el-form-item label="显示方式:" required>
            <el-select v-model="boardForm.showtype" placeholder="请选择">
              <el-option
                v-for="(item, index) in displayMethodEnums"
                :key="index"
                :label="item.name"
                :value="item.code"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="显示时间:" required>
            <el-select
              v-model="boardForm.showtime"
              placeholder="请选择"
              @change="showtimeChange"
            >
              <el-option
                v-for="(item, index) in 100"
                :key="index"
                :label="item + '秒'"
                :value="item"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="效果预览：">
        <effectDisplay
          v-if="boardList.length>0"
          :effect-show="effectShow"
          :board-list="boardList"
          :board-form="boardForm">
        </effectDisplay>
        <div v-else>
          暂无数据
        </div>
      </el-form-item>
    </div>
  </div>
</template>

<script setup lang="ts">
import useStore from '@/store';
const {app} = useStore()
const props = defineProps({
  isView:{//是否只是预览
    type:Boolean,
    default:false
  },
  form:{
    type:Object,
    default:()=>{}
  },
  boardList:{
    type:Array,
    default:()=>[]
  }
})

const effectShow = ref(true)
// const effectBoardList = computed(()=>props.boardList)
const boardForm = computed(()=>props.form)
// const displayMethodEnums = ref([
//    "立即显示", "闪烁", "左移出字", "上移出字", "右移出字", "下移出字"
// ])
const displayMethodEnums = ref([])

// rest/instruct/init
// const displayMethodEnums = ref([
//   {
//     cellStyleMap:{},
//     displayMethodEnums:[ "立即显示", "闪烁", "左移出字", "上移出字", "右移出字", "下移出字"],
//     displaystatusEnums:['开','关'],
//     instructTypeEnums:[ "突发事件命令", "宣传标语命令", "施工作业命令", "限速信息命令", "车道指示命令", "交通拥堵命令", "恶劣天气命令", "常态化管控命令", "大交通流命令"]
//   }
// ])
onMounted(()=>{
  displayMethodEnums.value = app.dictMap['display_mode'] //显示方式
})
</script>

<style scoped lang="scss">
.command-img-con-item{
  .form_item{
    padding-bottom: 10px;
    :deep(.el-form-item--default){
      margin-top: 10px;
      margin-left: 10px;
      .el-form-item__content .el-input-number.el-input-number--default,.el-form-item__content .el-select,.el-form-item__content .el-input.el-input--default{
        width: 200px!important;
      }
    }
  }

}
</style>
