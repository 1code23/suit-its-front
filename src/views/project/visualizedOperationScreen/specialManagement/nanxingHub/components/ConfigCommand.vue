<template>
  <el-dialog v-model="localDialogVisible"  width="50%" :show-close="false" draggable>
    <template #header="{ close, titleId, }">
      <div class="disfr jsb">
        <div :id="titleId" class="disfr ac"><img src="https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg" alt="" class="mr10 headimg">{{title}}</div>
        <div class="disfr ac"><div class="mr10 rightBtn" @click="rightBtnClick">{{rightBtnText}}</div><el-icon @click="close"><Close /></el-icon></div>
      </div>
    </template>
    <!-- 基础信息展示 -->
    <div v-for="(item, index) in props.data" :key="index">
      <div class="titleClass">{{ item.category }}</div>
      <div v-if="item.type === 'info'">
        <div v-for="(infoItem, infoIndex) in item.info" :key="infoIndex">
          <div v-if="infoItem.type === 'img'" class="disfr ac itemClass">
            <div class="labelClass">{{ infoItem.key }}：</div><img class="medioClass" v-for="(image, imgIndex) in infoItem.value" :key="imgIndex" :src="image" alt="Alarm Image" style="max-width: 100%; height: auto; margin-bottom: 10px;">
          </div>
          <div v-else-if="infoItem.type === 'video'"  class="disfr ac itemClass">
           <div class="labelClass">{{ infoItem.key }}：</div><video class="videoClass" v-for="(video, vidIndex) in infoItem.value" :key="vidIndex" :src="video" controls style="width: 100%; margin-bottom: 10px;"></video>
          </div>
          <div v-else class="disfr ac itemClass">
            <div class="labelClass">{{ infoItem.key }}：</div>{{ infoItem.value }}
          </div>
        </div>
      </div>
      <div v-if="item.type === 'select'" class="disfr ac">
        <div class="labelClass">{{ item.key }}：</div>
        <el-radio-group v-model="disposalResult" @change="handleDisposalChange">
          <el-radio v-for="(option, optionIndex) in item.options" :key="optionIndex" :label="option.value">
            {{ option.label }}
          </el-radio>
        </el-radio-group>
      </div>
    </div>
    
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close">取消</el-button>
        <el-button v-if="props.showConfirm" type="primary" @click="confirm">确认</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { ElMessage } from 'element-plus';

// 定义 props
const props = defineProps<{
  dialogTableVisible: boolean;
  title: string;
  rightBtnText: string;
  showConfirm: boolean;
  data: Array<{
    category: string;
    type: string;
    info?: Array<{ type: string; key: string; value: string | string[] }>;
    options?: Array<{ value: string; label: string }>;
  }>;
}>();

// 定义 emits
const emit = defineEmits(['closeDialog', 'confirmDisposal']);

// 使用本地变量来控制 dialog 的显示
const localDialogVisible = ref(props.dialogTableVisible);

// 监听 props 中的 dialogTableVisible 变化
watch(
  () => props.dialogTableVisible,
  (newVal) => {
    localDialogVisible.value = newVal;
  }
);

const disposalResult = ref('');

const handleDisposalChange = (value: string) => {
  // 可以在这里处理单选按钮的选择事件
  console.log('处置结果:', value);
};

const close = () => {
  // localDialogVisible.value = false;
  emit('closeDialog');
};
const rightBtnClick = () => {
  // localDialogVisible.value = false;
 console.log(2222);
};

const confirm = () => {
  // localDialogVisible.value = false;
  emit('confirmDisposal', disposalResult.value);
};
</script>

<style lang="scss">
// 可以在这里添加自定义样式
.text-key {
  color: #000000; // 黑色表示文字信息的键
}

.text-info {
  color: #000000; // 黑色表示文字信息的值
}

.image-key {
  color: #1890ff; // 蓝色表示图片信息的键
}

.image-info {
  color: #1890ff; // 蓝色表示图片信息的值
}

.video-key {
  color: #fa541c; // 红色表示视频信息的键
}

.video-info {
  color: #fa541c; // 红色表示视频信息的值
}
.itemClass{
  margin-bottom: 10px;
}
.titleClass{
  color: #262626;
  font-size: 12px;font-weight: 700;
  margin-bottom: 12px;
}
.medioClass{
  width: 150px;
  height: 150px;
  margin-right: 12px;
}
.videoClass{
width: 150px;
  height: 150px;
  margin-right: 12px;
  margin-left: 10px;
}
.labelClass{
font-weight: 400;
color: #262626;
font-size: 12px;
margin-right: 12px;
// text-align: right;
width: 80px;
}
.mr10{
  margin-right: 10px;
}
.headimg{
  width: 20px;
  height: 20px;
}
.rightBtn{
// height: 22px;
background: #1e6ace;
border-radius: 5px;
color: #fff;
padding: 5px 12px;
font-size: 12px;
}
.pointer {
  cursor: pointer;
}
.disfr {
  display: flex;
}
.fc {
  display: flex;
  flex-direction: column;
}
.jc {
  justify-content: center;
}
.ac {
  align-items: center;
}
.afd {
  align-items: flex-end;
}
.jsb {
  justify-content: space-between;
}
.jfd {
  justify-content: flex-end;
}
</style>
