<template>
  <el-drawer v-model="visibleDrawer" title="关联摄像头" direction="rtl" destroy-on-close append-to-body>
    <div class="device-box" v-loading="loading">
      <div v-for="item in deviceList" :key="item.id" class="device-item">
        <p>{{ item.name }}</p>
        <!-- <ImosPlayer :code="item.healthMonitoringCode" ip="39.185.236.176" token="Adogy3A08bhYqmwyQm5w" controls /> -->
        <PlayVideo :isHistory="false" :playURL="item.playUrl" :idKey="item.onlyId" />
      </div>
    </div>
  </el-drawer>
</template>

<script lang="ts" setup>
import { ref, getCurrentInstance, nextTick } from 'vue';
import { v1 as uuidv1 } from 'uuid';

const { proxy } = getCurrentInstance() as any;

const loading = ref(false);
const visibleDrawer = ref(false);
const deviceList = ref<any[]>([]);

const openDrawer = async (deviceData: string[]) => {
  deviceList.value = deviceData;
  loading.value = true;

  const { api } = await proxy.$api();

  // for (const item of deviceList.value) {
  //   const res = await api.cameraVideoRest.previewURLs.request(
  //     {
  //       cameraIndexCode: item.healthMonitoringCode,
  //       protocol: 'ws'
  //     },
  //     { baseURL: 'http://172.168.20.157/py-web/' }
  //   );

  //   item.onlyId = uuidv1();

  //   if (res && res.result) {
  //     item.playUrl = res.result.url;
  //   } else {
  //     item.playUrl = '';
  //   }
  // }
  nextTick(() => {
    visibleDrawer.value = true;
    loading.value = false;
  });
};

defineExpose({
  openDrawer
});
</script>

<style lang="scss" scoped>
.device-box {
  display: flex;
  flex-direction: column;
  gap: 30px;
  .device-item {
    width: 100%;
    height: 300px;
    .playVideo {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
