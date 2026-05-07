<template>
  <div>
    <el-drawer
      v-model="visible"
      size="50%"
      :destroy-on-close="true"
      @close="close"
      class="lx-device-drawer"
    >
      <template #header="{ titleClass }">
        <div class="df">
          <div :class="[titleClass, 'color3', 'fw7']">默认阈值设置</div>
        </div>
      </template>
      <template #default>
        <div class="container">
          <!-- 测控参数 -->
          <div class="mt20">
            <div class="mb20 disfr ac jsb color0 fz16 fw7">测控参数</div>
            <div class="color26 mb10 fz14 fw4">
              <div class="disfr jsb ac mb20">
                <div class="disfr ac">
                  <div class="mr10">参数名称：</div>
                  {{ props.info.channelSelectinfo.name }}
                </div>
                <div class="disfr ac">
                  <div class="mr10">测控参数类型：</div>
                  {{
                    props.info.channelSelectinfo.type ? alertLevelName : '---'
                  }}
                </div>
              </div>
            </div>
            <div class="color26 mb10 fz14 fw4 bgf2 plr20 ptb10" v-if="props.info.channelSelectinfo.type=='measure'">
              <div class="disfr ac mb10">
                <div class="disfr ac w25">
                  <div class="mr10">上线值：</div>
                  {{
                    props.info.channelSelectinfo.maxLimit
                      ? props.info.channelSelectinfo.maxLimit
                      : '---'
                  }}
                </div>
                <div class="disfr w25 ac">
                  <div class="mr10">下限值：</div>
                  {{
                    props.info.channelSelectinfo.minLimit
                      ? props.info.channelSelectinfo.minLimit
                      : '---'
                  }}
                </div>
                <div class="disfr w25 ac">
                  <div class="mr10">最大值：</div>
                  {{
                    props.info.channelSelectinfo.maxValue
                      ? props.info.channelSelectinfo.maxValue
                      : '---'
                  }}
                </div>
                <div class="disfr w25 ac">
                  <div class="mr10">最小值：</div>
                  {{
                    props.info.channelSelectinfo.minValue
                      ? props.info.channelSelectinfo.minValue
                      : '---'
                  }}
                </div>
              </div>
              <div class="disfr ac mb10">
                <div class="disfr w25 ac">
                  <div class="mr10">采集周期：</div>
                  {{props.info.channelSelectinfo.period?props.info.channelSelectinfo.period:'---'}}
                </div>
                <div class="disfr w25 ac">
                  <div class="mr10">基准值：</div>
                  {{
                    props.info.channelSelectinfo.standard
                      ? props.info.channelSelectinfo.standard
                      : '---'
                  }}
                </div>
                <div class="disfr w25 ac">
                  <div class="mr10">单位：</div>
                  {{
                    props.info.channelSelectinfo.unit
                      ? props.info.channelSelectinfo.unit
                      : '---'
                  }}
                </div>
              </div>
            </div>
             <div class="color26 mb10 fz14 fw4 bgf2 plr20 ptb10" v-if="props.info.channelSelectinfo.type=='status'">
             <el-table :data="props.info.channelSelectinfo.configList" style="width: 100%">
                <el-table-column label="值" prop="value" />
                <el-table-column label="释义" prop="name" />
                 <el-table-column label="复位状态">
                  <template #default="scope">
                    <el-switch disabled v-model="scope.row.resetState" size="small" />
                    <!-- <el-switch disabled v-model="scope.row.state" size="small" /> -->
                  </template>
                </el-table-column>
                <el-table-column label="二维图标" width="150" v-if="type != 'control'">
                <template #default="scope">
                  <svg v-if="!scope.row.iconCode" t="1733899749758" class="icon" viewBox="0 0 1152 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1603" width="20" height="20"><path d="M871.125 433.75a119.85 119.85 0 1 0 0-239.66 119.85 119.85 0 0 0 0 239.66z m209.622-399.318H102.272c-38.955 0-69.93 31.701-69.93 70.656v817.067c0 38.954 30.975 70.656 69.93 70.656h978.475c38.954 0 69.93-31.702 69.93-70.656V105.088c0-38.955-30.976-70.656-69.93-70.656z m-257.28 493.44a42.837 42.837 0 0 0-31.958-15.488c-12.714 0-21.674 5.973-31.957 14.208l-46.677 39.467c-9.728 6.997-17.494 11.733-28.672 11.733a41.301 41.301 0 0 1-27.478-10.24 338.09 338.09 0 0 1-10.752-10.24L511.701 412.075a55.04 55.04 0 0 0-41.685-18.774c-16.725 0-32.213 8.278-41.941 19.499L112.213 793.643V143.53c2.475-16.982 15.702-29.227 32.683-29.227h892.928c17.237 0 31.19 12.757 32.213 29.952l0.726 649.899L823.38 527.872z" p-id="1604" fill="#cccccc"></path></svg>
                  <div v-else style="display: flex; align-items: center;">
                    <!-- <svg-icon color="#000" :icon-class="scope.row.iconCode" style="height: 20px; width: 26px; margin-right: 5px" /> -->
                    <svg-icon color="#000" :icon-class="scope.row.iconCode.startsWith('Icon:') ? scope.row.iconCode.replace('Icon:', '') : scope.row.iconCode" style="height: 20px; width: 26px; margin-right: 5px" />
                    <!-- <span>{{ scope.row.iconName }}</span> -->
                  </div>
                </template>
              </el-table-column>
                <el-table-column label="颜色" prop="warnColor">
                  <template #default="scope">
                    {{getShowColor(scope.row.warnColor)}}
                  </template>
                </el-table-column>
              </el-table>
             <div class="disfr ac mb10" v-if="false">
                <div class="disfr ac w25">
                  <div class="mr10">值：</div>
                  {{
                    props.info.channelSelectinfo.value
                      ? props.info.channelSelectinfo.value
                      : '---'
                  }}
                </div>
                <div class="disfr w25 ac">
                  <div class="mr10">释义：</div>
                  {{
                    props.info.channelSelectinfo.name
                      ? props.info.channelSelectinfo.name
                      : '---'
                  }}
                </div>
                <div class="disfr w25 ac">
                  <div class="mr10">复位状态：</div> <!-- state -->
                  {{
                    props.info.channelSelectinfo.resetState
                      ? '是'
                      : '否'
                  }}
                </div>
                <div class="disfr w25 ac">
                  <div class="mr10">二维码图标：</div>
                  <!-- <div v-if="!props.info.channelSelectinfo.iconCode"><svg-icon color="#999" icon-class="'a-lujing20334'" style="height: 20px; width: 26px; margin-right: 5px" />12</div> -->
                  <div v-if="props.info.channelSelectinfo.iconCode"><svg-icon color="#999" :icon-class="props.info.channelSelectinfo.iconCode" style="height: 20px; width: 26px; margin-right: 5px" /></div>
                  <span v-if="!props.info.channelSelectinfo.iconCode">---</span>
                </div>
                <div class="disfr w25 ac">
                  <div class="mr10">颜色：</div>
                  {{
                    props.info.channelSelectinfo.warnColor
                      ? showColor
                      : '---'
                  }}
                </div>
              </div>
             </div>
          </div>
          <el-divider />
          <div class="mt20">

            <div class="mb20 disfr ac color0 fz16 fw7">
              是否用于故障报警<el-radio-group style="margin-left: 10px" v-model="localUseFault">
              <el-radio :value="false" size="large">否</el-radio>
              <el-radio :value="true" size="large">是</el-radio>
            </el-radio-group>
            </div>
          </div>
          <div class="disfr jsb ac mt20 mb20">
            <div class="disfr ac color0 fz16 fw7 mr">
              报警阈值
              <!-- <el-button
                color="#4f7aff"
                @click="synchronousBtn"
                style="width: auto; margin-left: 10px"
                >同步设备默认阈值</el-button
              > -->
            </div>
            <span class="colorBlue pointer" @click="addBtn">新增等级</span>
          </div>
          <div class="color26 mb10 fz14 fw4 bg67 plr20 ptb10">
            报警的<span class="colorRed">系统等级</span
            >按从轻到重排序。由于报警等级在各业务中约定俗成的规则有差异，因此支持在业务模块中使用自定义的<span
              class="colorRed"
              >外显名称</span
            >及<span class="colorRed">颜色标识</span>。请根据需要自行设定。
          </div>
          <!-- 等级设置 -->
          <DynamicTable
            ref="dynamicTableRef"
            :type='props.info.channelSelectinfo.type'
            :channelId='props.info.channelSelectinfo.id'
            :useFault='props.info.channelSelectinfo.useFault'
          ></DynamicTable>
        </div>
      </template>
      <template #footer>
        <el-button @click="close">取消</el-button>
        <el-button color="#4f7aff" @click="handleSubmit()">提交</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  reactive,
  toRefs,
  getCurrentInstance,
  watch,
  ref,
  onMounted
} from 'vue';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import DynamicTable from './DynamicTable.vue';
import { api } from '@/api/api';
import { ElMessage, ElForm, ElMessageBox } from 'element-plus';
import useStore from '@/store';
import moment from 'moment';
import func from 'vue-temp/vue-editor-bridge';
import { ta } from 'element-plus/es/locale';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const nowZero = new Date().setHours(0, 0, 0);
const nowLast = new Date().setHours(23, 59, 59);

const props = defineProps({
  drawerVisible: {
    type: Boolean,
    default: false
  },
  id: {
    type: Number,
    default: 0
  },
  info: {
    type: Object,
    default: () => {}
  }
});
// 本地状态，用于绑定单选框的值
let localUseFault = ref(props.info.channelSelectinfo.useFault || false);
const alertLevelName = computed(() => {
  const name = app.dictMap['measure_type'].find(
    item => item.code == props.info.channelSelectinfo.type
  ).name;
  return name;
});
const emits = defineEmits(['update:drawerVisible', 'refreshData']);

const visible = computed(() => {
  return props.drawerVisible;
});
function close() {
  emits('update:drawerVisible', false);
}
async function handleSubmit() {
  if (dynamicTableRef.value) {
    const tableData = dynamicTableRef.value.getTableData(); // 调用子组件的 getTableData 方法
    let obj={
      measurePoint:{
        id:props.info.channelSelectinfo.id,
        name:props.info.channelSelectinfo.name,
        type:props.info.channelSelectinfo.type,
        code:props.info.channelSelectinfo.code,
        unit:props.info.channelSelectinfo.unit,
        useFault:localUseFault.value,
      },
      alertConfigList:tableData
    }
    if(validateTableData(tableData)!=='校验通过'){
      ElMessage.error(validateTableData(tableData));
      return;
    }else{
      const api = await proxy.$api();
      const res = await api.api.deviceTypeRest.saveMeasureAndAlertPointConfig.request(obj);
      if (res.success) {
        ElMessage.success('操作成功');
        emits('refreshData');
        close()
      } else {
        if (res) ElMessage.error(res.message);
      }
    }
  }
}

// 获取子组件的引用
const dynamicTableRef = ref<any>(null);

// 父组件的按钮点击事件
const addBtn = () => {
  if (dynamicTableRef.value) {
    dynamicTableRef.value.addRow(); // 调用子组件的 addRow 方法
  }
};
// 同步阈值
function synchronousBtn() {
  ElMessageBox.confirm(
    `确定要同步该测控设备类型的默认报警阈值吗？同步后，您已为当前设备设置的阈值将被覆盖。`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    synchronousSubmit();
  });
}
async function synchronousSubmit() {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({
    id: props.info.channelSelectinfo.measurePointId
  });
  if (res && res.success) {
    ElMessage.success('操作成功');
  } else {
    if (res) ElMessage.error(res.message);
  }
}
onMounted(async () => {});
function validateTableData(tableData) {
  return validateDataType(sortByAlertLevel(tableData), props.info.channelSelectinfo.type)
}
function validateDataType(data, type) {
  data.sort((a, b) => a.minLimit - b.minLimit)

    for (let i = 0; i < data.length; i++) {
        const current = data[i];
        // 校验 alertColor, alertLevel, name
        if (!current.alertColor || !current.alertLevel || !current.name) {
            // return `第 ${i + 1} 个元素的 文字颜色, 系统等级 和 名称 不能为空。`;
            return `元素的 文字颜色, 系统等级 和 名称 不能为空`;
        }
        // 对于非status类型
        if (type === 'measure') {
            // 校验 minLimit 和 maxLimit
            if (current.minLimit < 0 || current.maxLimit < 0) {
                // return `第 ${i + 1} 个元素的 最小值 和 最大值 必须是大于等于 0 的数字`;
                return `元素的 最小值 和 最大值 必须是大于等于 0 的数字`;
            }
            // 校验下一个元素的 minLimit 和上一个元素的 maxLimit
            if (i < data.length - 1) {
                const next = data[i + 1];
                if (next.minLimit < current.maxLimit) {
                    // return `第 ${i + 2} 个元素的 最小值 必须大于等于第 ${i + 1} 个元素的 最大值`;
                    return `阈值区间不能重叠，请检查阈值区间数据`;
                }
            }
        } else {
            // 对于 status 类型的校验，假设 alertStatus 是属性之一
            // if (i < data.length - 1) {
            //     const next = data[i + 1];
            //     if (next.alertStatus <= current.alertStatus) {
            //         // return `第 ${i + 2} 个元素的 阈值 必须大于第 ${i + 1} 个元素的 阈值`;
            //         return `元素的 阈值 必须大于元素的 阈值`;
            //     }
            // }
        }
    }
    return "校验通过";
}
function sortByAlertLevel(data) {
  return data.sort((a, b) => a.alertLevel - b.alertLevel);
}
const getShowColor = (warnColor) => {
  const name = app.dictMap['warn_color_type'].find(
    item => item.code == warnColor
  )?.name; // 使用可选链操作符避免未找到时的报错
  return name || ''; // 如果未找到，返回空字符串
};
</script>

<style scoped lang="scss">
@import 'src/styles/mods/roadMonitor';
@import 'src/styles/mods/common';
.alarm-level {
  background-color: #ffb800;
  width: 80px;
  height: 20px;
  border: 1px solid #ffb800;
  color: #fff;
}
:deep .el-dialog {
  width: 90% !important;
}
:deep(.el-drawer.rtl) {
  top: 50px !important;
  height: calc(100% - 50px);
}
:deep(.el-drawer__footer) {
  padding-bottom: 10px;
}
</style>
