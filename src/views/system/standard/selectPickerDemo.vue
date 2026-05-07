<template>
  <div class="app-container">
    <h3 id="9">9.选择框</h3>
    <h4>时间日期选择框</h4>
    <div class="button-card divide">
      <div class="button-card-button-area">
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          size="default"
          :clearable = false
        />
        
      </div>
      <div class="button-card-text-area">时间间隔选择器</div>
    </div>
    <div class="button-card">
      <div class="button-card-button-area">
        <el-date-picker
          v-model="day"
          type="date"
          placeholder="选择日期"
          size="default"
          class="sigleDatePicker"
        />
      </div>
      <div class="button-card-text-area">单个时间间隔选择器</div>
    </div>

    <h4>图片选择框</h4>
    <div class="button-card divide">
      <div class="button-card-button-area">
      <div class="upload">
        <p style="margin-bottom: 10px;">签章图片</p>
        <el-upload
        action="#"
          ref="uploadRef"
          :auto-upload="false"
          :limit="3"
          :on-preview="handlePictureCardPreview"
          multiple
          :file-list="imgList"
          list-type="picture-card"
        >
          <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
        <ShowImg
        :imgUrl="state.dialogImageUrl"
        @close="state.show = false"
        v-show="state.show"/>
      </div>
      </div>
      <div class="button-card-text-area">图片增加减少会影响框的高度</div>
    </div>
    <h4>地址选择框</h4>
    <div class="button-card divide">
      <div class="button-card-button-area">
      <p style="margin-bottom: 12px;font-size: 14px;color: var(--el-text-color-secondary)">地址</p>
      <PositionSelect
        title="带地址选择器的示例弹框"
      />
      </div>
      <div class="button-card-text-area">带有地址选择组件</div>
    </div>
    <h4>穿梭框</h4>
    <div class="button-card divide" style="width: 100%;">
      <div class="button-card-button-area">
        <Transfer :title="['设备位置','已选测点']" :add-tree-data="transferData"></Transfer>
      </div>
      <div class="button-card-text-area">图片增加减少会影响框的高度</div>
    </div>


  </div>
</template>
  <script lang="ts">
export default {
  name: 'selectPickerDemo'
};
</script>
  <script setup lang="ts">
import { onMounted, reactive, toRefs } from 'vue';
import { FilePageResult} from '@/types'
import jsonData from './Data/data.json'

// import transfer0 from '@/assets/img/transfer0.png';
const state = reactive({
  day: '',
  value:[]as any,
  transferData:[] as any,
  treeData : [
  {
  id: 1,
  label: '一级菜单 1',
}
  ]as any,
  dialogImageUrl : '',
  show : false,
  dateRange: [] as any,
  imgList: [] as FilePageResult,
});

state.transferData = jsonData.addModelTreeData
const { day, dateRange,value,treeData ,transferData,imgList} = toRefs(state);
function handlePictureCardPreview(file: any) {
    state.dialogImageUrl = file.url!
    state.show = true
  }

onMounted(() => {});
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;

.divide {
  margin-right:20px;
}
h2, h3 {
  color: var(--el-text-color-primary);
}
h4 {
    font-size: 20px;
    line-height: 50px;
  }
.button-card {
  width: calc((100% - 20px)/2);
  border-radius: 4px;
  background: white;
  border: 1px solid var(--el-border-color-lighter);
  display: inline-block;
  margin-bottom: 2%;
}
.button-card-button-area {
  border-bottom: 1px solid var(--el-border-color-lighter);
  padding: 30px 40px;
}
.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;
}

:deep .el-input__prefix{
  color: var(--el-text-color-placeholder);
  order: 1;
}

// 修改图片预览弹出框
:deep .imgpos{
  img{
    max-width: 800px !important;
  }
}

// 修改日期框
:deep .el-input__wrapper{
  width: 280px;
  padding: 0 12px;
  justify-content: start;
  input{
    height: 32px;
    text-align: center;
    width: 72px !important;
  }
  span{
    flex: 0;
    height: 32px;
    line-height: 32px;
    padding:  0 10px;
    color: var(--el-text-color-placeholder);
  }
  .el-input__icon {
    color: var(--el-text-color-placeholder);
    order: 1;
    margin-left: auto;
  }
  .el-range__close-icon--hidden{
    display: none;
  }
  .el-input__prefix-inner{
    padding-right: 0px;
    i{
      margin-right: 0px;
    }
  }
}

:deep .sigleDatePicker{
  width: 240px;
  .el-input__inner{
    text-align: left !important;
    padding-left: 5px;
  }
}


</style>