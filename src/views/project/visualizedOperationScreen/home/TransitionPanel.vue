<template>
  <Transition
    @after-leave="handleTransitionEnd"
    @after-enter="handleTransitionStart"
  >
    <div
      class="transition-panel"
      :class="[
        position,
        {
          'collapsed': !isVisible,
          'transitioning': isTransitioning
        }
      ]"
    >
      <slot></slot>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  isVisible: boolean;
  position: 'left' | 'right';
}>();

const emit = defineEmits<{
  (e: 'transitionEnd'): void;
  (e: 'transitionStart'): void;
}>();

const isTransitioning = ref(false);

const handleTransitionEnd = () => {
  isTransitioning.value = false;
  emit('transitionEnd');
};

const handleTransitionStart = () => {
  isTransitioning.value = true;
  emit('transitionStart');
};
</script>
<style scoped lang="scss">
.transition-panel {
  width: 100%;
  height: 100%;
}
</style>
