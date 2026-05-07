<template>
  <div class="left-search-list">
    <!-- <div class="search-content"> -->
    <!-- <div class="search-input"> -->
    <!-- <input @input="changeInput" :value="modelValue" type="text" :placeholder="placeholder" /> -->
    <!-- <svg @click="search" t="1732514094631" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4257" width="14" height="14"><path d="M757.372928 734.871552l260.227072 218.35776a0.512 0.512 0 0 1 0.063488 0.720896l-38.887424 46.343168a0.512 0.512 0 0 1-0.720896 0.063488L713.900032 778.704896c-75.71456 66.17088-174.798848 106.26048-283.246592 106.26048C192.809984 884.9664 0 692.13184 0 454.259712 0 216.38656 192.809984 23.552 430.65344 23.552s430.65344 192.83456 430.65344 430.706688c0 107.191296-39.15264 205.236224-103.933952 280.612864z m-326.719488 88.56576c203.866112 0 369.13152-165.286912 369.13152-369.178624 0-203.890688-165.265408-369.1776-369.13152-369.1776-203.866112 0-369.13152 165.286912-369.13152 369.1776 0 203.891712 165.265408 369.1776 369.13152 369.1776z" fill="#D9D9D9" p-id="4258"></path></svg> -->
    <!-- </div> -->
    <!-- <div @click="clickBtn" v-if="btnText" class="search-btn">{{ btnText }}</div> -->
    <!-- </div> -->

    <div class="title">{{ title }}</div>
    <div class="list-content">
      <LineNoData v-if='!dataList.length' text='暂无数据' style="margin-top: 100px;"></LineNoData>
      <div
        v-for="(item, index) in dataList"
        :key="index"
        :class="[currIndex === index ? 'active' : '']"
        class="list-item"
      >
        <div class="name-content" @click="clickDataItem(item, index)">{{ item.deviceName }}</div>
        <!-- <div :class="handType('monitor_num_control',true)" class="typeClass">{{ handType('monitor_num_control',false) }}</div> -->
        <div v-if="item.regularControlType" :class="handType(item.regularControlType,true)" class="typeClass">{{ handType(item.regularControlType,false) }}</div>
        <el-switch v-if="item.regularControlType" @change="changeEnable(item)" v-model="item.enable" size="small" />
        <svg
          @click.stop="changeMenuState($event, item, true)"
          t="1732515188368"
          class="icon"
          viewBox="0 0 1024 1024"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          p-id="4284"
          width="14"
          height="14"
        >
          <path
            d="M512 0a113.778 113.778 0 0 0-113.778 113.778A113.778 113.778 0 0 0 512 227.556a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 0zM398.222 910.222A113.778 113.778 0 0 0 512 1024a113.778 113.778 0 0 0 113.778-113.778A113.778 113.778 0 0 0 512 796.444a113.778 113.778 0 0 0-113.778 113.778z m0-398.222A113.778 113.778 0 0 0 512 625.778 113.778 113.778 0 0 0 625.778 512 113.778 113.778 0 0 0 512 398.222 113.778 113.778 0 0 0 398.222 512z"
            p-id="4285"
            fill="#696969"
          ></path>
        </svg>
      </div>
    </div>
    <div
      ref="menuListRef"
      class="menu-list"
      :style="{ display: isShowMenu ? 'initial' : 'none' }"
    >
      <div
        v-for="(item, index) in menuList"
        :key="index"
        :style="{ color: item.color || 'inherit' }"
        @click="handleClickMenuItem(item)"
        class="menu-item"
      >
        <!-- {{ item.deviceName }} -->
        {{item.name}}
      </div>
    </div>
  </div>
</template>
  
  
  <script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
const { proxy }: any = getCurrentInstance();
import {api} from '@/api/api'
import useStore from '@/store'
const { app } = useStore();
const emits = defineEmits([
  'update:modelValue',
  'search',
  'handleClickMenuItem',
  'clickMenu',
  'clickDataItem',
  'clickBtn',
  'editEnable'
]);
const props = defineProps({
  // modelValue: {
  //   type: String,
  //   default: ''
  // },
  currentPage: {
    type: Number,
    default: 1
  },
  fetchData: {
    type: Function,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  placeholder: {
    type: String,
    default: '请输入'
  },
  // btnText: {
  //   type: String,
  //   default: ''
  // },
  title: {
    type: String,
    default: ''
  },
  dataList: {
    type: Array,
    default: () => []
  },
  menuList: {
    type: Array,
    default: () => []
  }
});
const menuListRef = ref<any>(null);
const isShowMenu = ref<boolean>(false);
const currIndex = ref<number>(-1);
let currNode = null as any;

const handleScroll = (event: Event) => {
  const target = event.target as HTMLElement;
  if (target.scrollHeight - target.scrollTop <= target.clientHeight + 10 && !props.isLoading) {
    props.fetchData(true); 
  }
};
onMounted(() => {
  const listContent = document.querySelector('.list-content');
  listContent?.addEventListener('scroll', handleScroll);
  document.addEventListener('click', clickDocument);
});

onBeforeUnmount(() => {
  const listContent = document.querySelector('.list-content');
  listContent?.removeEventListener('scroll', handleScroll);
  document.removeEventListener('click', clickDocument);
});

const clickBtn = () => {
  emits('clickBtn');
};

const clickDocument = () => {
  changeMenuState(null, null, false, []);
};

//   const changeInput = (event: Event) => {
//     const inputValue = (event.target as HTMLInputElement).value
//     emits('update:modelValue', inputValue)
//   }

//   const search = () => {
//     emits('search', props.modelValue)
//   }

const handleClickMenuItem = (item: any) => {
  if (item.click) {
    item.click(currNode);
  } else {
    emits('handleClickMenuItem', currNode, item);
  }
};

const changeMenuState = (
  event: any,
  data: any,
  isShow,
  menuList?: Array<any>
) => {
  if (!menuList) {
    emits('clickMenu', event, data, isShow);
    // emits('clickDataItem', data);
  }
  if (!isShow) {
    isShowMenu.value = isShow;
    return;
  }
  if (!menuListRef.value || !props.menuList.length) {
    return;
  }
  currNode = data;
  isShowMenu.value = isShow;
  const clientHeight = document.body.clientHeight || 0;
  const height = props.menuList.length * 26;
  let { clientY, clientX } = event;
  if (clientY + height >= clientHeight) {
    clientY = clientY - height;
  }
  menuListRef.value.style.top = clientY + 'px';
  menuListRef.value.style.left = clientX + 'px';
};

const clickDataItem = (data: any, index?: any) => {
  if (index !== undefined) {
    currIndex.value = index;
  }
  emits('clickDataItem', data);
};
const enable = ref<boolean>(false);
const typeList = ref<any[]>([
  {
    name: '监测数据',
    value: 'monitor_num_control',
    class: 'monitor'
  },
  {
    name: '定时',
    value: 'timed_control',
    class: 'timing'
  }
]);
const handType = (type: string|number,isClass:boolean) => {
  if(!type) return '';
  const item = typeList.value.find((item: any) => item.value == type);
  if(isClass){
    return item?.class || '';
  }else{
  return item?.name || '';
  }
};
const changeEnable = async (item:any)=>{
  const { api } = await proxy.$api();
  // const res = await api.opControlNormalDeviceRest.controlDeviceSwitch.request({enable:item.enable,targetDeviceId:item.deviceId});
  const res = await api.opControlNormalDeviceRest.controlDeviceSwitch.request({enable:item.enable,id:item.id});
  if (res && res.success) {
    ElMessage.success('操作成功');
    emits('search')
  }else{ElMessage.error(res.message);}
}
defineExpose({
  changeMenuState
});
</script>
  
  
  <style scoped lang="scss">
.left-search-list {
  position: relative;
  height: 100%;
  overflow-y: auto;
}
//   .search-content {
//       display: flex;
//       align-items: center;
//       height: 30px;
//       line-height: 30px;
//       .search-input {
//         padding: 0 12px 0 16px;
//         border: 1px solid #D9D9D9;
//         border-radius: 2px;
//         width: 200px;
//         box-sizing: border-box;
//         display: flex;
//         align-items: center;
//         height: 100%;
//         input {
//           background: none;
//           outline: none;
//           border: none;
//           width: calc(100% - 14px);
//         }
//         svg {
//           flex-shrink: 0;
//           cursor: pointer;
//         }
//       }
//       .search-btn {
//         background: #4f7aff;
//         padding: 0 13px;
//         border-radius: 2px;
//         font-size: 12px;
//         font-weight: 350;
//         color: #FFFFFF;
//         margin-left: 20px;
//         cursor: pointer;
//       }
//     }
.title {
  font-size: 14px;
  font-weight: bold;
  line-height: 14px;
  color: #262626;
  padding: 16px;
}
.list-content {
  border-top: 0.5px solid #d9d9d9;
  font-size: 14px;
  font-weight: 350;
  color: #262626;
  height: calc(100% - 76px);
  overflow-y: auto;
  &::-webkit-scrollbar {
    display: none;
  }
  .list-item {
    padding: 0 16px;
    border-bottom: 0.5px solid #d9d9d9;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 38px;
    position: relative;
    &:hover {
      background: rgba(219, 228, 255, 0.7);
    }
    &.active {
      background: #dbe4ff;
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        width: 4px;
        height: 65%;
        border-radius: 2px;
        transform: translateY(-50%);
        background-color: #a1afff;
      }
    }
    .name-content {
      flex: 1;
      cursor: pointer;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 360px;
    }
    svg {
      flex-shrink: 0;
      cursor: pointer;
    }
  }
}
.menu-list {
  box-sizing: border-box;
  border: 0.5px solid #dbdbdb;
  border-radius: 2px;
  background: #ffffff;
  position: fixed;
  color: #262626;
  z-index: 2;
  .menu-item {
    white-space: nowrap;
    border-top: 0.5px solid #d9d9d9;
    line-height: 26px;
    font-size: 14px;
    font-weight: 350;
    padding: 0 14px;
    cursor: pointer;
    &:nth-of-type(1) {
      border: none;
    }
  }
}
.monitor{
background: #37a51c;
}
.timing{
  background: #EE9F18;
}
.typeClass{
  height: 24px;
  width: 68px;
  border-radius: 2px;
  color: #fff;
  padding: 0 10px;
  font-size: 12px;
  line-height: 24px;
  text-align: center;
}
:deep(.el-switch__core){
  min-width: 40px!important;
}
</style>
  