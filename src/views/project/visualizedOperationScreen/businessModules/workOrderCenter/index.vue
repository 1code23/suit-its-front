<template>
  <!-- 工单详情和维修工单详情弹窗 根据父传参决定显示哪些内容 -->
  <div class="detail-dialog-wrapper">
    <el-dialog
      v-model="dialogVisible"
      :title="title"
      :before-close="handleClose"
    >
      <div v-if="infoData.infoTitle" class="top-title">
        {{ infoData.infoTitle }}
      </div>
      <div class="content-wrapper">
        <div
          class="section"
          v-for="(section, index) in infoData.sections"
          :key="index"
        >
          <div class="section-header">{{ section.header }}</div>
          <div
            class="section-desc"
            v-if="!['img', 'click'].includes(section.type)"
          >
            {{ section.desc }}
          </div>
          <div class="section-desc" v-if="section.type === 'img'">
            <!-- <el-icon color="#409efc"><PictureFilled /></el-icon> -->
            <MediaComponent v-if="section.img" :mediaItems="section.img.split(',')"></MediaComponent>
          </div>
          <div class="section-desc" v-if="section.type === 'click'">
            <span @click="handleClick" class="click-span">{{ section.desc }}</span>
          </div>
        </div>
      </div>
      <!-- 底部维修信息 -->
      <div v-if="infoData.repairName" class="top-title">
        {{ infoData.repairName }}
      </div>
      <div class="content-wrapper">
        <div
          class="section"
          v-for="(section, index) in infoData.repairData"
          :key="index"
        >
          <div class="section-header">{{ section.header }}</div>
          <div
            class="section-desc"
            v-if="!['img', 'click'].includes(section.type)"
          >
            {{ section.desc }}
          </div>
          <div class="section-desc" v-if="section.type === 'img'">
            <!-- <img :src="section.img" alt=""> -->
            <!-- <el-icon color="#409efc"><PictureFilled /></el-icon> -->
            <MediaComponent v-if="section.img" :mediaItems="section.img.split(',')"></MediaComponent>
          </div>
          <div class="section-desc" v-if="section.type === 'click'">
            <span @click="handleClick" class="click-span">{{ section.desc }}</span>
          </div>
        </div>
      </div>
      <!-- 底部过程 -->
      <div v-if="infoData.processName">
        <div class="process-header">{{ infoData.processName }}</div>
        <div>
          <el-steps style="max-width: 600px" active="4" align-center>
            <el-step title="" description="Some description"  v-for="(procItem, index) in infoData.steps" :key="index">
                 <template #icon>
                  <div class="iconClass"></div>
                 </template>
                <template #description>
                <div class="descBox">
                   <div>{{procItem.title}}</div>
                    <div>{{procItem.time}}</div>
                    <div>{{procItem.name}}</div>
                    <div v-if="procItem.descriptions.length>0" class="descBetailBox">
                        <div v-for="(descItem, index) in procItem.descriptions" :key="index">
                        <div>{{descItem.title}}</div>
                        <div>{{descItem.desc}}</div>
                        <div v-if="descItem.imgs.length>0" class="imgBox">
                            <el-icon color="#409efc"><PictureFilled /></el-icon>
                            <!-- <img v-for="(imgItem, index) in descItem.imgs" :key="index" :src="imgItem" alt="">   -->
                        </div>
                        </div>
                    </div>
                </div>
                </template>
            </el-step>
          </el-steps>
        </div>
      </div>

      <template #footer v-if="showBottomBtn">
        <span class="dialog-footer">
          <span class="dialog-footer-btn" @click="fillBox"
            >维修填报</span
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
import MediaComponent from '@/components/MediaComponent/index.vue';
import { type } from 'os';
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  showBottomBtn: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    required: true,
    default: ''
  },
  infoData: {
    type: Object,
    default: () => ({
      infoTitle:'',
      sections:[
        {header: '',desc: '',type: 'img',img: ''},//type:img/click也可以为空
      ],
      processName:'',
      steps:[
        {
            title: '',
            time: '',
            name: '',
            descriptions: [
              {
                title: '',
                desc: '',
                imgs: []
              }
            ]
        }
      ],
      repairName: '维修信息',
      repairData:[]
    })
  }
});
const emit = defineEmits(['update:dialogVisible','fillSubmit']);
const dialogVisible = computed({
  get: () => props.dialogVisible,
  set: value => emit('update:dialogVisible', value)
});

const submitBox = () => {
  dialogVisible.value = false;
};
const options = Array.from({ length: 10000 }).map((_, idx) => ({
  value: `${idx + 1}`,
  label: `${idx + 1}`
}));
const handleClose = () => {
  dialogVisible.value = false;
};
const handleClick = () => {
  console.log('click');
};
const fillBox = () => {
  emit('fillSubmit');
};
// 定义 infoData 数据
// const infoData = ref({
//   infoTitle: '救援信息',
//   sections: [
//     { header: '工单类型', desc: '牵引工单' },
//     { header: '工作人员', desc: '张三' },
//     { header: '工作车辆', desc: '沪A 23456' },
//     { header: '创建时间', desc: '2024-06-30 00:00:00' },
//     { header: '结束时间', desc: '2024-07-30 00:00:00' },
//     { header: '救援状态', desc: '前往现场' },
//     { header: '突发事件', desc: '06300001' },
//     {
//       header: '过程图片',
//       desc: '',
//       type: 'img',
//       img: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
//     }
//   ],
//   processName: '救援过程',
//   steps: [
//     {
//       title: '发起工单',
//       time: '01:00:00',
//       name: '张三',
//       descriptions: []
//     },
//     {
//       title: '接单',
//       time: '01:00:00',
//       name: '张三',
//        descriptions: [
//         {
//          title:'车牌号',
//          desc:'沪A 23456',
//          imgs:[]
//         }
//        ]
//     },
//     {
//       title: '到达现场',
//       time: '01:00:00',
//       name: '张三',
//       descriptions: [
//         {
//          title:'现场图片',
//          desc:'',
//          imgs:['https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg']
//         }
//        ]
//     },
//     {
//       title: '处置结束',
//       time: '01:00:00',
//       name: '张三',
//       descriptions: [
//         {
//          title:'救援过程描述',
//          desc:'救援过程描述，救援过程描述',
//          imgs:['https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg']
//         }
//        ]
//     }
//   ],
// });
</script>
<style lang="scss" scoped>
.detail-dialog-wrapper {
  :deep(.el-dialog) {
    width: 920px !important;
    background: #fff !important;
    .el-dialog__header {
      padding: 13px 30px 13px 30px !important;
      background: #fafafa;
      .el-dialog__headerbtn {
        top: 16px;
      }
    }
    .el-dialog__body {
      padding: 0 30px 30px 30px !important;
    //   max-height: max-content;
      overflow-y: auto;
    }
    .el-dialog__footer {
      padding: 10px 30px !important;
    }
  }
  .dialog-content {
    width: 100%;
    height: 100%;
  }

  .content-wrapper {
    display: flex;
    justify-content: space-between;
    padding: 30px 0 31px 0;
    flex-wrap: wrap;
  }
  .section-header {
    font-size: 12px;
    font-weight: 400;
    color: #8c8c8c;
    text-align: left;
  }
  .section-desc {
    font-size: 12px;
    font-weight: 400;
    color: #262626;
    text-align: left;
    margin: 8px 0 0px 0;
  }
.click-span{
    cursor: pointer;
    color: #409efc;
}
  .section {
    width: 45%;
    margin-bottom: 20px; // 添加间距以避免内容紧贴在一起
  }
  .top-title {
    margin-top: 30px;
    margin-bottom: -10px;
    font-size: 12px;
    font-weight: 700;
    color: #262626;
  }
  .process-header {
    margin-bottom: 28px;
    color: #8c8c8c;
    font-size: 12px;
    font-weight: 400;
  }
  .iconClass{
    width: 15px;
    height: 15px;
    border-radius: 50%;
    border: 2px solid #409efc;
  }
  :deep .el-step__icon.is-icon {
    width: 15px;
  }
  .descBox{
    display: flex;
    flex-direction: column;
    font-size: 12px;
    color: #262626;
    font-weight: 400;
    margin-top: 15px;
    // justify-content: center;
    .descBetailBox{
        display: flex;
        flex-direction: column;
        align-items: center;
        font-size: 12px;
        color: #262626;
        max-width: 150px;
        background: linear-gradient(133deg,#f2f7ff 6%, #e4effd 68%, #e1f6fc 97%);
        border-radius: 4px;
        box-shadow: 0px 3px 6px 0px rgba(0,0,0,0.16);
        padding: 12px;
    }
  }
  .dialog-footer-btn {
    margin-bottom: 10px;
    background: #4f7aff;
    border-radius: 2px;
    color: #ffffff;
    font-size: 12px;
    padding: 7px;
    display: inline-block;
    cursor: pointer;
  }
}
</style>
