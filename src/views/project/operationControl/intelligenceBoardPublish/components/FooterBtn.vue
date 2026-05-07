<template>
  <div class="footer-btn">
    <div @click="isShow = !isShow" class="float-btn">
      <img class="float-btn" src="../imgs/icon-1.png" alt="..." />
    </div>

    <div v-if="isShow" class="buttons">
      <div class="button-item">
        <img src="@/assets/bdMap/qbbOn.png" alt="..." />
        <span>情报板</span>
      </div>
      <div class="button-item">
        <img src="@/assets/bdMap/xsbOn.png" alt="..." />
        <span>限速牌</span>
      </div>
      <div class="button-item">
        <img src="@/assets/bdMap/offline.png" alt="..." />
        <span>离线</span>
      </div>
      <img @click="isShow = false" src="../imgs/icon-10.png" alt="..." />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const isShow = ref<boolean>(true)
</script>

<style scoped lang="scss">
.footer-btn {
  position: absolute;
  bottom: 40px;
  left: 50px;
  z-index: 1000;
  display: flex;
  align-items: center;
  height: 46px;
  .float-btn {
    height: 46px;
    background: #40566b;
    cursor: pointer;
  }
  .buttons {
    margin-left: 10px;
    background: url("../imgs/bg-1.png");
    background-size: 100%;
    padding: 0 10px;
    height: 100%;
    display: flex;
    align-items: center;
    text-align: center;
    .button-item {
      display: flex;
      align-items: center;
      margin-right: 18px;
      img {
        margin-right: 4px;
        height: 22px;
      }
      span {
        font-size: 12px;
        font-weight: 400;
        text-align: left;
        line-height: 17px;
        color: #fff;
      }
    }
    > img {
      cursor: pointer;
    }
  }
}
</style>
