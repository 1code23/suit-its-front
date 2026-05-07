<template>
  <!-- 新增、编辑弹框 -->
<!--  <el-dialog :title="dialogInfo.title" v-model="diaVisible" :close-on-click-modal="false" :destroy-on-close="true" draggable  class="el-dialog_two defect-dialog" @close="close">-->
  <el-drawer v-model="diaVisible" @close="close" :destroy-on-close="true" :close-on-click-modal="false" size="50%" class="_drawer-content">
<!--    <template #header v-if="dialogInfo.ico">-->
<!--      <div class="my-header">-->
<!--        <i class="iconfont" :class="dialogInfo.ico"></i>-->
<!--      </div>-->
<!--    </template>-->
    <template #header>
        <h4>{{ dialogInfo.title }}</h4>
    </template>
    <div class="content">
      <div class="top">
        <el-row>
          <el-col :span="3" class="name">资产大类</el-col>
          <el-col :span="21" class="cont">{{ categoryList[0] ? categoryList[0] : '' }}</el-col>
        </el-row>
        <el-row>
          <el-col :span="3" class="name">资产分类</el-col>
          <el-col :span="21" class="cont">
            <span v-for="(item, index) in categoryList" :key="index">
              {{ item }}
              <i class="iconfont icon-a-lujing22067" v-if="index < categoryList.length - 1"></i>
            </span>
          </el-col>
        </el-row>
      </div>
      <el-form :label-position="'top'" :model="diseaseTypeFormData" :rules="rules" ref="formRef">
        <el-form-item label="缺陷类型名称" prop="name">
          <el-input :disabled="disabled" class="defect" v-model="diseaseTypeFormData.name" placeholder="请输入缺陷类型名称" clearable/>
        </el-form-item>
        <el-form-item label="缺陷类型定义" prop="detail">
          <el-input :disabled="disabled" class="defect" type="textarea" v-model="diseaseTypeFormData.detail" placeholder="请输入描述" clearable/>
        </el-form-item>
        <el-form-item label="缺陷参数" prop="diseaseParamList">
          <template #label>
            <span>缺陷参数</span>
            <el-button type="primary" style="float: right;margin-top: -10px;" @click="addOpDiaeaseParam" :disabled="disabled">新增参数</el-button>
          </template>
          <template #default>
            <el-table :data="diseaseTypeFormData.diseaseParamList" highlight-current-row style="width: 100%" :tooltip-effect="'light'" stripe>
              <el-table-column type="index" label="序号" width="70" />
              <el-table-column label="参数名">
                <template #default="scope">
                  <el-input :disabled="disabled" v-model.number="scope.row.name" placeholder="请输入参数名" maxlength="255"></el-input>
                </template>
              </el-table-column>
              <el-table-column>
                <template #header>
                  <span>参数属性</span>
                  <el-popover placement="top" :width="250" trigger="hover">
                    <template #reference>
                      <i class="iconfont icon-jieshi"></i>
                    </template>
                    <div v-for="(item, index) in tips" :key="index">
                      <span class="name" style="color: var(--el-text-color-placeholder);">{{ item.name }}: </span>
                      <span class="value">{{ item.value }}</span>
                    </div>
                  </el-popover>
                </template>
                <template #default="scope">
                  <el-select v-model="scope.row.attribute" placeholder="请选择参数属性" clearable :disabled="disabled">
                    <el-option
                      v-for="item in diseaseParamOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="单位">
                <template #default="scope">
                  <div v-if="scope.row.attribute === 'boolean'">---</div>
                  <el-select v-else v-model="scope.row.unit" placeholder="请选择单位" clearable :disabled="disabled">
                    <el-option
                      v-for="item in diseaseParamUnitList"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="100">
                <template #default="scope">
                  <el-tooltip effect="light" content="删除" placement="top">
                    <i class="iconfont icon-shanchu1" style="cursor: pointer; color: var(--el-text-color-placeholder);" @click="deleteOpDiseaseParam(scope.row, scope.$index)"></i>
                  </el-tooltip>
                </template>
              </el-table-column>
            </el-table>
          </template>
        </el-form-item>
        <el-form-item label="缺陷等级数" prop="currLevel">
          <el-select v-model="diseaseTypeFormData.currLevel" placeholder="请选择缺陷等级数" @change="changeHandle" class="defect w-50" clearable :disabled="disabled">
            <el-option
              v-for="item in levelList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="缺陷等级设定" prop="diseaseTypeLevelList">
          <el-table :data="diseaseTypeFormData.diseaseTypeLevelList" highlight-current-row style="width: 100%" :tooltip-effect="'light'" stripe>
            <el-table-column label="缺陷等级">
              <template #default="scope">
                <el-input v-model.number="scope.row.name" placeholder="请输入缺陷等级" maxlength="255" clearable :disabled="disabled"/>
              </template>
            </el-table-column>
            <el-table-column label="评判标准描述">
              <template #default="scope">
                <el-input v-model.number="scope.row.detail" placeholder="请输入评判标准描述" maxlength="255" clearable :disabled="disabled"/>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer dialog-footer_center" v-if="!disabled">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="saveOpDiseaseType">保存</el-button>
      </div>
    </template>
  </el-drawer>
<!--  </el-dialog>-->
</template>
<script lang="ts">
export default {
  name: 'DefectDialog'
}
</script>
<script setup lang="ts">
import { api } from '@/api';
import { Dialog, OpDiseaseType } from '@/types';
import { ElForm, ElMessage } from 'element-plus';
import { computed, getCurrentInstance, h, PropType, ref, watch } from 'vue';
const { proxy }: any = getCurrentInstance()

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  dialogInfo: {
    type: Object as PropType<Dialog>,
    default: () => {}
  },
  formData: {
    type: Object as PropType<api.OpDiseaseType>,
    default: () => {
      return {
        detail: '',
        diseaseParamList: [],
        diseaseTypeLevelList: [],
        name: ''
      }
    }
  },
  deviceCategoryId: {
    type: Number || undefined,
    default: null
  },
  categoryList: {
    type: Array as PropType<string[]>,
    default: () => ['土建结构']
  }
})

const emits = defineEmits(['getTypeData', 'update:visible'])

  const diaVisible = computed(() => {
    return props.visible
  })

  function close() {
    emits('update:visible', false)
  }

  const disabled = computed(() => {
    return props.dialogInfo.type === 'check'
  })

  const rules = ref<any>({
    name: [{ required: true, message: '请输入缺陷类型名称', trigger: 'blur' }],
    detail: [{ required: false, message: '请输入描述', trigger: 'blur' },],
    diseaseParamList: [{ required: true, message: '缺陷参数不能为空', trigger: 'blur' },],
    diseaseTypeLevelList: [{ required: true, message: '缺陷等级设定不能为空', trigger: 'blur' },],
    currLevel: [{ required: true, message: '请选择缺陷等级数', trigger: 'change' },]
  })

  const tips = [
    {name: '数值型', value: '通过数值来量化缺陷'},
    {name: '布尔型', value: '仅通过是/否来定义缺陷'},
  ]
  const levelList = [
    {label: '1级', value: 1},
    {label: '2级', value: 2},
    {label: '3级', value: 3},
    {label: '4级', value: 4},
    {label: '5级', value: 5}
  ]
  // let currLevel = ref<number>()
  let diseaseTypeLevelList = []
  function changeHandle(val: number) {
    // currLevel.value = val
    diseaseTypeFormData.value.currLevel = val
    const levelList = diseaseTypeFormData.value.diseaseTypeLevelList
    let list = levelList ? levelList : []
    if(list.length < val) {
      const length = list.length;
      for(let i = length; i < val - length; i++) {
        list.push({name: '', detail: ''})
      }
      diseaseTypeFormData.value.diseaseTypeLevelList = [...list]
    } else {
      diseaseTypeFormData.value.diseaseTypeLevelList = list.slice(0, val)
    }
  }

  // 保存缺陷类型
  let saveLoading = ref<boolean>(false);
  let diseaseTypeFormData = ref<OpDiseaseType>({ })
  async function saveOpDiseaseType() {
    // 做非空判断
    proxy.$refs.formRef.validate(async(valid: boolean) => {
      if(valid) {
        if(!diseaseTypeFormData.value.diseaseTypeLevelList?.length) {
          ElMessage.error('缺陷类型等级设定不能为空！！')
          return
        } else {
          const isNull = diseaseTypeFormData.value.diseaseTypeLevelList.some((item) => item.name && item.detail)
          if(!isNull) {
            ElMessage.error('缺陷类型等级和评定标准描述不能为空！！')
            return
          }
        }
        if(!diseaseTypeFormData.value.diseaseParamList?.length) {
          ElMessage.error('缺陷参数不能为空！！')
          return
        } else {
          const isNull = diseaseTypeFormData.value.diseaseParamList.some((item) => {
            if(!item.name) {
              ElMessage.error('缺陷参数名称不能为空！！')
              return false
            }
            if(!item.attribute) {
              ElMessage.error('缺陷参数属性不能为空！！')
              return false
            } else {
              if(item.attribute === 'number' && !item.unit) {
                ElMessage.error('缺陷参数餐位不能为空！！')
                return false
              }
            }
            return true
          })
          if(!isNull) return
        }
        saveLoading.value = true;
        diseaseTypeFormData.value.deviceCategoryId = props.deviceCategoryId
        let formData = JSON.parse(JSON.stringify(diseaseTypeFormData.value))
        delete formData.currentLevel
        const api = await proxy.$api();
        const res = await api.api.opDiseaseTypeRest.saveAll.request(formData);
        if(res && res.success) {
          ElMessage.success(res.message);
          emits('getTypeData');
          saveLoading.value = false;
          close();
        } else {
          saveLoading.value = false;
          ElMessage.error(res.message);
        }
      }
    })
  }

  // 编辑和查看时获取缺陷参数和缺陷等级
  watch(() => props.visible, (newVal) => {
    if(newVal) {
      diseaseTypeFormData.value = {...props.formData}
      if(props.formData && props.formData.id) {
        const id = props.formData.id
        getOpDiseaseParamList(id)
        getOpDiseaseTypeLevelList(id)
      }
    }
  }, {deep: true, immediate: true})



  // 获取缺陷参数
  const diseaseParamOptions = [
    {label: '数值型', value: 'number'},
    {label: '布尔型', value: 'boolean'}
  ]
  const diseaseParamUnitList = [
    {label: '米(m)', value: 'm'},
    {label: '升/每分钟(L/min)', value: 'L/min'}
  ]
  async function getOpDiseaseParamList(diseaseTypeId: number) {
    const api = await proxy.$api();
    const res = await api.api.opDiseaseParamRest.list.request({
      currPage: 1,
      pageSize: 1000,
      params: {diseaseTypeId}
    });
    if(res && res.success) {
      diseaseTypeFormData.value.diseaseParamList = res.result.list.length ? res.result.list.map((item: any) => {
        delete item.id
        return {...item}
      }) : [];
    } else {
      if(res) ElMessage.error(res.message);
    }
  }

  // 删除缺陷参数
  function deleteOpDiseaseParam(val: any, index: number) {
    if(!disabled.value) {
      diseaseTypeFormData.value.diseaseParamList?.splice(index, 1)
    }
  }

  // 添加缺陷参数
  function addOpDiaeaseParam() {
    diseaseTypeFormData.value.diseaseParamList?.push({
      name: '',
      attribute: '',
      unit: ''
    })
  }

  // 获取缺陷等级
  async function getOpDiseaseTypeLevelList(diseaseTypeId: number) {
    const api = await proxy.$api();
    const res = await api.api.opDiseaseTypeLevelRest.list.request({
      currPage: 1,
      pageSize: 1000,
      params: {opDiseaseTypeId: diseaseTypeId}
    });
    if(res && res.success) {
      diseaseTypeFormData.value.diseaseTypeLevelList = diseaseTypeLevelList = res.result.list.length ? res.result.list.map((item: any) => {
        delete item.id
        return {...item}
      }) : [];
      diseaseTypeFormData.value.currLevel = res.result.total ? res.result.total : null;
    } else {
      if(res) ElMessage.error(res.message);
    }
  }
</script>
<style lang="scss" scoped>
:deep(.el-table) {
  margin-top: 0 !important;
}
.icon-jieshi {
  color: var(--el-text-color-placeholder);
  cursor: pointer;
  margin-left: 10px;
}

:deep(.el-form-item) {
  .el-form-item__content .defect {
    width: 100% !important;
  }
}

.content {
  .top {
    .el-row {
      margin-bottom: 20px;

      &:last-child {
        margin-bottom: 0;
      }

      .el-col {
        font-size: 14px;

        .icon-a-lujing22067 {
          font-size: 12px;
          margin: 0 5px;
        }
      }

      .name {
        font-weight: 700;
      }
    }

  }
}
</style>
<style lang="scss">
._drawer-content {
  .el-drawer__header {
    background: #FAFAFA;
    margin-bottom: 0 !important;
    color: #333333 !important;
    padding-top: 0;
    line-height: 50px;
    h4 {
      margin: 0;
    }
  }
  .el-form-item__label {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    > span {
      flex: 1;
    }
    > button {
      flex-shrink: 0;
    }
  }
  .w-50.el-select .el-select__wrapper {
    width: 50%;
  }
}
</style>
