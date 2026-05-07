<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-04-28 09:46:44
 * @Description: 
 * @FilePath: \suit-its-front\src\components\SelectDict\index.vue
 * @LastEditTime: 2025-05-06 15:41:11
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<!-- 选择器 用于字典字段-->
<template>
  <div class="select-dict" >
    <el-select
      v-if="!isView"
      v-bind="$attrs"
      @change="handleChange"
      v-model="code"
      :placeholder="`请选择${placeText}`"
      :multiple="multiple"
      :collapse-tags="collapseTags"
      :filterable="filterable">
      <template v-for="(item, index) in app.dictMap[dictName]" :key="index">
        <el-option :label="item.name" :value="item.code"></el-option>
      </template>
    </el-select>
    <span v-else>
      {{ getNameByCode(code, dictName) }}
    </span>
  </div>
</template>

<script setup>
  import { ref, watchEffect } from 'vue'
  import { getNameByCode } from '@/utils';
  import useStore from '@/store';
  const { app } = useStore();
  const props = defineProps({
    isView: {
      type: Boolean,
      default: false
    },
    dictName: {
      type: String,
      default: ''
    },
    placeText: {
      type: String,
      default: ''
    },
    currentCode: {
      type: [String, Array],
      default: ''
    },
    // disabled: {
    //   type: Boolean,
    //   default: false
    // },
    multiple: {
      type: Boolean,
      default: false
    },
    collapseTags: {
      type: Boolean,
      default: false
    },
    filterable: {
      type: Boolean,
      default: true
    }
  })
  const emits = defineEmits(['selectChange', 'update:currentCode'])
  const code = ref('')
  watchEffect(() => {
    code.value = props.currentCode
  })

  const handleChange = (val) => {
    emits('update:currentCode', val)
    emits('selectChange', val)
  }
</script>
<style lang='scss' scoped>
.select-dict{
  display: inline-block;
}
</style>
