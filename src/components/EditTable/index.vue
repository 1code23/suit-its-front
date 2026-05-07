<template>
  <div class="table-edit">
    <div class="top">
      <div class="title">
        {{ title }}
      </div>
      <div class="operations">
        <i class="iconfont icon-a-zu19742" @click="addData()"></i>
        <i class="iconfont icon-a-zu19743" @click="deleteData()"></i>
      </div>
    </div>
    <el-table
      ref="editTableRef"
      :data="tableData"
      highlight-current-row
      style="width: 100%"
    >
      <template v-if="type != 'adjustment'">
        <el-table-column type="selection" width="55" />
        <el-table-column type="index" label="序号" width="70" />
        <el-table-column label="值">
          <template #default="scope">
              <!-- type="number" -->
            <el-input
              v-if="type == 'control' || type == 'board_command'"
              v-model.number="scope.row.statusValue"
              placeholder="请输入值"
              maxlength="30"
            ></el-input>
            <el-input
              v-else-if="type == 'status'"
              v-model="scope.row.value"
              type="text"
              placeholder="请输入值"
              maxlength="30"
              @input="handleAlphanumericInput"
              @compositionstart="handleCompositionStart"
              @compositionend="handleCompositionEnd"
            ></el-input>
            <!-- pattern="[a-zA-Z0-9]+" -->
              <!-- @input="scope.row.value = scope.row.value.replace(/[^a-zA-Z0-9]/g, '')" -->
            <el-input
              v-else
              v-model.number="scope.row.value"
              type="number"
              placeholder="请输入值"
              maxlength="30"
            ></el-input>
          </template>
        </el-table-column>
        <el-table-column label="释义">
          <template #default="scope">
            <el-input
              v-model="scope.row.name"
              placeholder="请输入释义"
              maxlength="20"
            ></el-input>
          </template>
        </el-table-column>
        <el-table-column label="复位状态">
          <template #default="scope">
            <el-switch
              @change="changeSwitch(scope.$index)"
              v-model="scope.row.resetState"
              size="small"
            />
            <!-- state -->
          </template>
        </el-table-column>
        <el-table-column label="二维图标" width="150" v-if="type != 'control' && type != 'board_command'">
          <template #default="scope">
            <el-popover
              ref="popoverRef"
              placement="bottom-start"
              :width="570"
              trigger="click"
              popper-class="authority_popover"
            >
              <template #reference>
                <div
                  @click="changeRowIcon(scope.$index)"
                  style="cursor: pointer"
                >
                <div
                    v-if="scope.row.iconCode && !isImage(scope.row.iconCode)"
                    style="display: flex; align-items: center"
                  >
                    <svg-icon
                      color="#999"
                      :icon-class="scope.row.iconCode"
                      style="height: 20px; width: 26px; margin-right: 5px"
                    />
                    <span>{{ scope.row.iconName }}</span>
                  </div>
                  <img
                    v-else-if="isImage(scope.row.iconCode)"
                    :src="app.fileUrl + 'img/' + scope.row.iconCode"
                    class="single-uploader__image"
                  />
                  <svg
                    v-else
                    t="1733899749758"
                    class="icon"
                    viewBox="0 0 1152 1024"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    p-id="1603"
                    width="20"
                    height="20"
                  >
                    <path
                      d="M871.125 433.75a119.85 119.85 0 1 0 0-239.66 119.85 119.85 0 0 0 0 239.66z m209.622-399.318H102.272c-38.955 0-69.93 31.701-69.93 70.656v817.067c0 38.954 30.975 70.656 69.93 70.656h978.475c38.954 0 69.93-31.702 69.93-70.656V105.088c0-38.955-30.976-70.656-69.93-70.656z m-257.28 493.44a42.837 42.837 0 0 0-31.958-15.488c-12.714 0-21.674 5.973-31.957 14.208l-46.677 39.467c-9.728 6.997-17.494 11.733-28.672 11.733a41.301 41.301 0 0 1-27.478-10.24 338.09 338.09 0 0 1-10.752-10.24L511.701 412.075a55.04 55.04 0 0 0-41.685-18.774c-16.725 0-32.213 8.278-41.941 19.499L112.213 793.643V143.53c2.475-16.982 15.702-29.227 32.683-29.227h892.928c17.237 0 31.19 12.757 32.213 29.952l0.726 649.899L823.38 527.872z"
                      p-id="1604"
                      fill="#cccccc"
                    ></path>
                  </svg>

                </div>
              </template>
              <el-switch
                v-model="switchType"
                size="small"
                active-text="图片"
                inactive-text="图标"
              />
              <IconSelect v-if="!switchType" @selected="selected" />
              <el-upload
                ref="singleUploadRef"
                action=""
                v-if="switchType"
                class="single-uploader"
                :show-file-list="false"
                :before-upload="handleBeforeUpload"
                :http-request="uploadImage"
                :on-change="fileChange"
                :auto-upload="false"
              >
                <img
                  v-if="scope.row.iconCode && isImage(scope.row.iconCode)"
                  :src="app.fileUrl + 'img/' + scope.row.iconCode"
                  class="single-uploader__image-upload"
                />
                <el-icon v-else class="single-uploader__plus">
                  <Plus />
                </el-icon>
              </el-upload>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column label="颜色" v-if="type != 'control' && type != 'board_command'">
          <template #default="scope">
            <el-select
              v-model="scope.row.warnColor"
              placeholder="请选择颜色"
              clearable
            >
              <el-option
                v-for="item in colorOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
      </template>
      <template v-if="type == 'adjustment'">
        <el-table-column type="selection" width="55" />
        <el-table-column label="状态值范围">
          <template #default="scope">
            <div style="display: flex; align-items: center">
              <el-input
                v-model.number="scope.row.minValue"
                type="number"
                placeholder="请输入最小值"
                maxlength="30"
              ></el-input>
              <el-input
                style="margin-left: 8px"
                v-model.number="scope.row.maxValue"
                type="number"
                placeholder="请输入最大值"
                maxlength="30"
              ></el-input>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="复位状态值">
          <template #default="scope">
            <el-input
              v-model.number="scope.row.resetValue"
              type="number"
              placeholder="请输入值"
              maxlength="30"
            ></el-input>
          </template>
        </el-table-column>
      </template>
    </el-table>
  </div>
</template>
<script lang="ts">
export default {
  name: 'EditTable'
};
</script>
<script setup lang="ts">
import { PropType, ref, getCurrentInstance } from 'vue';
import { api } from '@/api/api';
import { ElMessage, ElMessageBox } from 'element-plus';
import useStore from '@/store';
const props = defineProps({
  height: {
    type: Number,
    default: 900
  },
  title: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: ''
  },
  tableData: {
    type: Array as PropType<Array<api.MeasurePointConfig>>,
    default: () => []
  }
});

const iconSelectVisible = ref<boolean>(false);
let currIndex = -1;
const emits = defineEmits(['update:tableData']);
let switchType = ref(false);
const colorOptions = [
  { label: '灰色', value: 'gray' },
  { label: '绿色', value: 'green' },
  { label: '蓝色', value: 'blue' },
  { label: '黄色', value: 'yellow' },
  { label: '橙色', value: 'orange' },
  { label: '红色', value: 'red' }
];
//判断图片方法
const isImage = url => {
  if(!url) return
  const imageExtensions = ['jpg', 'png', 'webp', 'gif'];
  return imageExtensions.includes(url?.substring(url.lastIndexOf('.') + 1));
};
const editTableRef = ref();
function addData() {
  let tableData = props.tableData;
  if (props.type == 'adjustment' && tableData.length >= 1) {
    ElMessage.error('遥调量最多有一条');
    return;
  }
  const date = new Date();
  tableData.push({
    value: 0,
    minValue: 0,
    maxValue: 0,
    resetValue: 0,
    statusValue: 0,
    name: '',
    warnColor: '',
    recordCreateDate: date.getTime().toString()
  });
  emits('update:tableData', tableData);
}

function deleteData() {
  let tableData = props.tableData;
  const list = editTableRef.value.getSelectionRows();
  const dates = list.map((item: any) => item.recordCreateDate);
  const tableDataFilter = tableData.filter(
    (item: any) => !dates.includes(item.recordCreateDate)
  );
  emits('update:tableData', tableDataFilter);
}

const changeSwitch = tableIndex => {
  // if (!props.tableData[tableIndex].state) {
  if (!props.tableData[tableIndex].resetState) {
    let tableData1 = props.tableData as Array<any>;
    const allResetStateFalse = tableData1.every(item =>!item.resetState);
    if (allResetStateFalse && tableIndex < tableData1.length) {
      tableData1[tableIndex].resetState = true;
    }
    emits('update:tableData', tableData1);
    ElMessage.error('复位状态值不可全部关闭');
    return;
  }
  let tableData = props.tableData as Array<any>;
  for (const index in tableData) {
    // tableData[index].state = tableIndex === Number(index);
    tableData[index].resetState = tableIndex === Number(index);
  }
  emits('update:tableData', tableData);
};

/**
 * 选择图标后事件
 */
function selected(name: string, item: any) {
  let tableData = props.tableData as Array<any>;
  tableData[currIndex].iconCode = name;
  tableData[currIndex].iconName = item.name;
  tableData[currIndex].images = null;
  emits('update:tableData', tableData);
  iconSelectVisible.value = false;
}

const changeRowIcon = index => {
  currIndex = index;
  iconSelectVisible.value = true;
};
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
async function fileChange(file: any) {
  const ext = file.name.substring(file.name.lastIndexOf('.') + 1);
  const extension =
    ext === 'jpg' || ext === 'png' || ext === 'webp' || ext === 'gif';
  if (!extension) {
    ElMessage.error('只能上传图片');
    return false;
  }
  const isLt2M = file.size / 1024 / 1024 < 2;
  if (!isLt2M) {
    ElMessage.error('上传图片不能大于2M');
    return false;
  }
  const formdata = new FormData();
  formdata.append('attach', file.raw);
  const api = await proxy.$api();
  const res = await api.api.docRest.uploadImg.request(formdata);
  if (res.result) {
    let tableData = props.tableData as Array<any>;
    tableData[currIndex].iconCode = res.result;
    emits('update:tableData', tableData);
  } else {
    ElMessage.error(res.message);
  }
  return true;
}
/**
 * 自定义图片上传
 *
 * @param params
 */
async function uploadImage(options: any): Promise<any> {
  console.log(options, 'options');
}
/**
 * 在 before-upload 钩子中限制用户上传文件的格式和大小
 */
function handleBeforeUpload(file: any) {
  const testmsg = /^image\/(jpeg|png|jpg)$/.test(file.type);
  const isLt2M = file.size / 1024 / 1024 < 2;
  if (!testmsg) {
    ElMessage.warning('请上传图片');
  }
  if (!isLt2M) {
    ElMessage.warning('上传图片不能大于2M');
  }
  return true;
}
const isComposing = ref(false);
const handleAlphanumericInput = (e: Event) => {
  if (isComposing.value) return;
  const target = e.target as HTMLInputElement;
  if (!target) return;
  const start = target.selectionStart || 0;
  const end = target.selectionEnd || 0;
  // 只保留英文字母和数字
  const filteredValue = target.value.replace(/[^a-zA-Z0-9]/g, '');
  target.value = filteredValue;
  target.setSelectionRange(start, end);
  if (proxy && proxy.scope && proxy.scope.row) {
    proxy.scope.row.value = filteredValue;
  }
};
const handleCompositionStart = (e: CompositionEvent) => {
  isComposing.value = true;
  e.preventDefault();
};
const handleCompositionEnd = (e: CompositionEvent) => {
  isComposing.value = false;
  const target = e.target as HTMLInputElement;
  if (target) {
    target.value = target.value.replace(/[^a-zA-Z0-9]/g, '');
  }
};
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '../../styles/elementVar.scss' as *;

.table-edit {
  .top {
    display: flex;
    justify-content: space-between;

    .title {
      font-size: 14px;
      font-weight: 700;
      text-align: left;
      color: var(--el-text-color-secondary);
    }
    .operations {
      i {
        font-size: 20px;
        cursor: pointer;
      }
      .icon-a-zu19742 {
        color: var(--el-color-primary);
        margin-right: 16px;
      }
      .icon-a-zu19743 {
        // color: map.get($icon-color, '');
        color:var(--icon-color-default)
      }
    }
  }

  :deep(.el-table) {
    border: 1px solid var(--el-border-color);
    border-radius: 8px;
    padding: 0 8px;
    padding-bottom: 7px;

    td.el-table__cell,
    th.el-table__cell.is-leaf {
      border-bottom: none;
    }

    th {
      background-color: var(--el-bg-color) !important;
    }

    .el-table__header {
      width: auto !important;
      min-height: 33px !important;
    }

    .el-table__body {
      // -webkit-border-horizontal-spacing: 13px;  // 水平间距
      -webkit-border-vertical-spacing: 10px; // 垂直间距 设置的是行间距
      width: auto !important;

      tbody {
        tr {
          background: rgba(245, 248, 255, 0.85);
          border-radius: 8px;
          -webkit-border-horizontal-spacing: 13px;
        }

        tr.current-row td i,
        tr.current-row:hover td i {
          color: var(--el-text-color-placeholder);
        }

        .el-table__row {
          height: 52px;
          width: 200px;

          > td:first-child {
            border-top-left-radius: 8px;
            border-bottom-left-radius: 8px;
          }

          > td:last-child {
            border-top-right-radius: 8px;
            border-bottom-right-radius: 8px;
          }

          .cell {
            .el-input__inner {
              height: 32px;
              background: var(--el-bg-color);
              border-color: var(--el-border-color);
              border-radius: 4px;
            }

            div {
              display: flex;
              width: 100%;
            }
          }
        }
      }
    }

    .el-table__empty-block {
      background: none;
      min-height: 0;
      width: 0;
    }
  }
}
:deep(.el-switch__action) {
  width: 18px !important;
}
:deep(.el-select__selected-item) {
  display: initial !important;
  width: initial !important;
}
:deep(.el-select__suffix) {
  display: initial !important;
  width: initial !important;
  .el-icon td i {
    color: var(--el-text-color-placeholder) !important;
  }
}
.single-uploader {
  margin-top: 20px;
}
.single-uploader__image {
  width: 30px;
  height: 30px;
  object-fit: contain;
}
.single-uploader__image-upload {
  width: 97px;
  height: 97px;
  object-fit: contain;
}
</style>
