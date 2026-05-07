<template>
  <el-config-provider :locale="locale" :size="size">
    <router-view />
    <PopComWrap :activeDialogComponent='activeDialogComponent' :activeDialogInfo='activeDialogInfo' @closeDialog="ordinaryDialogCloseCallback" @handleRefresh='handleRefreshActiveDialog'></PopComWrap>
  </el-config-provider>
</template>
<script setup lang="ts">
import { computed, onMounted, provide, ref, watch } from 'vue';
import { ElConfigProvider } from 'element-plus';
import PopComWrap from '@/components/PopComWrap/index.vue'
import useStore from '@/store';

// 导入 Element Plus 语言包
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import en from 'element-plus/es/locale/lang/en';
import axios from 'axios';

const { app } = useStore();

const language = computed(() => app.language);
const size: any = computed(() => app.size);

const locale = ref();

// #region 弹框
const activeDialogComponent = ref('')
const activeDialogInfo = ref({})
const notifyVisualizedScreen = (source: any, content?: any) => {
  activeDialogComponent.value = source;
  activeDialogInfo.value = content;
};
provide('notifyVisualizedScreenWrap', notifyVisualizedScreen);
const ordinaryDialogCloseCallback=(callbackData: any) => {
  activeDialogComponent.value = '';
};
// #endregion 弹框
watch(
  language,
  value => {
    locale.value = value == 'en' ? en : zhCn;
  },
  {
    // 初始化立即执行
    immediate: true
  }
);

  onMounted(() => {
    // isAccessible();
  })

  // 判断是否可以访问外网
  function isAccessible() {
    axios.get('https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer', {
      timeout: 30000
    }).then((res) => {
      app.setIsAccessOuterNet(true);
    }).catch((error) => {
      app.setIsAccessOuterNet(false);
    })
  }
</script>
<style>

</style>
