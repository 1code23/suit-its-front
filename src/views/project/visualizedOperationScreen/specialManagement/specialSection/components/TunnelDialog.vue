<template>
  <div v-if="dialogVisible" :style="dialogStyle" class="video-alarm-dialog">
   <div class="my-header">
      <div class="my-header-left">
        <!-- <el-icon color="#ffffff" size="20"><Tickets /></el-icon> -->
        <img :src="operationPerson" alt="" srcset="" style="background:#fff">
        <span class="dialog-title">{{ dialogInfo.name }}</span>
      </div>
      <div class="my-header-right">
        <el-icon
          @click="closeDialog(false)"
          color="#ffffff"
          size="24"
          class="el-icon--left"
          ><Close
        /></el-icon>
      </div>
    </div>
    <!-- 展示父组件传过来的键和值 -->
   <div style="margin:20px">
     <div v-for="(value, key) in dialogInfo.infoData" :key="key" style="margin-bottom: 8px;">
      <div class="disfr ac jsb">
        <div class="disfr ac">
        <div class="w80px"><span v-if="key">{{ key }}:</span></div>
        <span class="colorBlue">{{ value }}</span>
      </div>
      <div v-if="key=='路段类型'"><el-button type="primary" @click="lookVideoBtn(dialogInfo)">视频监控</el-button></div>
      </div>
    </div>
   </div>
 <!-- 循环展示item -->
     <div class="itembox">
      <div v-for="(itemPair, index) in chunkedData" :key="index" class="item-pair">
        <div class="item" v-for="(item, itemIndex) in itemPair" :key="itemIndex">
          <!-- <div class="item-top" style="background: #deebfe; border-radius: 7px; display: flex; justify-content: center; align-items: flex-start;padding: 7px; 0">
            <span class="value">{{ item.bottomLeftText }}</span>
            <el-tooltip :content="item.bottomLeftText" placement="top">
              <el-icon color="#4f7aff"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div> -->
          <div class="item-bottom" :style="{ backgroundColor: item.backgroundColor,borderLeft:item.borderCorder }">
            <div class="bottom-left" style="display: flex; align-items: center;" v-if="false">
              <img :src="item.topLeftImg" alt="Top Left Image" class="top-left-img" />
              <!-- <span class="bottom-left-text" :style="{ color: item.textColor }">{{ item.value }}</span> -->
            </div>
            <div style="font-size: 14px;" class="rightBox">
              <!-- 这里可以放置右侧的文字内容 -->
              <div class="value">{{ item.bottomLeftText }}</div>
              <span class="bottom-left-text" :style="{ color: item.textColor }">{{ item.value }}{{ item.unit }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import operationPerson from '@/assets/images/project/visualizedOperationScreen/operation-person.png';
import { Tickets } from '@element-plus/icons-vue';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import useStore from '@/store';
const WORK_STATUS = {
  '0': { color: '#15af15', label: '空闲中' },
  '1': { color: '#ff0000', label: '工作中' }
};
const props = defineProps({
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true
  }
});
// 将data数组每两个元素分成一组
const chunkedData = computed(() => {
  console.log(props.dialogInfo.chunkedData,props.dialogInfo,'参数参数');
  return props.dialogInfo.chunkedData.reduce((result, item, index) => {
    const chunkIndex = Math.floor(index / 2);
    if (!result[chunkIndex]) {
      result[chunkIndex] = [];
    }
    result[chunkIndex].push(item);
    return result;
  }, []);
});
onMounted(() => {});
//根据字典code获取字典值
const getDictName = (value, dict) => {
  return value ? app.dictMap[dict].find(item => item.code == value)?.name : '';
};
//根据code返回name
const getNameByCode = (val, dictType) => {
  if (!val) return;
  const findObj = app.dictMap[dictType].find(item => {
    return item.code == val;
  });
  return findObj?findObj.name:val;
};
//故障缺陷弹框展示
const dialogVisible = ref<boolean>(true);
const handleSearch = () => {};
const emit = defineEmits(['closeDialog','videoBtn']);
const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog', { type: 'close', isRefresh: isRefresh });
};
const lookVideoBtn=(item:any)=>{
   emit('videoBtn', item);
}
</script>
  <style scoped lang="scss">
.video-alarm-dialog {
  width: 444px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  background-color: white;
  .staff-head {
    display: flex;
    justify-content: space-between;
    .staff-head-info {
      background: #fafbff;
      width: 97%;
      padding: 10px;
      margin-left: 5px;
      div{
        margin-bottom: 8px;
      }
    }
  }
  .staff-title {
    font-weight: bold;
    margin: 5px 0;
  }
  .staff-bottom {
    background: #fafbff;
    width: 100%;
    padding: 10px;
    > :nth-child(1) {
      padding-bottom: 5px;
    }
    > :nth-child(2) {
      padding-bottom: 5px;
    }
    > :nth-child(3) {
      padding-bottom: 5px;
    }
    > :nth-child(4) {
      padding-bottom: 5px;
    }
  }
  .my-header {
    height: 40px;
    width: 100%;
    line-height: 40px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding-left: 26px;
    background: #4f7aff;
    border-radius: 4px 4px 0px 0px;
    .dialog-title {
      font-size: 16px;
      color: #ffffff;
      margin-left: 4px;
      line-height: 1px;
    }
    .el-icon--left {
      cursor: pointer;
    }
    .my-header-left {
      display: flex;
      align-items: center;
    }
    .my-header-right {
      display: flex;
      align-items: center;
    }
    .tag-box {
      background: #1e6ace;
      border-radius: 5px;
      color: #ffffff;
      font-size: 12px;
      width: 70px;
      height: 22px;
      line-height: 22px;
      text-align: center;
      margin-right: 10px;
    }
  }
}
.form-content {
  min-height: 200px !important;
  overflow-y: auto;
  padding: 0px 20px;
  font-size: 14px;
  .content-title {
    margin: 10px 0px 5px 0px;
  }
  .center-cont {
    padding: 20px 0 0 0;
  }
  .search-com {
    width: 100%;
    .search-input-wrapper {
      margin-top: 16px;
      display: flex;
      justify-content: flex-start;
      gap: 10px;
    }
    .search-button {
      background: #4f7aff;
      color: #fff;
      width: 48px;
      padding: 0;
      border-top-left-radius: 0px;
      border-bottom-left-radius: 0px;
      :deep(.el-icon) {
        font-size: 20px;
      }
    }
    :deep(.el-icon.el-table--default .cell) {
      padding: 0 5px;
    }
    :deep(.el-table__empty-block) {
      min-height: 150px;
    }
    .other-button {
      background: #4f7aff;
      color: #fff;
      width: 48px;
      height: 32px;
      border-radius: 4px;
      margin-left: 8px;
      outline: none;
      border: none;
    }
    .horizontal-line {
      height: 1px;
      background: #bfbfbf;
      margin-top: 16px;
      margin-bottom: 14px;
    }
  }
}
.disfrAcJsb {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap; /* 允许换行 */
  width: 100%; /* 确保容器宽度为100% */
}

.disfrAcJsb > div {
  flex: 1; /* 使右侧 div 占据剩余空间 */
  min-width: 0; /* 允许内容在超出时换行 */
}

.disfrAcJsb span {
  white-space: normal; /* 允许文本换行 */
  overflow-wrap: break-word; /* 在单词边界处换行 */
}
.colorBlue {
  color: #1e6ace;
}

.item-pair {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}
.item {
  background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
  border-radius: 6px;
  box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
  color: #262626;
  font-size: 12px;
  // padding: 10px;
  width: 201px;
  // flex: 1;
  margin-right: 8px;
  &:last-child {
    margin-right: 0;
  }
}

.item-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.item-top-left {
  display: flex;
  align-items: center;
  justify-content: center;
}

.top-left-img {
  width: 40px;
  height: 40px;
  margin-right: 8px;
}



.value {
  color: #595959;
  margin-bottom: 8px;
  font-size: 16px;
}

.bottom-left-text {
  // margin-right: 10px;
}

.disfr {
  display: flex;
}

.ac {
  align-items: center;
}

.jsb {
  justify-content: space-between;
}
.fld{
  flex-direction: column;
}
.w80px {
  width: 80px;
}

.itembox{
    margin: 30px 0;
    padding: 0 20px;
    box-sizing: border-box;
    .item-bottom{
      border-radius: 4px;
       display: flex;
       justify-content: center;
       align-items: center;
      padding: 15px;
    }
}
.rightBox{
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
