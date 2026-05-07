<template>
  <a v-if="isExternal(to)" :href="to" target="_blank" rel="noopener">
    <slot />
  </a>
  <div v-else @click="push">
    <slot />
  </div>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import { isExternal } from '@/utils/validate';
import { useRouter } from 'vue-router';

import useStore from '@/store';

const { app } = useStore();

const sidebar = computed(() => app.sidebar);
const device = computed(() => app.device);

export default defineComponent({
  props: {
    to: {
      type: String,
      required: true
    }
  },
  setup(props) {
    const router = useRouter();
    const push = () => {
      if (device.value === 'mobile' && sidebar.value.opened == true) {
        app.closeSideBar(false);
      }
      // 临时添加的分析研判的内容
      if(props.to === '/projectManage/roadNetworkOperation') {
        window.open(import.meta.env.VITE_APP_ANALYSIS,'_blank')
      } else if(props.to === '/monitorAlert/slopeAlarm') {
        window.open(import.meta.env.VITE_APP_SLOPE,'_blank')
      } else {
        router.push(props.to).catch(err => {
          console.log(err);
        });
      }
    };
    return {
      push,
      isExternal
    };
  }
});
</script>
