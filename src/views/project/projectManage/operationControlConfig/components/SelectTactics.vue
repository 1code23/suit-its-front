<template>
  <el-dialog v-model="dialogVisible" :before-close="handleClose" :append-to-body="false" class="select-tactics">
    <template #header>
      <div class="title-content">
        <div class="title">情报板管控预案</div>
        <div @click="currentIndexNav = 0" :class="[currentIndexNav === 0 ? 'active' : '']" class="nav-item">单类设备策略</div>
        <div @click="currentIndexNav = 1" v-if="strategyCategoryId==364" :class="[currentIndexNav === 1 ? 'active' : '']" class="nav-item">多类设备组合包</div>
      </div>
    </template>
    <SingleClass v-show="currentIndexNav === 0" ref="singleClassRef" />
    <MoreClass v-show="currentIndexNav === 1" ref="MoreClassRef"/>
    <!-- <MoreClass v-show="currentIndexNav === 1" ref="MoreClassRef"/> -->
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="save">确定</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref,defineEmits } from 'vue';
import SingleClass from './SingleClass.vue'
import MoreClass from './MoreClass.vue'
import { emit } from 'process';
import { ElMessage } from 'element-plus';
// 定义接收的父组件传递的属性
const props = defineProps({
  strategyCategoryId: {
    type: [String ,Number],
    required: false
  }
})
const emit = defineEmits(['select-tactics']);
const dialogVisible = ref<boolean>(false)
const currentIndexNav = ref<any>(0)

let singleClassRef=ref<any>()
let MoreClassRef=ref<any>()
const save=()=>{
  let data =currentIndexNav.value === 0? singleClassRef.value.getSelectRows() : MoreClassRef.value.getSelectRows()
  if(data.length > 1||data.length === 0){
    ElMessage.error('只能配置一个策略')
    return
  }
  dialogVisible.value = false
  emit('select-tactics', data)
  // let data =singleClassRef.value.getSelectRows()
  // let dataMoreClassRef =MoreClassRef.value.getSelectRows()
  // emit('select-tactics', [...data,...dataMoreClassRef])
}
const checkStrategy=(data:any)=>{
  setTimeout(() => {
  if(currentIndexNav.value === 0){
    singleClassRef.value.CurCheckStrategy(data)
  }else{
    MoreClassRef.value.CurCheckStrategy(data)
  }
  }, 500);
}
const open = () => {
  dialogVisible.value = true
}

const handleClose = (done: () => void) => {
  done()
}

defineExpose({
  open,
  checkStrategy
})
</script>

<style lang="scss">
.select-tactics {
  max-width: 70vw;
  width: 1100px;
  .el-dialog__header {
    height: 50px;
    line-height: 50px;
    background-color: #fafafa;
    padding: 0 16px 0 19px !important;
    display: flex;
    align-items: center;
    justify-content: space-between;
    > button {
      position: static;
    }
  }
  .el-dialog__body {
    background: #fff;
    padding: 0 !important;
  }
  .el-dialog__footer {
    border-top: 1px solid #d9d9d9;
  }
  .el-dialog__footer .dialog-footer .el-button--primary {
    background-color: var(--el-button-bg-color) !important;
    &:hover {
      background-color: var(--el-button-hover-bg-color) !important;
    }
  }
}
</style>
<style scoped lang="scss">
.select-tactics {
  .title-content {
    height: 49px;
    display: flex;
    align-items: center;
    line-height: 49px;
    .title {
      margin: 0 30px 0 20px;
      font-size: 14px;
      font-weight: 700;
      color: #262626;
    }
    .nav-item {
      margin: 0 30px 0 20px;
      font-size: 14px;
      font-weight: 400;
      color: #8c8c8c;
      cursor: pointer;
      &.active {
        cursor: initial;
        color: #4f7aff;
        position: relative;
        &::after {
          content: "";
          position: absolute;
          bottom: 12px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #4f7aff;
        }
      }
    }
  }
}
</style>
