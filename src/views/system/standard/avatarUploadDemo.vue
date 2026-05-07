<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2023-04-10 10:14:40
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2025-05-08 10:10:44
 * @FilePath: \suit-its-front\src\views\system\standard\avatarUploadDemo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <h3 id="5">Card头像上传</h3>
    <div class="button-card">
      <div class="button-card-button-area">
        <el-button
          @click="avatarUploadDemoVisible = true"
          type="primary"
          class="standard"
          >头像上传</el-button
        >
      </div>
      <div class="button-card-text-area">带有头像上传组件的弹框</div>
    </div>

    <!-- 头像上传 -->
    <ImageCropper
      :width="300"
      :height="300"
      url="/rest/user/uploadPhoto"
      @close="avatarUploadDemoVisible = false"
      @crop-upload-success="cropSuccess"
      field="attach"
      :key="imagecropperKey"
      v-show="avatarUploadDemoVisible"
    />
  </div>
</template>
  <script lang="ts">
export default {
  name: 'avatarUploadDemo'
};
</script>
  <script setup lang="ts">
import { reactive, toRefs } from 'vue';
import useStore from '@/store';
const { user } = useStore();
const state = reactive({
  avatarUploadDemoVisible: false,
  cropSuccess: {} as any,
  imagecropperKey: 0
});
const { cropSuccess, avatarUploadDemoVisible, imagecropperKey } = toRefs(state);
state.cropSuccess = (res: any) => {
  state.avatarUploadDemoVisible = false;
  state.imagecropperKey = imagecropperKey.value + 1;
  user.getUserInfo();
};
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.standard {
  width: auto !important;
  margin: 10px 20px;
  background: var(--el-color-primary);
  box-shadow: 0px 2px 3px 1px var(--box-shadow-button);
}
.button-card {
  width: calc((100% - 20px)/2);
  border-radius: 4px;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  display: inline-block;
  margin-bottom: 2%;
}
.button-card-button-area {
  border-bottom: 1px solid var(--el-border-color-lighter);
  padding: 30px 20px;
}
.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;
}
</style>