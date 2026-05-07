<template>
  <div class="icon-select">
    <el-input
      v-model="iconName"
      clearable
      placeholder="请输入图标名称"
      @clear="filterIcons"
      @input="filterIcons"
    >
      <template #suffix><i class="el-icon-search el-input__icon" /></template>
    </el-input>
    <div class="icon-select__list">
      <div
        v-for="(item, index) in iconList"
        :key="index"
        @click="selectedIcon(item.fontClass, item)"
      >
        <svg-icon
          color="#999"
          :icon-class="item.fontClass"
          style="height: 30px; width: 16px; margin-right: 5px"
        />
        <span :title="item.name">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import iconJson from '@/iconfont/iconfont.json'

const iconList =  ref<Array<any>>([]);

const iconName = ref('');

const emit = defineEmits(['selected']);

init()
function init() {
  iconJson.glyphs.forEach((item:any) => {
    iconList.value.push({name:item.name,fontClass:item.font_class})
  })
}

function filterIcons() {
  // iconList.value = icons;
  // if (iconName.value) {
  //   iconList.value = icons.filter(item => item.indexOf(iconName.value) !== -1);
  // }
}

function selectedIcon(name: string, item: any) {
  emit('selected', name, item);
  document.body.click();
}

function reset() {
  iconName.value = '';
  // iconList.value = icons;
}

defineExpose({
  iconList,
  reset
});
</script>

<style lang="scss" scoped>
.icon-select {
  width: 100%;
  padding: 10px;

  &__list {
    height: 200px;
    overflow-y: scroll;

    div {
      height: 40px;
      line-height: 40px;
      margin-bottom: -5px;
      cursor: pointer;
      width: 33%;
      float: left;
      .svg-icon {
        height: 40px !important;
      }
    }

    span {
      display: inline-block;
      vertical-align: -0.15em;
      fill: currentColor;
      overflow: hidden;
      width: 80%;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  }
}
</style>
