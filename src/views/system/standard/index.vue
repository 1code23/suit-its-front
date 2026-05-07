<template>
  <div class="app-container standard">
    <el-row>
      <el-card class="leftStandardCard mxCard box-border">
        <h4 class="title">SUITUI</h4>
        <div class="input">
          <el-input v-model="query" placeholder="请输入">
            <template #prefix>
              <img
                src="../../../assets/img/search.png"
                alt=""
                style="width: 14px; height: 14px; margin-right: 9px"
              />
            </template>
          </el-input>
          <el-button class="bnt" @click="onQueryChanged()">确定</el-button>
        </div>
        <el-divider class="divider" />

        <div class="menuBox">
          <el-menu
          :default-active="defaultActive"
          class="el-menu-vertical-demo"
          v-for="(item, index) in copyData"
          :key="item.id"
          @select="handleSelect"
        >
          <el-sub-menu :index="(index + 1).toString()" v-if="item.children">
            <template #title>
              {{ item.name }}
            </template>
            <el-menu-item
              :index="(index + 1 + '-' + (idx + 1)).toString()"
              v-for="(itm, idx) in item.children"
              :key="idx"
            >
              {{ itm.name }}
            </el-menu-item>
          </el-sub-menu>
          
          <el-menu-item :index="item.id" v-else>
            {{ item.name }}
          </el-menu-item>
        </el-menu>
        </div>

      </el-card>

      <el-card class="rightStandardCard mxCard box-border">
        <div style="width:100%;text-align:center;font-size:40px;font-weight: 400;">底座设计规范</div>
        <colorsDemo />
        <fontDemo />
        <iconDemo />
        <buttonDemo/>
        <checkDemo/>
        <inputDemo/>
        <searchBarDemo />
        <dropMenuDemo/>
        <selectPickerDemo/>
        <breadcrumbDemo></breadcrumbDemo>
        <jsonEditDemo/>
        <indexPageDemo></indexPageDemo>
        <paginationDemo/>
        <treeDemo />
        <tableDemo />
        <dialogDemo />
        <avatarDesignDemo />
        <drawerDemo/>
        <toastDemo/>
      </el-card>
    </el-row>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Standard'
};
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs } from 'vue';
import dialogDemo from './dialogDemo.vue';
import fontDemo from './fontDemo.vue';
import iconDemo from './iconDemo.vue';
import colorsDemo from './colorsDemo.vue';
import treeDemo from './treeDemo.vue';
import tableDemo from './tableDemo.vue';
import searchBarDemo from './searchBarDemo.vue';
import avatarDesignDemo from './avatarDesignDemo.vue';
import indexPageDemo from './indexPageDemo.vue';
import breadcrumbDemo from './breadcrumbDemo.vue';
import buttonDemo from './buttonDemo.vue';
import checkDemo from './checkDemo.vue';
import inputDemo from './inputDemo.vue';
import dropMenuDemo from './dropMenuDemo.vue';
import selectPickerDemo from './selectPickerDemo.vue';
import jsonEditDemo from './JSONEditDemo.vue';
import paginationDemo from './paginationDemo.vue';
import drawerDemo from './drawerDemo.vue';
import toastDemo from './toastDemo.vue';



const state = reactive({
  query: '',
  defaultActive: '1',
  copyData: [] as any,
  treeData: [
    {
      name: '颜色使用',
      value: 'color',
      id : 1,
    },
    {
      name: '字体使用',
      value: 'font_family',
      id : 2,
    },
    {
      name: '图标',
      value: 'icon',
      id : 3,
    },
    {
      name: '按钮',
      value: 'button',
      id : 4,
    },
    {
      name: '选择',
      value: 'check',
      id : 5,
    },
    {
      name: '输入框',
      value: 'input',
      id : 6,
    },

    {
      name: '多项目搜索框',
      value: 'searchBar',
      id : 7,
    },

    {
      name: '下拉框',
      value: 'dropMenu',
      id : 8,
    },

    {
      name: '选择框',
      value: 'select',
      id : 9,
    },
    {
      name:'面包屑',
      value : 'breadcrumb',
      id : 10,
    },
    {
      name:'json编辑器',
      value : 'jsonedit',
      id : 11,
    },
    {
      name:'标签页',
      value : 'indexPage',
      id : 12,
    },
    {
      name:'分页',
      value : 'pagination',
      id : 13,
    },
    {
      name: '树',
      value: 'tree',
      id : 14,
    },
     
    {
      name: '表格',
      value: 'table',
      id : 15,
    },
    
    {
      name: '弹出框',
      value: 'dialog',
      id:16,
    },
    {
      name: '头像设计',
      value: 'avatar',
      id : 17
    },
    {
      name: '抽屉展示',
      value: 'drawer',
      id : 18
    },
    {
      name: '消息提示',
      value: 'toast',
      id : 19
    },

  ] as any
});

const { copyData, query, defaultActive } = toRefs(state);

onMounted(() => {
  state.copyData = JSON.parse(JSON.stringify(state.treeData));
});

function handleSelect(key: string) {
  console.log(key);
  state.defaultActive = key;
  window.location.hash = '#' + key;
}

function onQueryChanged() {
  state.copyData = [];
  state.treeData.forEach((item: any) => {
    if (item.name.indexOf(state.query) !== -1) {
      state.copyData.push(item);
    } else if (item.children) {
      item.children.forEach((itm: any) => {
        if (itm.name.indexOf(state.query) !== -1) {
          state.copyData.push(item);
        }
      });
    }
  });
}
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.standard {
  background-color: var(--el-bg-color-list);
  padding: 0;
  .el-row {
    display: flex;
    height: calc(100vh - 100px);

    .leftStandardCard, .rightStandardCard {
      box-shadow: inset 0px 5px 10px -7px var(--box-shadow-tab);
      border: none;
      border-radius: 0;
    }

    .leftStandardCard {
      width: calc(100% * 290 / 1690);
      overflow: hidden;
      position: relative;
      transition: 0s;
      border-right: 1px solid var(--el-border-color-lighter);

      .title {
        font-size: 16px;
        font-weight: bold;
        letter-spacing: 1px;
        color: var(--el-text-color-primary);
        margin: 0 0 20px 0;
      }

      .input {
        display: flex;
        input {
          height: 32px;
        }
        .bnt {
          position: relative;
          left: -4px;
          width: 60px;
          height: 32px;
          font-size: 12px;
          font-weight: 400;
          color: var(--el-text-color-base);
          background: var(--el-color-primary);
          border-radius: 4px 4px 4px 4px;
        }
      }

      .divider {
        height: 1px;
        background: var(--el-border-color-dark);
        margin: 15px 0;
      }
    }

    .rightStandardCard {
      flex: 2;
      overflow-y: auto;

      :deep(h3) {
        font-size: 30px;
        font-weight: 400;
        color: var(--el-text-color-primary);
      }
      :deep(h4) {
        font-size: 16px;
        font-weight: bold;
        color: var(--el-text-color-primary);
      }
    }
  }
}
.menuBox{
  height: 85%;
  overflow-y: scroll;
}
</style>