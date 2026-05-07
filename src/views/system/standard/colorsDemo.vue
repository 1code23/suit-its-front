<template>
  <div class="app-container">
    <h3 id="1">1.颜色使用</h3>
    <h4 style="font-weight: bold;">基础颜色使用</h4>
    <h4 class="title">主要用色</h4>
    <div
      v-for="item in colorList.mainColorList"
      :key="item.code"
      style="
        width: 200px;
        display: inline-flex;
        margin-right: 17px;
        margin-bottom: 20px;
      "
    >
      <div
        style="border-radius: 5px; width: 54px; height: 54px; float: left"
        :style="{ background: item.code }"
      />
      <div style="float: right; margin-left: 10px">
        <div style="color: var(--el-text-color-primary)">{{ item.code }}</div>
        <div class="descripDiv">{{ item.describe }}</div>
      </div>
    </div>
    <h4 class="title">文字用色</h4>
    <div class="fatherBox">
      <div
      v-for="item in colorList.textColorList"
      :key="item.code"
      class="itemBox"
    >
      <div style="display: inline-flex;">
        <div
        style="border-radius: 5px; width: 54px; height: 54px;float: left"
        :style="{ background: item.code }"
        />
        <div style="float: right; margin-left: 10px">
        <div style="color: var(--el-text-color-primary)">{{ item.code }}</div>
        <div class="descripDiv">{{ item.describe }}</div>
      </div>
      </div>  

      <div style="width: 212px;height: 100px; padding-left:12px;display: flex; align-items: center;border: 1px solid var(--el-border-color-lighter);margin-top:10px;">
        <img :src="item.imgUrl" alt="" style="max-width: 185px;"> 
      </div>
    </div>
    </div>
    
    <h4 class="title">辅助用色</h4>
    <div class="fatherBox">
      <div
      v-for="item in colorList.assistColorList"
      :key="item.code"
      class="itemBox"
    >
      <div style="display: inline-flex;">
        <div
        style="border-radius: 5px; width: 54px; height: 54px; float: left"
        :style="{ background: item.code }"
      />
      <div style="float: right; margin-left: 14px">
        <div style="color: var(--el-text-color-primary)">{{ item.code }}</div>
        <div class="descripDiv" style="max-width: 128px;height: 42px;">{{ item.describe }}</div>
      </div>
      
      </div> 
      <div v-if="item.describe!=='列表图标色'" style="width: 200px;height: 6.65px; margin-top: 26px;
      " :style="{backgroundColor : item.code}">
      </div>

      <div v-else style="width: 200px;height: 14px;margin-top: 20px;padding-left: 38px;">
        <img :src="item.imgUrl" alt="" style="max-width: 88px;"> 
      </div>

    </div>
    </div>
    <h4 class="title">标签用色</h4>
    <div
      v-for="item in colorList.tagColorList"
      :key="item.code"
      style="
        width: 200px;
        display: inline-flex;
        margin-right: 17px;
        margin-bottom: 20px;
      "
    >
      <div
        style="border-radius: 5px; width:54px; height: 54px; float: left"
        :style="{ background: item.code }"
      />
      <div style="float: right; margin-left: 10px">
        <div style="color: var(--el-text-color-primary)">{{ item.code }}</div>
        <div class="descripDiv">{{ item.describe }}</div>
      </div>
    </div>
    <h4 class="title">色阶</h4>
    <div
      v-for="item in colorList.tagColorList"
      :key="item.code"
      style="display: inline-block; margin-right: 87px; margin-bottom: 20px"
    >
      <div
        v-for="i in scaleList"
        :key="i"
        style="display: block; width: 130px; height: 40px"
        :style="{ background: item.code, opacity: i }"
      ></div>
      <br />
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'colorDemo'
};
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs } from 'vue';
import color0 from '@/assets/img/color0.png';
import color1 from '@/assets/img/color1.png';
import color2 from '@/assets/img/color2.png';
import color3 from '@/assets/img/color3.png';
import color4 from '@/assets/img/color4.png';

const state = reactive({
  scaleList: [1, 0.8, 0.6, 0.4, 0.2],
  colorList: {
    mainColorList: [
      {
        code: '#1890FF',
        describe: '界面主色调'
      }
    ],
    textColorList: [
      {
        code: '#000000',
        describe: '标题及主要内容',
        imgUrl : color0
      },
      {
        code: '#333333',
        describe: '重点文字用色',
        imgUrl : color1
      },
      {
        code: '#555555',
        describe: '输入框及次要文字',
        imgUrl : color1
      },
      {
        code: '#999999',
        describe: '辅助文字用色',
        imgUrl : color1
      },
      {
        code: '#8AA3CC',
        describe: '特殊文字用色',
        imgUrl : color2
      },
      {
        code: '#004A9C',
        describe: '文字可点击颜色',
        imgUrl : color3
      }
    ],
    assistColorList: [
      {
        code: '#D9D9D9',
        describe: '弹出边框用色'
      },
      {
        code: '#EEF2F7',
        describe: '按钮/输入框/面板背景用色'
      },
      {
        code: '#8A969C',
        describe: '列表图标色',
        imgUrl : color4
      },
      {
        code: '#EFF0F2',
        describe: '分割线、按钮边框'
      },
      {
        code: '#D6E6FF',
        describe: '鼠标悬浮颜色'
      },
      {
        code: '#F5F8FF',
        describe: '列表斑马线背景用色'
      }
    ],
    tagColorList: [
      {
        code: '#1890FF',
        describe: '常用标签色'
      },
      {
        code: '#0ACF97',
        describe: '常用标签色'
      },
      {
        code: '#FFA200',
        describe: '常用标签色'
      },
      {
        code: '#FF5858',
        describe: '常用标签色'
      },
      {
        code: '#61BD68',
        describe: '常用标签色'
      }
    ]
  }
});

const { scaleList, colorList } = toRefs(state);

onMounted(() => {});
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.fatherBox .itemBox:last-of-type {
  margin-right: 0 !important;
}
.itemBox{
  width: 200px;
  display: inline-flex;
  flex-direction: column;
  margin-right: 17px;
  margin-bottom: 20px;
}

.title {
  color: var(--el-text-color-primary);
  margin-bottom: 10px;
}

.descripDiv {
  color: var(--el-text-color-placeholder);
}

</style>