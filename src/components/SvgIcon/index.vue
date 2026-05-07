<template>
  <svg aria-hidden="true" class="svg-icon" stroke-width="45">
    <use :xlink:href="symbolId" :fill="color"/>
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  prefix: {
    type: String,
    default: 'icon'
  },
  iconClass: {
    type: String,
    required: false
  },
  color: {
    type: String,
    default: ''
  }
});

const symbolId = computed(() => `#${props.prefix}-${props.iconClass}`);
</script>

<style scoped>
.svg-icon {
  width: 16px;
  height: 16px;
  font-weight: bold;
  vertical-align: -0.15em;
  overflow: hidden;
  fill: currentColor;
}
</style>
