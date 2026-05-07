<template>
  <div class="tab-switch1">
    <div 
      v-for="tab in tabs" 
      :key="tab"
      :class="['tab-switch1__item', {'tab-switch1__item--active': modelValue === tab}]"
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
.tab-switch1 {
  position: relative;
  height: 30px;
  width: 250px;
  display: flex;
  align-items: end;
  justify-content: space-between;
  border: 1px solid #07ddff;
  border-radius: 4px 0px 0px 4px;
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
    &--active {
      background: #07ddff;
    }
  }
}
</style>