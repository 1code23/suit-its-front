<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2022-12-01 10:27:08
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-03-08 15:41:00
 * @FilePath: \suit-admin\src\components\LangSelect\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-dropdown class="lang-select" trigger="click" 
  popper-class="dropMenuFloat" 
  @command="handleSetLanguage">
    <div class="lang-select__icon">
      <svg-icon icon-class="zitidaxiao" style="color: var(--el-text-color-base);"/>
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item :disabled="language === 'zh-cn'" command="zh-cn">
          中文
        </el-dropdown-item>
        <el-dropdown-item :disabled="language === 'en'" command="en">
          English
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import useStore from '@/store';
import { useI18n } from 'vue-i18n';
import { ElMessage } from 'element-plus';

const { app } = useStore();
const language = computed(() => app.language);

const { locale } = useI18n();

function handleSetLanguage(lang: string) {
  locale.value = lang;
  app.setLanguage(lang);
  if (lang == 'en') {
    ElMessage.success('Switch Language Successful!');
  } else {
    ElMessage.success('切换语言成功！');
  }
}
</script>

<style lang="scss" scoped>
.lang-select__icon {
  line-height: 70px;
}
</style>
