<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2023-04-10 10:15:04
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-04-25 14:20:03
 * @FilePath: \suit-admin\src\views\system\standard\iconDemo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
    <div class="app-container">
      <h3 id="6">6.输入框</h3>
      <!-- <h4>按钮尺寸一般为80*32px,高度固定,长度可根据页面情况适当调整。</h4> -->
      <div class="button-card divide">
      <div class="button-card-button-area" style="padding-left:40px;padding-top:30px;">
        <s-form
        :list="form.list"
        v-model="form.data"
        :isEdit="form.isEdit"
        label-width='100px'
        label-position="top"
        requireAsteriskPosition="right"
      />
      </div>
      <div class="button-card-text-area" style="padding:20px 40px;">
        <p>当输入框数量&lt;=6个时用窄边框，当输入框>6个时用宽边框;输入框优先放置在左边。</p>
      </div>
    </div>
    <div class="button-card">
      <div class="button-card-button-area" style="padding-left:40px;padding-top:30px;">
        <s-form
        :list="formText.list"
        v-model="formText.data"
        :isEdit="formText.isEdit"
        label-width="420px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      </div>
      <div class="button-card-text-area" style="padding:20px 40px;">
        <p>多内容输入框高度为420*125PX</p>
      </div>
    </div>
       
    </div>
  </template>
    <script lang="ts">
  export default {
    name: 'inputDemo'
  };
  </script>
  <script setup lang="ts">
  import {ref,reactive,toRefs} from 'vue'
  import { CirclePlus} from '@element-plus/icons-vue'
  const state = reactive({
    value : true,
    formText: {
    list: [
      {
      tag: 'el-input',
      prop: 'remark',
      label: '备注',
      span: 24,
      placeholder: '请输入备注',
      maxlength: '255',
      type: 'textarea',
      rules: [
        { required: true, message: '备注不能为空'}
      ]
    }] as any,
    data: {
      remark:''
    },
    isEdit: true
  },
  form: {
    list: [
      {
      tag: 'el-input',
      prop: 'name',
      label: '用户名',
      span: 24,
      maxlength: "31",
      width : "420px",
      placeholder: '请输入用户名',
      rules: [
        { required: true, message: '用户名不能为空'}
      ]
    }, {
      tag: 'el-input',
      prop: 'password',
      label: '密码',
      span: 24,
      type: 'password',
      maxlength: "31",
      placeholder: '请输入密码',
      rules: [
        { required: true, message: '密码不能为空'}
      ]
    }] as any,
    data: {
      name: '',
      password: ''
    },
    isEdit: true
  },
  })
  const {value,form,formText} = toRefs(state)
  </script>
  <style rel="stylesheet/scss" lang="scss" scoped>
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

.divide {
  margin-right:20px;
}

  </style>