<template>
    <div class="app-container">
        <h3 id="12">12.标签页</h3>
        <!-- 左侧标签栏 -->
        <div class="button-card divide" style="height: 614px;">
            <div class="button-card-button-area">
                <el-menu
                    :default-active="defaultActive"
                    class="el-menu-vertical-demo"
                    v-for="(item, index) in copyData"
                    :key="index"
                    @select="handleSelect"
                    >
                    <el-menu-item :index="(index + 1).toString()">
                        {{ item.name }}
                    </el-menu-item>
                </el-menu>
            </div>
            <div class="button-card-text-area">标签页垂直展示多标签的状态</div>
        </div>
        <!-- 右侧标签栏 -->
        <div class="button-card" style="border: 0;">
        <div class="button-card" style="width: 100%;margin-bottom: 18px;">
                <div class="item1">            
                <div class="button-card-button-area">
                    <el-tabs type="border-card" v-model="activeName">
                        <el-tab-pane label="模型树" name="first">
                            <template #label>
                                <span class="custom-tabs-label">
                                  <i style="font-size: 18px;" class="icon iconfont icon-xiangmu"></i>
                                <span>组件库</span>
                                </span>
                            </template>
                        </el-tab-pane>
                        <el-tab-pane label="列表" name="componentTree">
                            <template #label>
                                <span class="custom-tabs-label">
                                  <i style="font-size: 18px;transform: scaleY(0.8);" class="icon iconfont icon-shituliebiao"></i>
                                <span>列表</span>
                                </span>
                            </template>
                        </el-tab-pane>

                    </el-tabs>
                </div>
                <div class="button-card-text-area">有多内容时可以使用此款式</div>
            </div>
          </div>

          <div class="button-card"  style="width: 100%;margin-bottom: 18px;" >  
            <div class="item2">            
                <div class="button-card-button-area">
                    <el-tabs  class="demo-tabs" v-model="activeName1">
                        <el-tab-pane name="first">
                            <template #label>
                                <span class="custom-tabs-label">
                                  <i style="font-size: 18px;" class="icon iconfont icon-xiangmu"></i>
                                <span>组件库</span>
                                </span>
                            </template>
                            </el-tab-pane>

                            <el-tab-pane>
                            <template #label>
                                <span class="custom-tabs-label">
                                <i style="font-size: 18px;transform: scaleY(0.8)" class="icon iconfont icon-shituliebiao"></i>
                                <span>列表</span>
                                </span>
                            </template>
                            </el-tab-pane>
                    </el-tabs>
                </div>
                <div class="button-card-text-area">有图标的标签</div>
            </div>
            </div>

            <div class="button-card"  style="width: 100%;margin-bottom: 0px;" >
            <div class="item3">            
                <div class="button-card-button-area">
                    <el-tabs
                        type="card"
                        class="demo-tabs"
                        v-model="activeName2"
                    >
                        <el-tab-pane label="组件库" name="first"></el-tab-pane>
                        <el-tab-pane label="列表" name="second"></el-tab-pane>
                    </el-tabs>
                </div>
                <div class="button-card-text-area" style="margin-bottom: 0px !;">内容的标签</div>
            </div>
        </div>
      </div>
    </div>
</template>
<script lang="ts">
export default {
  name: 'indexPageDemo'
};
</script>
<script lang="ts" setup>
import { ref ,reactive,onMounted,toRefs} from "vue" 
const state = reactive({
  query: '',
  defaultActive: '1',
  copyData: [] as any,
  treeData: [
    {
      name: '颜色使用',
      value: 'color'
    },
    {
      name: '字体使用',
      value: 'font_family'
    },
    {
      name: '图标',
      value: 'icon'
    },
    {
      name: '弹出框',
      value: 'dialog'
    },
    {
      name: 'Card头像上传',
      value: 'card'
    },
    {
      name: '树',
      value: 'tree'
    },
    {
      name: '表格',
      value: 'table'
    },
    {
      name: '多项目搜索框',
      value: 'searchBar'
    },
    {
      name: '头像设计',
      value: 'avatar'
    },
    {
      name: '时间组件',
      value: 'datePicker'
    },
    {
      name:'标签页',
      value : 'indexPage'
    }
  ] as any
});
const checked = ref(false)
const onChange = (status: boolean) => {
  checked.value = status
}
const activeName = ref('first')
const activeName1 = ref('first')
const activeName2 = ref('first')
onMounted(() => {
  state.copyData = JSON.parse(JSON.stringify(state.treeData));  
});

function handleSelect(key: string) {
  state.defaultActive = key;
}

const { copyData, query, defaultActive } = toRefs(state);

</script>


<style lang="scss" scoped>
.divide{
    margin-right: 20px;
}
.button-card {
  width: calc((100% - 20px)/2);
  border-radius: 4px;
  background: white;
  border: 1px solid var(--el-border-color-lighter);
  display: inline-block;
  margin-bottom: 2%;
  //右侧标签组的样式
  .item1,.item2{
    .custom-tabs-label{
      display: flex;
      align-items: center;
      i {
        margin-right: 8px;
      }
    }
  }
  .item2{
    .demo-tabs{
        width: 220px;
    }
  }
  .item3 {
    .demo-tabs{
      width: 170px;
    }
    .el-tabs__header.is-top{
      margin-bottom: 0;
    }  
  } 
}
.demo-tabs > .el-tabs__content {
  padding: 32px;
  // color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}

.button-card-button-area {
  border-bottom: 1px solid var(--el-border-color-lighter);
  border-top: 1px solid var(--el-border-color-lighter);
  padding: 40px 40px;

}
.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;
}
</style>