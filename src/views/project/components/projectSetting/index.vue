<template>
  <!-- 设置投影坐标系 -->
  <el-dialog :title="title" :modelValue="visible" :close-on-click-modal="false" class="el-dialog_locationS" draggable @close="close">
    <template #header v-if="icon" >
      <div class="my-header">
        <i class="icon iconfont" :class="icon"></i>
        <h4>{{ title }}</h4>
      </div> 
    </template>
    <!-- 展示平台、用户名、项目名称 -->
    <div class="miniTitle title1">
      <i class="icon iconfont icon-a-zu24530" style="font-size: 14px; color: var(--el-color-primary);"></i>
      服务器设置
    </div>
    <div class="show" v-if="isEdit">
      <s-form
        :list="formList"
        v-model="bimForm"
        :isEdit="platform.isEdit"
        :formRef="platformRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
        class="plat_form"
      />
    </div>
    <!-- 绑定bimrun项目 -->
    <div class="bind" v-else>
      <div class="title">
        <i class="iconfont icon-zhanghaobangding"></i>
        绑定bimrun项目
      </div>
      <el-radio-group v-model="radio">
        <el-radio label="newPro">生成新项目</el-radio>
        <el-radio label="importPro">导入项目</el-radio>
      </el-radio-group>
      <!-- 平台信息 -->
      <div class="platformInfo" v-if="radio === 'importPro'">
        <span class="small_title">一、平台信息</span>
        <div class="infoDiv">
          <s-form
            :list="formList"
            v-model="bimForm"
            :isEdit="platform.isEdit"
            :formRef="platformRef"
            label-width="100px"
            label-position="top"
            requireAsteriskPosition="right"
            class="plat_form"
          />
          <el-button type="primary" :loading="loading" @click="getUnBindProjectList()">查询</el-button>
        </div>
      </div>
      <!-- 选择项目 -->
      <div class="project" v-if="radio === 'importPro' && isShowProjectL">
        <span class="small_title">二、选择项目</span>
        <div class="selec">
          <SelectSearch ref="searchRef" :optionsList="bimProjectList" :left="20" :placeholder="'请选择项目'" @onQuery="getBimProjectInfo" :valueKey="'projectId'"/>
        </div>
      </div>
    </div>
    
    <!-- 设置投影坐标系 -->
    <div class="projection" v-if="isShowProjection || radio === 'newPro' || isEdit">
      <div class="title projectionTitle" v-if="!isEdit">
        <i class="iconfont icon-zhanghaobangding"></i>
        设置投影坐标系
      </div>
      <el-form
        :rules="bimRules"
        ref = "proFormRef"
        :model="bimForm"
        label-position="top"
        label-width="80px"
        requireAsteriskPosition="left"
      >
        <!-- <el-row justify="space-between">
          <el-col :span="8">
            <el-form-item label="经度" prop="location.longitude" class="textInput">
              <el-input v-model="bimForm.location.longitude" type="number" placeholder="经度"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="纬度" prop="location.latitude"  class="textInput">
              <el-input v-model="bimForm.location.latitude" type="number" placeholder="纬度"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="5.5">
            <PositionSelect 
              :title="title" 
              :location="bimForm.location" 
              :isChoose="isChoose" 
              :customRules="mapRules" 
              :mapType="'select'" 
              @getLocation="getLonLat" 
              v-if="visible"
            />
          </el-col>
        </el-row> -->
        <div class="miniTitle title2">
          <i class="icon iconfont icon-a-lujing22039" style="font-size: 14px; color: var(--el-color-primary);"></i>
          原点设置
        </div>
        <el-row>
            <el-form-item label="经度" prop="location.longitude" class="textInput" require-asterisk-position="left">
              <el-input v-model="bimForm.location.longitude" type="number" placeholder="经度"></el-input>
            </el-form-item>
          </el-row>
          <el-row>
            <el-form-item label="纬度" prop="location.latitude"  class="textInput">
              <el-input v-model="bimForm.location.latitude" type="number" placeholder="纬度"></el-input>
            </el-form-item>
        </el-row>
        <el-row>
          <el-form-item label="高度" prop="location.height" class="textInput">
            <el-input v-model="bimForm.location.height" type="number" placeholder="高度"></el-input>
          </el-form-item>
        </el-row>
        <!-- <el-row>
          <el-form-item label="X" prop="xDeg" class="textInput">
            <el-input v-model="bimForm.location.xDeg" type="number" placeholder="X"></el-input>
          </el-form-item>
        </el-row>
        <el-row>
          <el-form-item label="Y" prop="yDeg" class="textInput">
            <el-input v-model="bimForm.location.yDeg" type="number" placeholder="Y"></el-input>
          </el-form-item>
        </el-row>
        <el-row>
          <el-form-item label="Z" prop="zDeg" class="textInput">
            <el-input v-model="bimForm.location.zDeg" type="number" placeholder="Z"></el-input>
          </el-form-item>
        </el-row> -->
        <div class="miniTitle title3">
          <i class="icon iconfont icon-a-zu24531"></i>
          坐标系设置
        </div>
        <el-row>
          <el-col>
            <el-form-item label="投影" prop="proj4Code">
              <el-select
                v-model="bimForm.proj4Code"
                filterable
                clearable
                placeholder="请选择投影方式"
              >
                <el-option
                  v-for="(item, index) in perjectionList"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-form-item label="抵偿高程" prop="compensatingLevelSurface" class="textInput">
            <el-input-number v-model="bimForm.compensatingLevelSurface" :controls="controls" placeholder="抵偿高程"/>
          </el-form-item>
        </el-row>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取消</el-button>
        <el-button type="primary" @click="saveBimProjectInfo">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'ProjectSetting'
}
</script>
<script setup lang="ts">
import { PropType, getCurrentInstance, onMounted, reactive, ref, toRefs, computed, watch } from 'vue';
import { FormConfig, FormRef, modelMoveForm, Platform, Pro4ListQuery, ProjectItem, UnBindProjectQuery } from '@/types';
import { ElForm, ElMessage } from 'element-plus';
import { api } from '@/api/api';
import useStore from '@/store';

const { proxy }:any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  project: {
    type: Object as PropType<ProjectItem>,
    default: () => {}
  },
  visible: {
    type: Boolean,
    default: false
  }
})
const emits = defineEmits(['update:visible'])

const state = reactive({
  bimForm: {
    matrix: [],
    location: {
      longitude: undefined,
      latitude: undefined,
      height: undefined,
      // xDeg: undefined,
      // yDeg: undefined,
      // zDeg: undefined
    },
    proj4Code: '',
    name: '',
    projectId: undefined
  } as modelMoveForm,
  platformRef: {} as FormRef
})
const {
  bimForm,
  platformRef
} = toRefs(state)
   
  const bimRules = {
    "location.longitude": [{ required: true, message: '请输入经度' }],
    "location.latitude": [{ required: true, message: '请输入纬度'}],
    "location.height": [{ required: true, message: '请输入高度' }]
  }
  // const mapRules = {
  //   provinceId: { required: false},
  //   cityId: { required: false},
  //   countyId: { required: false},
  //   streetId: { required: false},
  //   detailAddress: { required: false},
  // }
  // let isChoose = ref<boolean>(false);
  let radio = ref<string>('newPro');
  let isEdit = ref<boolean>(false);
 
  const formList = computed(() => {
    let list = [{
      tag: isEdit.value ? 'el-input' : 's-select',
      prop: isEdit.value ? 'platformName' : 'bimrunUrl',
      label: '平台名称：',
      span: isEdit.value ? 13 : 24,
      disabled: isEdit.value,
      placeholder: '请选择平台名称',
      valueKey: 'id',
      options: app.dictMap['bim_url'] ? app.dictMap['bim_url'].map((i: any, index: number) => ({ label: i.name, value: i, id: index})) : [],
      rules: isEdit.value? [] : [{ required: true, message: '平台名称不能为空'}]
    }, {
      tag: 'el-input',
      prop: 'userName',
      label: '用户名：',
      span: isEdit.value ? 8 : 13,
      disabled: isEdit.value,
      placeholder: '请输入用户名',
      maxlength: "30",
      rules: isEdit.value? [] : [{ required: true, message: '请填写用户名'}]
    }, {
      tag: 'el-input',
      prop: isEdit.value ? 'name' : 'password',
      label: isEdit.value ? '项目名称：' : '密码：',
      span: isEdit.value ? 24 : 8,
      disabled: isEdit.value,
      placeholder: isEdit.value ? '项目名称' : '密码',
      maxlength: "30",
      type: isEdit.value ? 'text' : 'password',
      showPassword: !isEdit.value,
      rules: isEdit.value? [] : [{ required: true, message: '请填写密码'}]
    }]
    return list
  })
  let platform = ref({
    // list: formList.value,
    data: {} as Platform,
    isEdit: true
  })

  watch(
    () => radio.value,
    (newVal) => {
      if(newVal === 'newPro') {
        state.bimForm = {
          location: {
            longitude: props.project.longitude,
            latitude: props.project.latitude
          },
          projectId: props.project.id
        }
      } else {
        state.bimForm = {
          location: {},
          projectId: props.project.id
        }
      }
    },
    {
      deep: true,
      immediate: false
    }
  )

  onMounted(() => {
    bimProjectInfo(props.project);
  })

  // function getLonLat(val: any) {
  //   state.bimForm.location.longitude = val.longitude;
  //   state.bimForm.location.latitude = val.latitude;
  // }

  // 获取bim项目信息，包含投影及项目转换矩阵等
  let title = ref<string>('项目设置');
  let icon = ref<string>('icon-a-zu19992');
  async function bimProjectInfo(project: ProjectItem) {
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.bimProjectInfo.request({projectId: project.id});
    if(res && res.success) {
      if(res.result) {
        state.bimForm = res.result;
        isEdit.value = res.result ? true : false;
        if(res.result) proj4List({projectId: res.result.projectId})
        if(!res.result.location) {
          if(project.longitude && project.latitude){
            state.bimForm.location = {
              longitude: project.longitude||undefined,
              latitude: project.latitude||undefined,
              height: undefined,
              // xDeg: undefined,
              // yDeg: undefined,
              // zDeg: undefined
            }
          } else {
            state.bimForm.location = {
              longitude: undefined,
              latitude: undefined,
              height: undefined,
              // xDeg: undefined,
              // yDeg: undefined,
              // zDeg: undefined
            }
          }
        }
        // if(!res.result.matrix) state.bimForm.matrix = [];
        // if(!res.result.proj4Code) state.bimForm.proj4Code = '';
        if(isEdit.value) {
          title.value = '设置投影坐标系';
          icon.value = 'icon-zhanghaobangding';
        }
      }else{
        state.bimForm = {
          matrix: [],
          location: {
            longitude: project.longitude||undefined,
            latitude: project.latitude||undefined,
            height: undefined,
            // xDeg: undefined,
            // yDeg: undefined,
            // zDeg: undefined
          },
          proj4Code: '',
          name: project.name ? project.name : "",
          projectId: project.id
        }
        
      }
    }
  }

  // 保存bim项目详细信息，返回bim项目ID
  const proFormRef = ref<InstanceType<typeof ElForm>> ()
  const controls = false;
  async function saveBimProjectInfo() {
    proFormRef.value?.validate(async (valid:any)=>{
      if(valid){
        state.bimForm.location.longitude = Number(state.bimForm.location.longitude)
        state.bimForm.location.latitude = Number(state.bimForm.location.latitude)
        state.bimForm.location.height = Number(state.bimForm.location.height)
        // state.bimForm.location.xDeg? state.bimForm.location.xDeg = Number(state.bimForm.location.xDeg): delete state.bimForm.location.xDeg;
        // state.bimForm.location.yDeg? state.bimForm.location.yDeg = Number(state.bimForm.location.yDeg): delete state.bimForm.location.yDeg;
        // state.bimForm.location.zDeg? state.bimForm.location.zDeg = Number(state.bimForm.location.zDeg): delete state.bimForm.location.zDeg;
        if(state.bimForm.proj4Code === undefined) {
          state.bimForm.proj4Code = ''
        }
        delete state.bimForm.bimrunUrl
        delete state.bimForm.label
        if(radio.value !== 'importPro') {
          delete state.bimForm.name
          delete state.bimForm.userName
          delete state.bimForm.password
          delete state.bimForm.platformName
          delete state.bimForm.platformUrl
        }
        if(!state.bimForm.password) state.bimForm.name = props.project.name
        if(state.bimForm.compensatingLevelSurface === null) delete state.bimForm.compensatingLevelSurface
        console.log(state.bimForm);
        
        const api = await proxy.$api();
        const res = await api.api.bimTransRest.saveBimProject.request(state.bimForm);
        if(res && res.success) {
          ElMessage.success(res.message);
          close();
        } else {
          if(res) ElMessage.error(res.message);
        }
      }
    })
  }

  // 获取未绑定的项目
  let bimProjectList = ref<any[]>([]);
  let isShowProjectL = ref<boolean>(false);
  let isShowProjection = ref<boolean>(false);
  let loading = ref<boolean>(false);
  async function getUnBindProjectList() {
    state.bimForm.platformUrl = state.bimForm.bimrunUrl?.code;
    state.bimForm.platformName = state.bimForm.bimrunUrl?.name;
    // 重置项目列表
    bimProjectList.value = [];
    const { platformUrl, platformName, userName, password, bimrunUrl } = state.bimForm
    state.bimForm = { platformUrl, platformName, userName, password, bimrunUrl, location: {
      longitude: undefined,
      latitude: undefined,
      height: undefined,
      // xDeg: undefined,
      // yDeg: undefined,
      // zDeg: undefined
    }}
    if(radio.value === 'importPro' && isShowProjectL.value) proxy.$refs.searchRef.resetQuery({});
    loading.value = true;
    const form = {
      platformUrl: state.bimForm.platformUrl,
      userName: state.bimForm.userName,
      password: state.bimForm.password
    } as api.BimProjectBindDto
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.getUnBindProjectList.request(form);
    if(res && res.success) {   
      loading.value = false;
      bimProjectList.value = res.result.map((item: any) => {
        return {
          ...item,
          bimprojectId: item.projectId,
          label: item.name
        }
      });
      isShowProjectL.value = true;
    } else {
      loading.value = false;
    }
  }


  // 获取bim项目信息，包含投影及项目转换矩阵等
  function getBimProjectInfo(bimProject: modelMoveForm) {
    state.bimForm = Object.assign({}, state.bimForm, bimProject);
    if(bimProject){
      if(!bimProject.location) {
        if(props.project.longitude && props.project.latitude){
          state.bimForm.location = {
            longitude: props.project.longitude||undefined,
            latitude: props.project.latitude||undefined,
            height: undefined,
            // xDeg: undefined,
            // yDeg: undefined,
            // zDeg: undefined
          }
        } else {
          state.bimForm.location = {
            longitude: undefined,
            latitude: undefined,
            height: undefined,
            // xDeg: undefined,
            // yDeg: undefined,
            // zDeg: undefined
          }
        }
      }
      state.bimForm.projectId = props.project.id;
      // if(!bimProject.matrix) state.bimForm.matrix = [];
      // if(!bimProject.proj4Code) state.bimForm.proj4Code = '';
    }else{
      state.bimForm = {
        ...state.bimForm,
        matrix: [],
        location: {
          longitude: props.project.longitude||undefined,
          latitude: props.project.latitude||undefined,
          height: undefined,
          // xDeg: undefined,
          // yDeg: undefined,
          // zDeg: undefined
        },
        proj4Code: '',
        name: props.project.name ? props.project.name : "",
        projectId: props.project.id
      }
    }
    isShowProjection.value = true;
    // 获取投影数据
    proj4List({
      userName: state.bimForm.userName,
      password: state.bimForm.password,
      platformUrl: state.bimForm.platformUrl
    });
  }

  // 获取投影方式列表
  let perjectionList = ref<any[]>([]);
  async function proj4List(pro4ListQuery: Pro4ListQuery) {
    const api = await proxy.$api();
    const res = await api.api.bimTransRest.proj4List.request(pro4ListQuery);
    if(res && res.success) {
      perjectionList.value = res.result.map((item: any) => {
        return {
          label: item.name,
          value: item.proj4Code
        }
      });
    }
  }

  // 关闭弹框
  function close() {
    isShowProjectL.value = false;
    emits('update:visible', false);
  }
</script>
<style lang="scss" scoped>
.el-dialog_locationS {
  .projection {
    .el-row:first-child {
      .el-col:nth-child(2) .el-form-item--default {
        margin-top: 0;
      }
      .el-col:last-child div {
        margin-top: 30px;
        float: right;
      }
    }
    .el-row .el-col {
      margin-top: 30px;
      .el-select-v2 {
        width: 100%;
      }
    }

    .projectionTitle {
      margin-top: 30px;
    }
  }
  .miniTitle{
    color: var(--el-color-primary);
    margin-bottom: -10px;
  }
  .title1 {
    margin-top: 20px;
    margin-bottom: 14px;
  }
  .title3{
    margin-top: 30px;
  }
  .show {
    width: 414px;
    height: 185px;
    background: var(--el-bg-color-list);
    padding: 12px 20px 15px 20px;
    margin-bottom: 30px;

    :deep(.plat_form) {

      &> .el-row:last-child {
        .el-col:first-child, .el-col:nth-child(2) {
          .el-form-item--default {
            margin-top: 0 !important;
          }
        }
      }

      &>.el-row {
        .el-col {
          .el-form-item--default {
            .el-form-item__content .el-input.el-input--default {
              width: 170px !important;
            }
          }

          &:last-child {
            &>.el-form-item--default:first-child {
              .el-form-item__content .el-input.el-input--default {
                width: 378px !important;
              }
            }
          }
        }

      }
    }
  }

  .bind, .projection {
    .title {
      font-size: 14px;
      font-weight: 400;
      color: var(--el-color-primary);
    }
  }

  .bind {
    :deep(.el-radio-group) {
      .el-radio {
        margin-right: 108px;
        height: 45px;
        align-items: flex-end;

        .el-radio__input.is-checked+.el-radio__label {
          color: var(--el-text-color-secondary);
        }
      }
    }

    .small_title {
      font-size: 14px;
      font-weight: 400;
      color: var(--el-text-color-secondary);
      display: inline-block;
      margin-top: 30px;
      margin-bottom: 15.56px;
    }
    .platformInfo {
      .infoDiv {
        width: 100%;
        height: 261px;
        background: var(--el-bg-color-list);
        padding: 25px 24px 20.5px 24px;
        text-align: center;

        // .el-form {
        :deep(.plat_form) {

          &> .el-row:last-child .el-col:first-child .el-form-item--default {
            margin-top: 0 !important;
          }

          &>.el-row {
            .el-col {
              .el-form-item--default {
                .el-form-item__content .el-input.el-input--default {
                  width: 170px !important;
                }
              }

              &:first-child {
                &>.el-form-item--default:first-child {
                  .el-form-item__content .el-input.el-input--default {
                    width: 378px !important;
                  }
                }
              }
            }
          
          }

          &>.el-row:last-child {
            .el-col {
              .el-form-item--default {
                // margin-top: 0 !important;
                margin-top: 27px !important;
              }
            }
          }
        }

        .el-button {
          margin-top: 24px;
        }
      }
    }
  }

  .projection {
    .title {
      margin-bottom: 20.56px;
    }
  }
}
</style>