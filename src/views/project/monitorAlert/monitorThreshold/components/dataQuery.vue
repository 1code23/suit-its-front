<template>
  <div class="alert-index">
    <!-- <el-menu
      :default-active="activeIndex"
      class="el-menu-demo"
      mode="horizontal"
      :ellipsis="false"
      @select="channelChange"
    >
      <el-menu-item v-for="(item, index) in channelList" :key="index" :index="index+''">{{item.name}}</el-menu-item>
    </el-menu> -->
    <div class="disfr ac jsb mt3b20">
      <div class="fz14 color26 fw6">数据检测与统计</div>
      <div class="disfr ac">
        <el-select
      v-model="activeChannel"
      placeholder="请选择测控参数"
      style="width: 240px"
      @change="channelselect"
    >
      <el-option
        v-for="item in channelList"
        :key="item.id"
        :label="item.name"
        :value="item.id"
      />
      </el-select>
      <div class="disfr ac fz14 color26 ml10 w100" v-if="channelList.length > 0">
        <div class="fc ac jc pointer" @click="ThresholdBtn"><el-icon><Tools /></el-icon>
        报警阈值</div>
        <div v-if="channelList.length >0 " class="ml10 fcc" @click="AlarmClick">
          <el-icon class="pointer" color="#409EFF" v-if="channelAlert"><CircleCheckFilled /></el-icon>
          <el-icon class="pointer" v-if="!channelAlert"><CircleCheckFilled /></el-icon>
          <span class="fz14 color26 pointer" >是否报警</span></div>
      </div>
      </div>
    </div>
  </div>
  <div class="QueryCon">
    <div class="radio-select">
      <el-radio-group v-model="selectMethod" class="radio" @change="selectMethodChange">
        <el-radio label="realTime" class="real_radio" :class="selectMethod !== 'realTime' ? 'disableCheck' : ''">实时</el-radio>
        <el-row>
          <el-radio label="history" class="his_radio" :class="selectMethod !== 'history' ? 'disableCheck' : ''">历史</el-radio>
          <el-date-picker
            v-model="dateList"
            type="datetimerange"
            start-placeholder="Start date"
            end-placeholder="End date"
            value-format="YYYY-MM-DD HH:mm:ss"
            format="YYYY-MM-DD HH:mm:ss"
            :disabled="selectMethod !== 'history'"
          />
          <el-checkbox v-model="isStat" label="统计" size="large" :disabled="selectMethod !== 'history'" :class="selectMethod !== 'history' && !isStat ? 'disableCheck' : ''"/>
          <search-bar v-model="queryParams" :list="searchConfig"></search-bar>
        </el-row>
      </el-radio-group>
    </div>
    <el-button type="primary" @click="clickHandle">查询</el-button>
  </div>
  <!-- 测点弹框 -->
  <el-dialog title="测点信息" v-model="dialogVisible" :close-on-click-modal="false" draggable>
    <template #header>
      <div class="my-header">
        <!-- <i class="icon iconfont icon-yonghujiaosepeizhi"></i> -->
        <h4>测点信息</h4>
      </div>
    </template>
    <s-form
      :list="channelForm.list"
      v-model="channelForm.data"
      :isEdit="channelForm.isEdit"
      :formRef="formRef"
      label-width="100px"
      label-position="top"
      requireAsteriskPosition="right"
    />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible=false">取 消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="saveChannel">保存</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'DataQuery'
}
</script>
<script setup lang="ts">
import { Channel, FormConfig, FormRef, ProjectDeviceItem } from '@/types';
import { computed,defineExpose, ComputedRef, getCurrentInstance, onMounted, PropType, reactive, ref, toRefs, watch } from 'vue';
import useStore from '@/store';
import moment from 'moment';
import { ElMessage } from 'element-plus';
import { Rule } from '@suit/components-front/types/form';

const { app } = useStore();
const { proxy }: any = getCurrentInstance()

const props = defineProps({
  channelList: {
    type: Array as PropType<Channel[]>,
    default: () => [],
    required: true
  },
  device: {
    type: Object as PropType<ProjectDeviceItem>,
    default: () => {}
  },
  channelAlert:{
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(['channelChange', 'clickHandle', 'removeHighChart', 'channels','showThresholdBtn','clickAlarm'])

const isStat = ref<boolean>(false); // 是否统计

const activeIndex = ref(props.channelList && props.channelList.length > 0 ? "0" : undefined)
const activeChannel=ref(props.channelList.length > 0 ? props.channelList[0].id : '')
const state = reactive({
  channelForm: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '测点名称',
      span: 11.5,
      maxlength: '255',
      disabled: true,
      rules: [{ required: true, message: '测点名称不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'code',
      label: '测点编码',
      span: 11.5,
      offset: 1,
      maxlength: '255',
      disabled: true,
      rules: [{ required: true, message: '测点编码不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'protocolCode',
      label: '通信编码',
      span: 11.5,
      maxlength: '255',
      placeholder: '请输入通信编码'
    }, {
      tag: 'el-input',
      prop: 'period',
      label: '采集周期',
      span: 11.5,
      offset: 1,
      maxlength: '255',
      placeholder: '请输入采集周期'
    }, {
      tag: 'el-input',
      prop: 'maxLimit',
      label: '上限值',
      span: 11.5,
      maxlength: '30',
      placeholder: '请输入上限值',
      rules: [{validator: validatePass1(), trigger: 'blur'}]
    }, {
      tag: 'el-input',
      prop: 'maxValue',
      label: '最大值',
      span: 11.5,
      offset: 1,
      maxlength: '30',
      placeholder: '请输入最大值',
      rules: [{validator: validatePass3(), trigger: 'blur'}]
    }, {
      tag: 'el-input',
      prop: 'standard',
      label: '基准值',
      span: 11.5,
      maxlength: '255',
      placeholder: '请输入基准值'
    }, {
      tag: 'el-input',
      prop: 'minValue',
      label: '最小值',
      span: 11.5,
      offset: 1,
      maxlength: '30',
      placeholder: '请输入最小值',
      rules: [{validator: validatePass4(), trigger: 'blur'}]
    }, {
      tag: 'el-input',
      prop: 'minLimit',
      label: '下限值',
      span: 11.5,
      maxlength: '30',
      placeholder: '请输入下限值',
      rules: [{validator: validatePass2(), trigger: 'blur'}]
    }, {
      tag: 'el-input',
      prop: 'unit',
      label: '单位',
      span: 11.5,
      offset: 1,
      maxlength: '255',
      placeholder: '请输入单位',
      rules: [{ required: true, message: '单位不能为空'}]
    }] as FormConfig,
    data: {} as Channel,
    isEdit: true
  },
  formRef: {} as FormRef,
  queryParams: {
    statisticMethod: '',
    statisticPeriod: '1',
    unit: 'H'
  } as any,
})
const {
  channelForm,
  formRef,
  queryParams,
} = toRefs(state)

  onMounted(() => {
    getOptions('H');
    if(activeIndex.value!==undefined)
    emits('channelChange', props.channelList[activeIndex.value])
    clickHandle()
  })

  const channel = ref<Channel>({}) ;
  let selectMethod = ref<string>('realTime'); // 统计方式：'realTime' 'history'
  let dialogVisible = ref<boolean>(false);

  watch(
    () => [state.queryParams, selectMethod.value],
    ([queryParamsVal, selectMethodVal]) => {
      emits('removeHighChart');
    },
    {
      deep: true,
      immediate: true
    }
  )

  let isUpdateChannel = ref<boolean>(false);
  watch(
    () => props.channelList,
    (val) => {
      if(val.length > 0) {
        if(JSON.stringify(channel.value) !== '{}' && !channel.value.code) {
          channel.value = state.channelForm.data = val[0];
        } else {
          if(isUpdateChannel.value) {
            const index = val.findIndex((item: any) => item.id === channel.value.id);
            if(index !== -1) channel.value = val[index];
            isUpdateChannel.value = false;
          } else {
            const index = val.findIndex((item: any) => item.code === channel.value.code);
            channel.value = state.channelForm.data = index !== -1 ? val[index] : val[0];
          activeChannel.value = channel.value.id;
          }
        }
      } else {
        channel.value = state.channelForm.data = {}
        activeChannel.value =''
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  let searchConfig: ComputedRef<FormConfig> = computed(() => {
    let list = [
      {
        tag: 's-select',
        prop: 'statisticMethod',
        placeholder: '请选择统计方式',
        options: app.dictMap['statistic_method'].map((i: any) => ({ label: i.name, value: i.code})),
        disabled: selectMethod.value === 'realTime' || !isStat.value
      },
      {
        tag: 's-select',
        prop: 'statisticPeriod',
        placeholder: '请选择',
        options: periodList.value,
        disabled: selectMethod.value === 'realTime' || !isStat.value
      },
      {
        tag: 's-select',
        prop: 'unit',
        placeholder: '请选择单位',
        options: [
          { label: '天', value: 'D' },
          { label: '小时', value: 'H'},
          { label: '分钟', value: 'M' },
          { label: '秒', value: 'S' }
        ],
        disabled: selectMethod.value === 'realTime' || !isStat.value,
        onChange: getOptions
      }
    ] as FormConfig;
    if(state.queryParams.unit === 'D') {
      list[1] = {
        tag: 'el-input',
        prop: 'statisticPeriod',
        placeholder: '统计周期',
        disabled: !isStat.value,
      }
    }
    getOptions(state.queryParams.unit)
    return list
  })


  let stockDate = computed(() => {
    const now = new Date();
    const year = now.getFullYear(); //得到年份
    let month = now.getMonth(); //得到月份
    const date = now.getDate(); //得到日期
    var hour =" 00:00:00"; //默认时分秒 如果传给后台的格式为年月日时分秒，就需要加这个，如若不需要，此行可忽略
    month = month + 1;
    const Month = month.toString().padStart(2, "0");
    const ddate = date.toString().padStart(2, "0");
    var defaultDate = `${year}-${Month}-${ddate}${hour}`;
    return defaultDate;
  })

  const dateList = ref<[any, any]>([
    stockDate.value,
    moment(new Date(stockDate.value).getTime() + 24 * 3600 * 1000).format('YYYY-MM-DD HH:mm:ss')
    // moment().format('YYYY-MM-DD HH:mm:ss')
  ])

  function channelChange(index: any) {
    const channelV = props.channelList[index];
    state.channelForm.data = channelV;
    console.log(channelV,222);
    emits('removeHighChart');
    emits('channelChange', channelV)
  }
  function channelselect(val: any) {
    const channelV = props.channelList.find((item: any) => item.id === val);
    state.channelForm.data = channelV;
    channel.value = channelV;
    emits('removeHighChart');
    emits('channelChange', channelV)
  }
  function ThresholdBtn() {
    emits('showThresholdBtn');
  }
  function AlarmClick() {
    emits('clickAlarm');
  }
  function channelDetailHandle() {
    if(state.channelForm.data.id) {
      dialogVisible.value = true;
    } else {
      ElMessage.warning('请先选择测点');
    }
  }

  // 修改通道参数接口
  let saveLoading = ref<boolean>(false);
  async function saveChannel() {
    state.formRef.validate!(async (valid:any) => {
      if(valid) {
        saveLoading.value = true;
        if(state.channelForm.data.maxLimit) state.channelForm.data.maxLimit = Number(state.channelForm.data.maxLimit);
        if(state.channelForm.data.minLimit) state.channelForm.data.minLimit = Number(state.channelForm.data.minLimit);
        if(state.channelForm.data.maxValue) state.channelForm.data.maxValue = Number(state.channelForm.data.maxValue);
        if(state.channelForm.data.minValue) state.channelForm.data.minValue = Number(state.channelForm.data.minValue);
        const api = await proxy.$api();
        const res = await api.api.deviceRest.saveChannel.request(state.channelForm.data);
        if(res && res.success) {
          saveLoading.value = false;
          ElMessage.success(res.message);
          dialogVisible.value = false;
          isUpdateChannel.value = true;
          clickHandle();
          emits('channels', props.device);
        }
      }
    })
  }

  // 统计周期下拉框的数据
  let periodList = [] as any
  function getOptions(type: string) {
    let options = [] as any;
    let number = 0;
    type = state.queryParams.unit;
    if(type === 'H') {
        number = 24;
    } else if(type === 'M' || type === 'S') {
        number = 60;
    }
    for(let i=0; i <= number; i++) {
      if(number % i === 0) options.push({
        label: i,
        value: i
      })
    }
    periodList.value = options;
  }
  defineExpose({
    clickHandle
  });
  // 查询
  function clickHandle() {
    const isReal = selectMethod.value === 'realTime';
    let params = {
      id: channel.value.id,
      endTime: moment().format('YYYY-MM-DD HH:mm:ss'),
    } as any
    if(isReal) {
      params.beginTime = moment().format('YYYY-MM-DD HH') + ':00:00';
    } else {
      params.beginTime = dateList.value[0];
      params.endTime = dateList.value[1];
      if(isStat.value) {
        if(state.queryParams.statisticMethod === '') {
          ElMessage.error('请选择统计方式')
          return
        } else{
          params.method = state.queryParams.statisticMethod;
        }
        params.period = state.queryParams.statisticPeriod + state.queryParams.unit;
      }
    }
    emits('clickHandle', params, isReal);
  }


  // 大小比较校验
  function validatePass1() {
    return (rule:Rule, value:string, callback:any) => {
      if (state.channelForm.data.minLimit && state.channelForm.data.minLimit >= Number(value) ) {
        callback(new Error('上限值应大于下限值'))
      } else {
        callback()
      }
    }
  }
  function validatePass2() {
    return (rule:Rule, value:string, callback:any) => {
        if (state.channelForm.data.maxLimit && state.channelForm.data.maxLimit <= Number(value) ) {
        callback(new Error('下限值应小于上限值'))
      } else {
        callback()
      }
    }
  }
  function validatePass3() {
    return (rule:Rule, value:string, callback:any) => {
      if ((state.channelForm.data.minValue && state.channelForm.data.minValue >= Number(value)) || (state.channelForm.data.maxLimit && Number(value) >= state.channelForm.data.maxLimit) ) {
        callback(new Error('最大值应大于最小值小于上限值'))
      } else {
        callback()
      }
    }
  }
  function validatePass4() {
    return (rule:Rule, value:string, callback:any) => {
      if ((state.channelForm.data.maxValue && state.channelForm.data.maxValue <= Number(value)) || (state.channelForm.data.minLimit && Number(value) <= state.channelForm.data.minLimit) ) {
        callback(new Error('最小值应小于最大值大于下限值'))
      } else {
        callback()
      }
    }
  }
</script>
<style lang="scss" scoped>
.alert-index{
  // display: flex;
  // justify-content: start;
  // justify-content: end;
  // align-items: center;
  margin-bottom: 5px;
  >div:first-child{
    margin-right: 10px;
  }
  :deep(.el-menu--horizontal.el-menu){
    height: 30px!important;
  }
}
.QueryCon {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 50px;
  width: 100%;
  .channel, .el-radio-group {
    height: 50px;
    background: var(--el-bg-color-list);
    border-radius: 5px;
  }
  .channel {
    width: 20%;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    .el-select {
      width: 100%;
    }
    .channel_detail {
      cursor: pointer;
      margin-left: 10px;
      font-size: 20px;
    }
  }

  .radio-select {
    width: 90%;
  }

  .el-radio-group {
    flex-wrap: nowrap;
    background: var(--el-bg-color-list);
    width: 100%;
    padding: 20px 20px 20px 0;

    .real_radio {
      margin-right: 20px;
    }
    .his_radio {
      margin-right: 10px;
    }

    & > .el-radio, .el-col {
      padding-left: 20px;
    }
    & > .el-row {
      border-left: 1px solid #707070;
      height: 32px;
      width: 90%;
      & > .el-radio {
        padding-left: 20px;
      }
    }

    .disableCheck {
      :deep(.el-checkbox__label), :deep(.el-radio__label) {
        color: var(--el-text-color-placeholder);
      }
    }

    & .el-radio {
      :deep(.el-radio__inner::after){
        box-sizing: content-box;
        border: 1px solid #ffffff;
        background-color: transparent;
        border-radius: 0;
        border-left: 0;
        border-top: 0;
        height: 7px;
        left: 4px;
        top: 1px;
        width: 3px;
        transform-origin: center;
        transform: rotate(45deg);
      }
    }

    :deep(.el-date-editor) {
      width: 15% !important;
      padding: 0;
      border-left: 1px solid #e4e7ed;
      border-right: 1px solid #e4e7ed;
      .el-range__icon {
        display: none;
      }
      .el-icon {
        display: none;
      }
      .el-range-input {
        width: 45%;
      }
      & > .el-range-input:first-child {
        border-left: 1px solid #e4e7ed;
      }
      & > .el-range-input:last-child {
        border-right: 1px solid #e4e7ed;
      }
    }
    :deep(.el-date-editor.el-input__inner) {
      width: 146px;
      margin: 0 10px;
    }

    .el-checkbox {
      margin: 0 9px 0 20px;
      height: 32px;
    }
    :deep(.el-checkbox__label), .el-text, :deep(.el-radio__input.is-checked+.el-radio__label), :deep(.el-radio__label) {
      font-size: 14px;
      font-weight: 550;
      color: var(--el-text-color-primary);
    }

    :deep(.searchBarWrapper) {
      width: 35%;
      .flex {
        width: 100%;
        .searchBarItem {
          height: 32px;
          .el-input .el-input__wrapper {
            height: 32px;
            border-bottom: 1px solid #e4e7ed;
          }

          .el-select {
            min-width: 50px;
          }

          &> div {
            width: 100%;
            .el-select, .el-select__wrapper {
              width: 100%;
            }
          }
        }
        .searchBarItem:first-child {
          width: 50%;
        }
        .searchBarItem:nth-child(2), .searchBarItem:nth-child(3) {
          width: 28%;
        }
        & > div > .el-button {
          display: none;
        }
      }
    }

  }
}
.disfr {
  display: flex;
}
.fc {
  display: flex;
  flex-direction: column;
}
.jc {
  justify-content: center;
}
.ac {
  align-items: center;
}
.afd {
  align-items: flex-end;
}
.jsb {
  justify-content: space-between;
}
.pointer {
  cursor: pointer;
}
.fz14{
  font-size: 14px;
}
.color26{
  color: #262626;
}
.fcc {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  :deep .el-checkbox{
    margin-right: 0 !important;
    height: 14px !important;
  }
}
.ml10{
  margin-left: 10px;
}
.mt3b20{
  margin: 30px 0 20px;
}
.fw6{
  font-weight: 600;
}
</style>
