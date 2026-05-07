<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2022-12-01 10:27:08
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2025-06-12 16:11:55
 * @FilePath: \suit-its-front\src\components\MyCard\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="MyCard">
    <el-card class="box-card mxCard box-border" :style="baseStyle">
      <div class="table" v-if="title || ico || tabList.length"  :class="clickable? 'clickable': ''">
        <i class="icon iconfont" v-if="ico" :class="ico"></i>
        <img v-if="isAddBackIcon" width="20" height="20" style="margin-right: 8px; cursor: pointer;" src="@/assets/icons/icon-back.svg" alt="" @click="goBack"/>
        <span :style="{cursor: isAddBackIcon ? 'pointer' : ''}" class="titleSpan" v-if="title" @click="isAddBackIcon?goBack():''">{{ title }}</span>
        <!-- tab页切换 -->
        <div class="tabs" v-if="tabList.length">
          <div
            class="tab"
            v-for="(item, index) in tabList"
            :class="item === currTab ? 'is_active' : ''"
            :key="index"
            @click="clickHandle(item)"
          >
            {{ item }}
          </div>
        </div>
      </div>
      <slot></slot>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
  import useStore from '@/store';
  import { computed, PropType } from 'vue';
  import {useRouter} from "vue-router";
  let props = defineProps({
    title: {
      type: String,
      default: '',
    },
    diffHeight: {
      type: Number,
      default: 20,
    },
    ico: {
      type: String,
      default: ''
    },
    clickable: {
      type: Boolean,
      default: false
    },
    tabList: {
      type: Array as PropType<string[]>,
      default: () => []
    },
    currTab: {
      type: String,
      default: ''
    },
    isAddBackIcon: {
      type: Boolean,
      default: false
    }
  });
  const emits = defineEmits(['goBack', 'update:currTab', 'changeHandle'])
  const router = useRouter()
  const { setting } = useStore();
  let baseStyle = computed(() => {
    return `min-height:${
      setting.appMainHeight - props.diffHeight
    }px;`;
  });
  function goBack() {
    if (props.isAddBackIcon) {
      router.back()
    }
    emits('goBack')
  }

  // 点击tab页时执行
  function clickHandle(tab: string) {
    emits('update:currTab', tab)
    // 其它需要执行的操作
    emits('changeHandle')
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .mxCard {
    border-radius: 8px;
    height: calc(100vh - 120px); // min
    .table {
      padding-bottom: 10px;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      .titleSpan {
        border-left: 4px solid #2c68ff;
        padding-left: 8px;
        line-height: 20px;
        display: inline-block;
        font-size: 14px;
        font-weight: 700;
        color:#000000;
        margin-right: 66px;
      }

      .tabs {
        display: flex;
        height: 20px;
        line-height: 20px;
        font-size: 14px;
        color: #8c8c8c;

        .tab {
          margin-right: 50px;
          cursor: pointer;

          &:last-child {
            margin-right: 0;
          }
        }

        .is_active {
          color: #4f7aff;
          border-bottom: 2.5px solid #4f7aff;
        }
      }
    }
    .clickable {
      cursor: pointer;
      display: flex;
      flex-direction: row;
      align-items: center;
      i {
        font-size: 12px;
      }
      .titleSpan {
        margin-left: 6px;
      }
    }
  }
</style>
