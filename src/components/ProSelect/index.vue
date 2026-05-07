<!-- 下拉列表 -->
<template>
  <div class="select-list-com">
    <!-- :suffix-icon="IconDropDown" -->
    <el-select
      popper-class="select-list-com-popper-group"
      v-model="optionId"
      :clearable="clearable"
      :multiple="multiple"
      v-bind="$attrs"
      >
      <el-option v-for="(item, index) in optionList" :key="index" :label="item[paramsKey.name]" :value="item[paramsKey.id]"></el-option>
    </el-select>
  </div>
</template>

<script setup lang="ts">
  import { onMounted, reactive, ref, watch, watchEffect,withDefaults } from 'vue'

  import IconDropDown from '../IconDropDown/index.vue'

  // import lib from '@/utils/lib'
  interface ProSelect {
    requestApi: (params: any, signal: AbortSignal) => Promise<any>
    initParam: Record<string, any>
    clearable: boolean
    multiple: boolean
    id: string | number | Array<string | number>
    name: string
    item: Record<string, any> | Array<any>
    paramsKey: { id: string; name: string }
    isResultList: boolean
    defaultOneValue: boolean
    dataList: Array<any>
  }
  const props = withDefaults(defineProps<ProSelect>(), {
    requestApi: () => Promise.resolve({ success: true, result: [] }),
    initParam: () => ({}),
    clearable: true,
    multiple: false,
    id: '',
    name: '',
    item: () => ({}),
    paramsKey: () => ({ id: 'id', name: 'name' }),
    isResultList: true, // 接口返回值是否有list 默认true
    defaultOneValue: true // 默认选中第一个
  })
  const optionList:any = ref([])
  const optionId:any = ref(null)
  const optionName:any = ref(null)
  const optionItem:any = ref(null)
  const emits = defineEmits(['update:id', 'update:name', 'update:item', 'SelectChange'])
  watchEffect(() => {
    optionId.value = props.id
  })
  watch(
    () => optionId.value,
    (value) => {
      if (Array.isArray(value)) {
        // 多选
        const arr:any[] = []
        const arrItem:any[] = []
        value.forEach((item) => {
          optionList.value.forEach((itemCon:any) => {
            if (itemCon[props.paramsKey.id] == item) {
              arr.push(itemCon.name)
              arrItem.push(itemCon)
            }
          })
        })
        optionName.value = arr
        optionItem.value = arrItem
      } else {
        // 单选
        optionItem.value = optionList.value.find((item) => item[props.paramsKey.id] == value)
        optionName.value = optionList.value.find((item) => item[props.paramsKey.id] == value)?.[props.paramsKey.name]
      }
      emits('update:id', value)
      emits('update:name', optionName.value)
      emits('update:item', optionItem.value)
      emits('SelectChange', optionItem.value)
    }
  )
  // watch(
  //   () => props.initParam,
  //   (value, oldValue) => {
  //     if (!lib.utils.isObjectEqual(value, oldValue)) {
  //       cancelApi() // 取消接口
  //       getList()
  //     }
  //   },
  //   {
  //     deep: true
  //   }
  // )
  let controller:any = null
  const getList = () => {
    controller = new AbortController()
    const { signal } = controller
    optionList.value = []
    props
      .requestApi(props.initParam, signal)
      .then((res) => {
        if (res.success) {
          if (props.isResultList) {
            optionList.value = res.result.list
          } else {
            optionList.value = res.result
          }
          // 无值的情况下默认选中第一个值
          if (props.defaultOneValue && props.id == undefined) {
            optionId.value = optionList.value[0][props.paramsKey.id]
          }
        }
      })
      .catch(() => {})
  }
  // const cancelApi = () => {
  //   if (controller) controller.abort()
  // }
  onMounted(() => {
    if (props.dataList) {
      optionList.value = props.dataList
    } else {
      getList()
    }
  })
</script>

<style scoped lang="scss">
  .select-list-com {
    display: inline-block;
    :deep(.el-select) {
      height: 37px;
      background: rgba(0,157,255,0.1);
      border-radius: 4px 4px 4px 4px;
      border: 1px solid rgba(0,157,255,0.6);
      .el-select__wrapper {
        min-height: 37px;
        padding:0;
        // background: url('@/assets/images/selectListBg.png') no-repeat center;
        background: transparent;
        box-shadow: none;
        &.is-focused{
          border:none!important;
          box-shadow: none!important;
        }
        .el-select__input-wrapper {
          height: 37px;
          .el-select__input {
            height: 100%;
            color: #ffffff;
          }
         
        }
        .el-select__selection {
          .el-select__placeholder {
            font-family: 'Alibaba PuHuiTi';
            font-style: normal;
            font-weight: 400;
            line-height: 32px;
            color: #ffffff;
            text-align: center;
            text-transform: none;
          }

          // 没有数据的情况下
          .is-transparent {
            font-family: 'Alibaba PuHuiTi';
            // font-size: 28px;
            color: #ffffff;
          }
          .el-select__selected-item {
            .el-tag.el-tag--info {
              background: rgb(255 255 255 / 30%);
              .el-tag__content {
                font-size: 20px;
                color: #ffffff;
              }
              .el-tag__close {
                color: #ffffff;
              }
            }
          }
        }
        .el-select__suffix {
          .el-icon,
          .el-select__caret {
            font-size: 16px;
            color: #ffffff;
            margin-right: 10px;
            img{
              width: 100%;
            }
          }
        }
      }
    }
  }
</style>
