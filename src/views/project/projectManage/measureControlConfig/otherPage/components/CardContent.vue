<template>
  <div class="card-content">
    <div class="card-content-left">
      <slot name="left"></slot>
    </div>
    <div class="card-content-right">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<style scoped lang="scss">
.card-content {
  border-radius: 2px;
  background: #fff;
  display: flex;
  overflow-x: auto;
  .card-content-left {
    flex-shrink: 0;
    width: 334px;
    border-right: 0.5px solid #D9D9D9;
    padding: 20px 0 20px 20px;
    box-sizing: border-box;
    overflow-y: auto;
  }
  .card-content-right {
    padding-bottom: 24px;
    flex: 1;
    overflow-y: auto;
  }
}
</style>
