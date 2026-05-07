<template>
  <div class="tab-switch">
    <div 
      v-for="tab in tabs" 
      :key="tab"
      :class="['tab-switch__item', {'tab-switch__item--active': modelValue === tab}]"
      @click="handleTabChange(tab)"
    >
      {{ tab }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  modelValue: {
    type: String,
    required: true
  },
  tabs: {
    type: Array as PropType<string[]>,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])
const handleTabChange = (tab: string) => {
  emit('update:modelValue', tab)
}
</script>

<style lang="scss" scoped>
.tab-switch {
  position: relative;
  height: 30px;
  width: 270px;
  margin-bottom: -1px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 6px 6px 0px 0px;

  &__item {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    font-size: 14px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    text-align: center;
    color: #ffffff;
    cursor: pointer;
    &:first-child {
      flex: 0.85; 
    }
    &--active {
      color: #1e6ace;
      background: #fff;
      border-radius: 4px 4px 0 0;
    }
  }
}
</style>