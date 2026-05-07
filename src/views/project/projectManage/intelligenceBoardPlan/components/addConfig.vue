<template>
  <div>
    <div class="btnBox disfr jfd ac">
      <el-button type="info" @click="backHandle">返回</el-button>
      <el-button type="primary" @click="saveConfig">保存配置</el-button>
    </div>
    <div>
      <el-form
        ref="singleConfigFormRef"
        :model="configForm"
        label-width="112px"
        :rules="strategyConfigRules"
      >
      <!-- :rules="strategyConfigRules" -->
        <div class="controlBox">
          <el-form-item label="常规管控方式" prop="locationType">
            <el-radio-group
              v-model="configForm.locationType"
              style="width: 100% !important"
              @change="resetConfig"
            >
              <el-radio
                v-for="(item, index) in locationTypeDict"
                :key="index"
                :label="item.name"
                :value="item.code"
                >{{ item.name }}</el-radio
              >
            </el-radio-group>
          </el-form-item>
        </div>
        <div
          class="deviceBox"
          v-show="configForm.locationType == 'monitor_num_control'"
        >
          <el-form-item label="监测源设备" prop="space">
            <div class="disfr ac">
              <el-input
                v-model="selectedSpace.name"
                placeholder="选择空间"
                readonly
                clearable
                style="width: 200px !important; margin-right: 5px"
                @click="checkstructure"
              />
              <!-- <el-select
                v-model="selectedSpace.name"
                multiple
                collapse-tags
                collapse-tags-tooltip
                placeholder="Select"
                style="width: 200px"
                readonly
                @click="checkstructure"
                >
                <el-option
                    v-for="item in locationTypeDict"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                />
                </el-select> -->
              <el-tree-select
                style="width: 240px !important; margin: 0 5px"
                v-model="queryParams.deviceTypeId"
                clearable
                placeholder="请选择测控设备类型"
                :data="monitoringManagementList"
                @change="getDeviceList"
              />
              <el-select
                v-model="queryParams.deviceId"
                placeholder="请选择设备"
                style="width: 240px !important; margin: 0 5px 0 0"
                @change="getChannelList"
              >
                <el-option
                  v-for="item in deviceList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
              <el-select
                v-model="queryParams.deviceParams"
                placeholder="请选择参数名称"
                style="width: 240px !important"
                @change="changeDeviceParams"
              >
                <el-option
                  v-for="item in channelList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </div>
          </el-form-item>
        </div>
      <div class="desc-content">
        <div class="desc-header">
          <div class="desc-title">
            {{
              configForm.locationType == 'monitor_num_control'
                ? '监测数据管控'
                : '定时管控'
            }}
          </div>
          <div class="pointer color4f7 fz12 prr20 fw7" @click="addRuleNotIntelligence">
            新增一行
          </div>
        </div>
        <!-- 非情报板类型 -->
        <div class="desc-container" v-if="!deviceTypeArray.includes(categoryInfo.deviceTypeCode)">
          <div class="strategyCur">
            <div>{{configForm.locationType == 'timed_control' ? '时间段' : (channelType(queryParams.deviceParams)=='status'?'源设备遥信值':'源设备遥测值')}}</div>
            <div>目标测控参数</div>
            <div>命令值</div>
            <div style="padding: 0 40px 0 0px;">操作</div>
          </div>
          <div
            class="strategy-content"
             :style="{
             'max-height': configForm.locationType == 'timed_control'? '240px': '100px'}"
            v-if="configForm.ruleList && configForm.ruleList.length > 0"
          >
            <template v-for="(item, index) in configForm.ruleList.filter(item => !item.useDel)" :key="index">
              <div class="rule-content">
                <!-- 时间段 -->
                <div v-if="configForm.locationType == 'timed_control'" class="disfr ac">
                  <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.startHour"
                  >
                    <el-select
                      v-model="item.startHour"
                      placeholder="时"
                      style="width: 63px !important;margin-left: -112px;"
                    >
                      <el-option
                        v-for="ite in hourArray"
                        :key="ite.id"
                        :label="ite.name"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                  <span style="margin-left:-50px;">时</span>
                   <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.startMinute"
                  >
                    <el-select
                      v-model="item.startMinute"
                      placeholder="分"
                      style="width: 63px !important;margin-left: -110px;"
                    >
                      <el-option
                        v-for="ite in minuteArray"
                        :key="ite.id"
                        :label="ite.name"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                  <div style="margin-left: -50px;width: 30px;">分--</div>
                   <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.endHour"
                  >
                    <el-select
                      v-model="item.endHour"
                      placeholder="时"
                      style="width: 63px !important;margin-left: -112px;"
                    >
                      <el-option
                        v-for="ite in hourArray"
                        :key="ite.id"
                        :label="ite.name"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                   <span style="margin-left:-50px;">时</span>
                   <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.endMinute"
                  >
                    <el-select
                      v-model="item.endMinute"
                      placeholder="分"
                      style="width: 63px !important;margin-left: -112px;"
                    >
                      <el-option
                        v-for="ite in minuteArray"
                        :key="ite.id"
                        :label="ite.name"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                   <span style="margin-left:-50px;">分</span>
                </div>
                <!-- 源设备遥信值情况 -->
                <div v-if="configForm.locationType == 'monitor_num_control'&&channelType(queryParams.deviceParams)=='status'">
                  <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.controlPointId"
                  >
                    <el-select
                      v-model="item.controlPointId"
                      placeholder="选择源设备遥信值"
                      style="width: 320px !important;margin-left: -112px;"
                      @change="changePointId($event), (item.controlName = '')"
                    >
                      <el-option
                        v-for="ite in statusOptions"
                        :key="ite.id"
                        :label="ite.valueName"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <!-- 源设备遥测情况 -->
                <div v-if="configForm.locationType == 'monitor_num_control'&&channelType(queryParams.deviceParams)=='measure'">
                  <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.minValue"
                  >

                   <div class="disfr ac mb8 flexWrap">
                    <span style="margin-left:-102px !important;font-size:20px">[</span>
                    <el-input
                      v-model.number="item.minValue"
                      placeholder="输入最小值"
                      type="number"
                      style="width: 135px !important;margin-left: 4px;"
                    ></el-input>
                    <span style="margin-left:2px !important;font-size:20px">---</span>
                    <el-input
                      v-model.number="item.maxValue"
                      placeholder="输入最大值"
                      type="number"
                      style="width: 135px !important;margin-left: 2px;"
                    ></el-input>
                    <span  style="margin-left:4px;font-size:20px">)</span>
                  </div>

                  </el-form-item>
                </div>
                <!-- 目标测控参数 -->
                <div>
                  <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.controlChannelId"
                  >
                    <el-select
                      v-model="item.controlChannelId"
                      placeholder="选择测控参数"
                      style="width: 140px !important;margin-left: -72px;"
                      @change="changeParameter($event,index), (item.controlValue = '')"
                    >
                      <el-option
                        v-for="ite in parameterOptions"
                        :key="ite.id"
                        :label="ite.name"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                 <!-- 命令值 -->
                <div style="width: 470px !important;">
                  <!-- 遥控量 -->
                  <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.controlValue"
                    v-if="parameterType(item.controlChannelId) === 'control'"
                  >
                    <el-select
                      v-model="item.controlValue"
                      placeholder="选择命令值"
                      style="width: 400px !important;margin-left: -72px;"
                    >
                      <el-option
                        v-for="ite in item.controlOptions"
                        :key="ite.id"
                        :label="`${ite.statusValue}---${ite.name}`"
                        :value="ite.statusValue"
                      />
                    </el-select>
                  </el-form-item>
                  <!-- 遥调量 -->
                  <el-form-item style="width: 90%;margin-left:-72px" :prop="`ruleList[${index}]`" :rules="ruleList.controlValue" v-if="parameterType(item.controlChannelId) === 'adjustment'">
                    <el-input style="width: 100%" v-model="item.controlValue" placeholder="输入值"></el-input>
                  </el-form-item>
                </div>
                <!-- 操作 -->
                <div>
                   <!-- <el-icon><View/></el-icon>
                    <el-icon @click="configCommandList(index, item)" style="margin:0 5px"><Setting/></el-icon> -->
                    <el-icon @click="deleteRule(item)"><Delete/></el-icon>
                </div>
              </div>
            </template>
          </div>
        </div>
        <!-- 情报板类型 -->
        <div class="desc-container" v-if="deviceTypeArray.includes(categoryInfo.deviceTypeCode)">
          <div class="strategyCur">
            <div>{{configForm.locationType == 'timed_control' ? '时间段' :  (channelType(queryParams.deviceParams)=='status'?'源设备遥信值':'源设备遥测值')}}</div>
            <div>命令内容</div>
            <div style="padding: 0 40px 0 0px;margin-left:400px">操作</div>
          </div>
          <div
            class="strategy-content"
             :style="{
             'max-height': configForm.locationType == 'timed_control'? '240px': '100px'}"
            v-if="configForm.ruleList && configForm.ruleList.length > 0"
          >
            <template v-for="(item, index) in configForm.ruleList.filter(item => !item.useDel)" :key="index">
              <div class="rule-content">
                <!-- 时间段 -->
                <div v-if="configForm.locationType == 'timed_control'" class="disfr ac">
                  <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.startHour"
                  >
                    <el-select
                      v-model="item.startHour"
                      placeholder="时"
                      style="width: 63px !important;margin-left: -112px;"
                    >
                      <el-option
                        v-for="ite in hourArray"
                        :key="ite.id"
                        :label="ite.name"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                  <span style="margin-left:-50px;">时</span>
                   <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.startMinute"
                  >
                    <el-select
                      v-model="item.startMinute"
                      placeholder="分"
                      style="width: 63px !important;margin-left: -110px;"
                    >
                      <el-option
                        v-for="ite in minuteArray"
                        :key="ite.id"
                        :label="ite.name"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                  <div style="margin-left: -50px;width: 30px;">分--</div>
                   <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.endHour"
                  >
                    <el-select
                      v-model="item.endHour"
                      placeholder="时"
                      style="width: 63px !important;margin-left: -112px;"
                    >
                      <el-option
                        v-for="ite in hourArray"
                        :key="ite.id"
                        :label="ite.name"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                   <span style="margin-left:-50px;">时</span>
                   <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.endMinute"
                  >
                    <el-select
                      v-model="item.endMinute"
                      placeholder="分"
                      style="width: 63px !important;margin-left: -112px;"
                    >
                      <el-option
                        v-for="ite in minuteArray"
                        :key="ite.id"
                        :label="ite.name"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                   <span style="margin-left:-50px;">分</span>
                </div>
                <!-- 源设备遥信值 -->
                <div v-if="configForm.locationType == 'monitor_num_control'&&channelType(queryParams.deviceParams)=='status'">
                  <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.controlPointId"
                  >
                    <el-select
                      v-model="item.controlPointId"
                      placeholder="选择源设备遥信值"
                      style="width: 320px !important;margin-left: -112px;"
                      @change="changePointId($event), (item.controlName = '')"
                    >
                      <el-option
                        v-for="ite in statusOptions"
                        :key="ite.id"
                        :label="ite.valueName"
                        :value="ite.id"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <!-- 源设备遥信值 遥测情况 -->
                <div v-if="configForm.locationType == 'monitor_num_control'&&channelType(queryParams.deviceParams)=='measure'">
                  <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.minValue"
                  >

                   <div class="disfr ac mb8 flexWrap">
                    <span style="margin-left:-102px !important;font-size:20px">[</span>
                    <el-input
                      v-model.number="item.minValue"
                      placeholder="输入最小值"
                      type="number"
                      style="width: 135px !important;margin-left: 4px;"
                    ></el-input>
                    <span style="margin-left:2px !important;font-size:20px">---</span>
                    <el-input
                      v-model.number="item.maxValue"
                      placeholder="输入最大值"
                      type="number"
                      style="width: 135px !important;margin-left: 2px;"
                    ></el-input>
                    <span  style="margin-left:4px;font-size:20px">)</span>
                  </div>

                  </el-form-item>
                </div>
                 <!-- 命令内容 -->
                <div>
                  <el-form-item
                    :prop="`ruleList[${index}]`"
                    :rules="ruleList.controlCommandName"
                  >
                   <el-input style="width: 400px !important;margin-left: -80px;" v-model="item.controlCommandName" readonly placeholder="选择命令内容"></el-input>
                  </el-form-item>
                </div>
                <!-- 操作 -->
                <div style="margin-left:180px">
                   <el-icon @click="configCommandList(index, item,true)"><View/></el-icon>
                    <el-icon @click="configCommandList(index, item)" style="margin:0 5px"><Setting/></el-icon>
                    <el-icon @click="deleteRule(item)"><Delete/></el-icon>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
      </el-form>
    </div>
    <el-dialog
      class="dialog card-body-0"
      style="width: 1200px;padding-bottom: 20px;"
      v-model="configCommandDialogVisible"
      title="配置命令内容"
      width="1200"
      :before-close="handleClose"
      :append-to-body="false"
    >
    <CommandBody v-if="configCommandDialogVisible" :info="commandInfo" @closeDialog="configCommandDialogVisible = false"></CommandBody>
      <!-- <div class="dialog-content">
        <div class="dialog-left-content">
            <el-table ref="commandTemplateRef" :data="commandTemplateData" highlight-current-row height="250" style="width: 100%" @current-change="handleCurrentChange">
              <el-table-column prop="name" label="选择命令内容" />
            </el-table>
        </div>
        <div class="dialog-right-content">
          <el-form :model="commandConfigForm" ref="commandConfigFormRef" >
              <template v-for="(pointItem, index) in commandConfigForm.commandList" :key="index">
                <el-form-item v-if="pointItem.controlType === 'measure'" :prop="`commandList[${index}]`"  :rules="commandList.measure">
                  <el-input-number  class="el-input-number"  v-model="pointItem.measure" :min="pointItem.configList?pointItem.configList[0].minValue:0" :max="pointItem.configList?pointItem.configList[0].maxValue:0" />
                </el-form-item>
                <el-form-item v-else-if="pointItem.controlType === 'status'" :prop="`commandList[${index}]`" :rules="commandList.status">
                  <el-select v-model="pointItem.status" placeholder="请选择" >
                    <el-option v-for="(item, index) in pointItem.configList" :key="index" :label="item.name" :value="item"/>
                  </el-select>
                </el-form-item>
              </template>
          </el-form>

          <div class="preview">
            <h4>效果预览</h4>
            <div class="preview-content"></div>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="validateControlConfig">提交</el-button>
          <el-button @click="configCommandDialogVisible = false">取消</el-button>
        </div>
      </template> -->
    </el-dialog>
    <SpaceDialog
      ref="spaceDialogRef"
      @selectSpace="selectSpace"
      :multiSelect="false"
    />
  </div>
</template>

<script setup lang="ts">
import {
  ref,
  onMounted,
  onBeforeUnmount,
  getCurrentInstance,
  reactive,
  defineEmits
} from 'vue';
import CommandBody from '@/components/PopComWrap/CommandPlate/Components/CommandBody/index.vue'
// import CommandBody from './CommandBody.vue'
// const notifyVisualizedScreenWrap:any = inject('notifyVisualizedScreenWrap');
import SpaceDialog from '@/views/project/projectManage/operationControlConfig/components/SpaceMultiSelectDialog.vue';
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const projectId = app.projectId;
import { ElMessage, ElMessageBox,ElTable,FormRules } from 'element-plus';
import { listToTree, treeListUtil } from '@/utils';
import { validateList,validIntelligenceBoard,valitelemetryList } from './index.ts'

const props = defineProps({
  categoryInfo: {
    type: Object,
    default: () => {}
  },
  configInfo: {
    type: Object,
    default: () => {}
  }
});
const commandInfo = ref({});
// const commandInfo = ref({
//   deviceTypeId: props.categoryInfo.deviceTypeId,
//   clickItem: props.categoryInfo,
//   isView: false,
//   // 子组件提交数据时的回调
//   onSubmit: (data: any) => {
//     // 确保当前有正在编辑的item
//     if (currentEditingItem.value) {
//       // 将子组件返回的数据赋值给当前item
//       // 例如：将命令名称、ID、内容等关联到item
//       currentEditingItem.value.controlCommandName = data.name; // 命令名称
//       currentEditingItem.value.controlCommandId = data.id; // 命令ID
//       currentEditingItem.value.controlPointId = data.controlValue; // 命令内容
//       // currentEditingItem.value.commandList = data.controlValue; // 命令列表（根据实际结构调整）

//       // 若需要更新数组中的引用（双向绑定），可直接修改原数组
//       configForm.value.ruleList[currentEditingIndex.value] = {
//         ...currentEditingItem.value,
//         // 补充其他需要的字段
//       };

//       ElMessage.success('命令配置已保存');
//     }
//     console.log(configForm.value,111);
//     // 关闭对话框
//     configCommandDialogVisible.value = false;
//   }
// });
// const configData = ref<any>({
//   id: props.categoryInfo.id,
//   name: props.categoryInfo.name
// });

const configForm = ref<any>({
  locationType: 'timed_control', //timed_control定时管控  monitor_num_control监测数据
  // space: '',
  // deviceType: '',
  ruleList: []
});
// 策略用途dict
const strategyPurposeDict = app.dictMap['strategy_purpose'];
const strategyScene = app.dictMap['strategy_scene'];
const locationTypeDict = app.dictMap['regular_control_type'].filter(item=>item.code=='timed_control');
const emit = defineEmits(['backBtn', 'saveBtn']);
const backHandle = () => {
  emit('backBtn');
};
const saveConfig = () => {
  if( configForm.value.ruleList.length == 0){
    ElMessage.warning('数据请填写完整')
    return
  }
  if(configForm.value.locationType=='monitor_num_control'&&(!queryParams.value.deviceTypeId||!queryParams.value.deviceId||!queryParams.value.deviceParams || !selectedSpace.value.name)){
    ElMessage.warning('数据请填写完整')
    return
  }
  // singleConfigFormRef.value.validate(async (valid: any) => {
  //   if (valid) {

  let arr=JSON.parse(JSON.stringify(configForm.value.ruleList))
  let isIntelligenceBoard=configForm.value.locationType=='timed_control'&&!deviceTypeArray.value.includes(props.categoryInfo.deviceTypeCode)
  if(isIntelligenceBoard){
  const isRequre = validIntelligenceBoard(arr,isIntelligenceBoard);//true测控参数和命令值填写完整
    if(!isRequre){ return}
  }
  arr.forEach(item => {
    // item.value = item.controlPointId;
    item.value = statusOptions.value.find(control=>control.id==item.controlPointId)?.value||'';
    item.regularControlType=configForm.value.locationType;
    item.controlType=parameterOptions.value.find(channel=>channel.id==item.controlChannelId)?.type|| item.controlType;
    item.name=parameterOptions.value.find(control=>control.id==item.controlChannelId)?.name||''//目标测控参数name
    item.code=parameterOptions.value.find(control=>control.id==item.controlChannelId)?.code||''//目标测控参数code
    // item.controlCommandName=statusOptions.value.find(control=>control.id==item.controlPointId)?.name||'';//释义
    item.sourceChannelId=queryParams.value.deviceParams
    item.opControlNormalDeviceId=props.categoryInfo?.id||'';
    if(configForm.value.locationType == 'timed_control'){
      item.controlEndTime=item.endHour+':'+item.endMinute+':00'
      item.controlStartTime=item.startHour+':'+item.startMinute+':00'
    }
    // 非情报板 目标设备为遥控 命令内容为选择框的情况
    let controlChannelTypeobj=parameterOptions.value.find(ite=>ite.id==item.controlChannelId)
    if(!deviceTypeArray.value.includes(props.categoryInfo.deviceTypeCode)&&controlChannelTypeobj.type=='control'){
      item.controlValue=item.controlOptions.find(control=>control.statusValue==item.controlValue)?.statusValue||'' //命令值value
      item.controlName=item.controlOptions.find(control=>control.statusValue==item.controlValue)?.name||''//命令值name 为释义
      console.log(22222,arr);
    }
  });
  let obj={
    configList:arr&&arr.length>0?arr.filter(item => !item.useDel):[],
    controlNormalDevice:{
      regularControlType:configForm.value.locationType,
      sourceDeviceId:queryParams.value.deviceId,
      sourceDeviceTypeId:queryParams.value.deviceTypeId,
      sourceStructureId:selectedSpace.value.id,//空间
      targetDeviceId:props.categoryInfo.deviceId,
      targetDeviceTypeId:Number(props.categoryInfo.deviceTypeId),
      targetStructureId:Number(props.categoryInfo.structureId),
      enable: props.configInfo.enable||true,
      id: props.configInfo.id||'',
    }
  }
   console.log(obj.configList);
  // return
  if(configForm.value.locationType == 'monitor_num_control'){
  // 监测数值管控类型
  }
  if(configForm.value.locationType == 'timed_control'){//定时管控
    const isValid = validateList(obj.configList);//true表示时间段符合要求
    if(!isValid){ return}
  }else{//监测数值管控
   const option = channelList.value.find(option => option.id === queryParams.value.deviceParams);
  //  非情报报且为遥信值校验数据
   if(option&&option.type!='status'&&!deviceTypeArray.value.includes(props.categoryInfo.deviceTypeCode)){
    const isValid = valitelemetryList(obj.configList);//true表示遥信值符合要求
    if(!isValid){ return}
   }
  }
  // console.log(obj,'保存数据');
  emit('saveBtn', obj);
//   }else{
//     ElMessage.warning('数据请填写完整')
//   }
// })
  
};
const queryParams=ref({
  deviceTypeId:null,
  deviceId:null,
  deviceParams:null 
})
// 选择空间
const selectedSpace = ref({ id: '', name: ''});
const spaceDialogRef = ref<any>(null);
const checkstructure = () => {
  spaceDialogRef.value.open();
};
// 选择空间
const selectSpace = (dataArray: Array<any>) => {
  selectedSpace.value =dataArray[0];
  configForm.value.space = dataArray[0].name;
  // selectedSpace.value = {
  //   id: dataArray.map((item: any) => item.id).join(','),
  //   name: dataArray.map((item: any) => item.name).join(',')
  // };
  // configForm.value.space = dataArray.map((item: any) => item.name).join(',');
};
// 测控设备类型
const monitoringManagementList = ref<any[]>([]);
const getMonitoringManagementList = async () => {
  monitoringManagementList.value = [];
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 99999
  });
  if (res && res.success) {
    res.result.list.forEach((item: any) => {
      (item.pid = item.parentId),
        (item.value = item.id),
        (item.label = item.name);
    });
    const tempArray = listToTree(res.result.list) || [];
    monitoringManagementList.value = tempArray;
  } else {
    ElMessage.error(res.message);
  }
};
// 获取设备列表
const deviceList = ref<any[]>([]);
const getDeviceList = async (deviceTypeId:number) => {
  queryParams.value.deviceId=null
  queryParams.value.deviceParams=null
  resetConfig()
  const api = await proxy.$api();
   const res = await api.api.trafficDeviceRest.list.request({
    currPage: 1,
    pageSize: 99999,
    params:{
     deviceTypeId: deviceTypeId
    }
  });
  if (res && res.success) {
    deviceList.value = res.result.list;
  } else {
    ElMessage.error(res.message);
  }
};
// 获取参数列表
const channelList = ref<any[]>([]);
const getChannelList = async (isclear: boolean = true) => {
  if(isclear){
    queryParams.value.deviceParams=null
    resetConfig()
  }
  const api = await proxy.$api();
   const res = await api.api.deviceRest.channels.request({
    deviceId:queryParams.value.deviceId
  });
  if (res && res.success) {
    channelList.value = res.result.filter(item => item.type === 'status' || item.type === 'measure');;
  } else {
    ElMessage.error(res.message);
  }
};
onMounted(async() => {
  await getParameterOptions(); //获取目标测控参数列表
  await getMonitoringManagementList(); //获取测控设备类型列表
  if(props.configInfo.id){
    configDataInit(props.configInfo)
  }
});
// 配置数据回显
const configDataInit=async (data:any)=>{
  console.log(data,'配置数据');
  await Promise.all(
    // 获取命令值列表选项
    data.configList.map(async (item, index) => {
      if(item.regularControlType=='timed_control'){
        item.startHour=item.controlStartTime.split(' ')[1].split(':')[0]
        item.startMinute=item.controlStartTime.split(' ')[1].split(':')[1]
        item.endHour=item.controlEndTime.split(' ')[1].split(':')[0]
        item.endMinute=item.controlEndTime.split(' ')[1].split(':')[1]
      }
      if (item.controlType === 'control') {
          const api = await proxy.$api();
          const controlRes = await api.api.deviceTypeRest.getMeasureAndConfig.request({
            id: parameterOptions.value.find(control=>control.id==item.controlChannelId)?.measurePointId
          });
          if (controlRes && controlRes.success) {
            item.controlOptions =
              controlRes.result && controlRes.result.controlConfigList
                ? controlRes.result.controlConfigList
                : [];
          } else {
            item.controlOptions = [];
            ElMessage.error(controlRes.message);
          }
      } else {
        item.controlOptions = [];
      }
    })
  )
  console.log(data.targetDeviceId,1111);
  await getDeviceList(data.targetDeviceTypeId)
  configForm.value.locationType=data.regularControlType||'timed_control'
  configForm.value.ruleList=data.configList||[]
  selectedSpace.value={id:data.sourceStructureId,name:data.sourceStructureName}||{id:'',name:''}
  configForm.value.space =data.sourceStructureName||''
  queryParams.value.deviceTypeId=data.targetDeviceTypeId||null//请选择测控设备类型
  queryParams.value.deviceId=data.sourceDeviceId||null//请选设备
  queryParams.value.deviceParams=data.configList[0].sourceChannelId||null//请选择参数名称
  if(data.regularControlType=='monitor_num_control'){
    await getChannelList(false)
  }

  // 监测数值管控 源设备为遥信值
  if(data.regularControlType=='monitor_num_control'&&data.configList[0].sourceChannelType!='measure'){
    let obj=channelList.value.find(item=>item.id==queryParams.value.deviceParams)
    if(obj&&obj.type=='status'){
      await getStatusOptions(obj.measurePointId)
    }
  }
}
// 新增一行配置
const addRuleNotIntelligence = () => {
  if(!queryParams.value.deviceParams&&configForm.value.locationType=='monitor_num_control'){
    ElMessage.warning('请先选择参数名称')
    return
  }
   const configValue = configForm.value
  let newRule
  switch (configValue.locationType) {
    case 'timed_control'://
     newRule={
        controlPointId:null,
        controlChannelId:null,
        controlValue:null,
        startHour:null,
        startMinute:null,
        endHour:null,
        endMinute:null,
        controlCommandName:''
    }
      break;
    case 'monitor_num_control': // 监测数据管控
     newRule={
        controlPointId:null,
        controlChannelId:null,
        controlValue:null,
        minValue:null,
        maxValue:null,
        controlCommandName:''
    }
      break;
  }
  newRule['vId'] =generateUUID() // 添加虚拟id，用于前端作为删除的依据
  configForm.value.ruleList.push(newRule);
};
// 基于 UUID v4 的规范，生成一个随机的唯一标识符
const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0; // 生成一个 0-15 的随机数
    const v = c === 'x' ? r : (r & 0x3 | 0x8); // 确保符合 UUID v4 标准
    return v.toString(16); // 转换为十六进制
  });
}
// 获取目标测控参数列表
const parameterOptions = ref([]);
const getParameterOptions = async () => {
  const api = await proxy.$api();
  const res = await api.api.deviceRest.channels.request({deviceId:props.categoryInfo.deviceId});
  if (res && res.success) {
    parameterOptions.value = res.result.filter(item => item.type === 'control' || item.type === 'adjustment');
  } else {
    ElMessage.error(res.message);
  }
};
// 获取目标测控参数列表
const statusOptions = ref([]);
const getStatusOptions = async (measurePointId:number) => {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({id:measurePointId});
  if (res && res.success) {
    statusOptions.value = res.result?.configList.map(item=>{
      return {
        ...item,
        valueName:item.value+'---'+item.name
      }
    });
  } else {
    ElMessage.error(res.message);
  }
};
const changeDeviceParams=(val)=>{
  let obj=channelList.value.find(item=>item.id==val)
  if(obj&&obj.type=='status'){
    getStatusOptions(obj.measurePointId)
  }
  resetConfig()
}
const ruleList = reactive<FormRules<any>>({
    controlPointId: [{ required: true, message: '请选择源设备遥信值' }],
    controlChannelId: [{ required: true, message: '请选择目标测控参数' }],
    controlValue: [{ required: true, message: '请选择命令值' }],
    controlCommandName: [{ required: true, message: '请选择命令内容' }],
    minValue: [{ required: true, message: '请输入最小值' }],
    maxValue: [{ required: true, message: '请输入最小值' }],
})
// 命令模板数据
const commandTemplateData = ref<Array<any>>([]);
const currentRow = ref()
const commandConfigForm = ref<any>({
  commandList:[]
});
const currentRuleIndex = ref<number>(0); // 哪一行的rule正在配置命令
const commandTemplateRef = ref<InstanceType<typeof ElTable>>()
const currentEditingRule = ref<any>(null)

const menuList = ref<Array<any>>([]);
const menuListRef = ref<any>(null);
const isShowMenu = ref<boolean>(false);
const configCommandDialogVisible = ref<boolean>(false);

const commandConfigFormRef = ref<any>(null);
const singleConfigFormRef = ref<any>(null);
// 策略配置
const selectedStrategyItem = ref<any>(null);
const isConfigEditing = ref<any>(false);
const singleStrategyConfig = ref<api.OpControlStrategyDto>({});
const ruleConigIndex = ref<any>(0);
// 定义响应式变量存储当前编辑的item和索引
const currentEditingItem = ref<any>(null);
const currentEditingIndex = ref<number>(-1);
const configCommandList = async (index, item,isView=false) => {
  console.log(item,'item')
  currentEditingRule.value = item
  currentRuleIndex.value = index;
  configCommandDialogVisible.value = true;
  // 重新配置时，对表单数据重置
  commandConfigForm.value = {commandList:[]}
  const {deviceTypeId} = singleStrategyConfig.value
  // executeGetAllCommandList(1177, item)
  executeGetAllCommandList(Number(props.categoryInfo.deviceTypeId), item)

  currentEditingItem.value = item; // 当前点击的item
  currentEditingIndex.value = index; // 当前item的索引
commandInfo.value={
  deviceTypeId: props.categoryInfo.deviceTypeId,
  // clickItem: {...props.categoryInfo,controlValue:item.ctrlcmdTemplatePublishId},//217
  clickItem: {...item,controlValue:item.ctrlcmdTemplatePublishId},//217
  commandType: 'board_command',
  isView,
  // 子组件提交数据时的回调
  onSubmit: async (data: any) => {
 let channelListList=[] 
  const api = await proxy.$api();
  const res = await api.api.deviceRest.channels.request({
    deviceId:props.categoryInfo.deviceId
  });
  if (res && res.success) {
    channelListList = res.result.filter(item => item.type === 'board_command');;
  } else {
    ElMessage.error(res.message);
  }


    // 确保当前有正在编辑的item
    if (currentEditingItem.value) {
      // 将子组件返回的数据赋值给当前item
      // 例如：将命令名称、ID、内容等关联到item
      currentEditingItem.value.controlCommandName = data.name; // 命令名称
      currentEditingItem.value.controlName = data.name; // 命令名称
      currentEditingItem.value.ctrlcmdTemplatePublishId = data.id; // 命令ID
      currentEditingItem.value.controlValue = JSON.stringify(data.controlValue); // 命令内容
      currentEditingItem.value.controlChannelId = channelListList.length > 0? channelListList[0].id : null; // 目标测控参数ID
      currentEditingItem.value.controlType = 'board_command';
      // currentEditingItem.value.controlPointId = data.controlValue; // 命令内容
      // currentEditingItem.value.commandList = data.controlValue; // 命令列表（根据实际结构调整）

      // 若需要更新数组中的引用（双向绑定），可直接修改原数组
      configForm.value.ruleList[currentEditingIndex.value] = {
        ...currentEditingItem.value,
        // 补充其他需要的字段
      };

      ElMessage.success('命令配置已保存');
    }
    console.log(configForm.value,111);
    // 关闭对话框
    configCommandDialogVisible.value = false;
  }
}
}
const handleCurrentChange = (val: any | undefined) => {
  if(val) {
    currentRow.value = val
    // 请求该接口所有的测点
    executeGetMeasurePointByTemplate(currentRow.value.id)
  }
}
// 获取单条控制命令模板关联的测点
const executeGetMeasurePointByTemplate = async (templateId: string) => {
  const api = await proxy.$api()
  api.api.opControlCommandTemplateRest.getDetail.request({
    id: templateId, // todo 1仅做测试用，需要改为templateId
  }).then(res => {
    if (res && res.result) {
      commandConfigForm.value.commandList = res.result;

      // 状态值测点调接口获取测点状态值数据
      commandConfigForm.value.commandList.forEach((item: any,index: number) => {
        executeGetControlConfig(item, index)
      })
    }
  })
}
// 查询某测点的状态配置数据
const executeGetControlConfig = async (controlPoint: any, index: number) => {
  const api = await proxy.$api()
  api.api.deviceTypeRest.getMeasureAndConfig.request({
    id: controlPoint.controlPointId, // 控制测量点id
  }).then(res => {
    if (res && res.result) {
      if(controlPoint.controlType === 'status') {
        // 状态量的控制值从controlConfigList中的statusValue获取，statusValue是最终的控制命令值
        res.result.configList.forEach((item: any, index:number) => {
          item.value = res.result.controlConfigList[index].statusValue
        })

        // 为表单填充测点控制数据
        if(currentEditingRule.value.commandList && currentEditingRule.value.commandList[index] && currentEditingRule.value.controlCommandTemplateId === currentRow.value.id) {
          commandConfigForm.value.commandList[index]['status'] = res.result.configList.find(item => Number(item.value) === Number(currentEditingRule.value.commandList[index].controlValue))
          commandConfigForm.value.commandList[index]['id'] = currentEditingRule.value.commandList[index].id
        }

        controlPoint.configList = res.result.configList //如果控制点是状态值，获取状态量配置信息，是个数组
      } else if(controlPoint.controlType === 'measure'){

        // 为表单填充测点控制数据
        if(currentEditingRule.value.commandList && currentEditingRule.value.commandList[index] && currentEditingRule.value.controlCommandTemplateId === currentRow.value.id) {
          commandConfigForm.value.commandList[index]['measure'] = currentEditingRule.value.commandList[index].controlValue
          commandConfigForm.value.commandList[index]['id'] = currentEditingRule.value.commandList[index].id
        }


        controlPoint.configList = res.result.controlConfigList //如果控制点是测量值，获取测量值配置信息，是个对象，以数组第一个元素形式返回
      }
    }
  })
}
const handleClose = (done: () => void) => {
  done();
};
const commandList = reactive<FormRules<any>>({
  status:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.status) {
        callback();
      } else {
        callback(new Error("请选择状态值"));
      }
    },
    trigger: "blur"
  }],
  measure:[{
    required: true,
    validator: (rule, item, callback) => {
      if (item.measure) {
        callback();
      } else {
        callback(new Error("请填写测量值"));
      }
    },
    trigger: "blur"
  }]
})
// 查询所有控制命令模板列表
const executeGetAllCommandList = async (deviceTypeId:any, rule:any ) => {
  const api = await proxy.$api()
  api.api.opControlCommandTemplateRest.listAll.request({
    deviceTypeId: deviceTypeId, // todo 26仅做测试用，需要改为deviceTypeId
  }).then(res => {
    if (res && res.result) {
      commandTemplateData.value = res.result.map(item => {return {name: item.name, id: item.id}});
      const rowIndex = commandTemplateData.value.findIndex((item: any) => item.id === rule.controlCommandTemplateId)
      // 回显已选择的命令模板及对应的数值
      commandTemplateRef.value!.setCurrentRow(commandTemplateData.value[rowIndex])
    }
  })
}
console.log(props.categoryInfo,'props.categoryInfo');
watch(() => props.categoryInfo.deviceId, (newValue, oldValue) => {
  // executeGetConfig()
  getParameterOptions()//获取目标测控参数列表
});
// // 执行某个策略配置数据
// const executeGetConfig = async () => {
//     console.log(props.categoryInfo,'props.categoryInfo')
//   //获取单类策略的策略配置
//   const api = await proxy.$api();
//   const res = await api.api.opControlStrategyRest.getConfig.request({
//     id: props.categoryInfo.deviceId
//   });
//   if (res && res.success) {
//     singleStrategyConfig.value = res.result;
//     const purposeDic = strategyPurposeDict.find((item: any) => item.code === singleStrategyConfig.value.type);
//     purposeDic && (singleStrategyConfig.value['typeName'] = purposeDic.name) // 策略用途
//     const locationTypeDic = locationTypeDict.find((item: any) => item.code === singleStrategyConfig.value.locationType);
//     locationTypeDic && (singleStrategyConfig.value['locationTypeName'] = locationTypeDic.name) // 定位方式
//     // 6个策略场景
//     singleStrategyConfig.value.ex1 && (singleStrategyConfig.value['ex1Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex1)['name'])
//     singleStrategyConfig.value.ex2 && (singleStrategyConfig.value['ex2Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex2)['name'])
//     singleStrategyConfig.value.ex3 && (singleStrategyConfig.value['ex3Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex3)['name'])
//     singleStrategyConfig.value.ex4 && (singleStrategyConfig.value['ex4Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex4)['name'])
//     singleStrategyConfig.value.ex5 && (singleStrategyConfig.value['ex5Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex5)['name'])
//     singleStrategyConfig.value.ex6 && (singleStrategyConfig.value['ex6Name'] = strategyScene.find((item: any) => item.code === singleStrategyConfig.value.ex6)['name'])
//   } else {
//     ElMessage.error(res.message);
//   }
// }
// 提交
const validateControlConfig = () => {
  commandConfigFormRef.value.validate(async (valid: any) => {
    if (valid) {
      configCommandDialogVisible.value = false
      // 结束当前正在编辑的rule

      // 在管控策略中加入命令内容
      const rule = configForm.value.ruleList[currentRuleIndex.value];
      rule.controlCommandName = currentRow.value.name;
      rule.commandList = commandConfigForm.value.commandList;
      console.log('currentEditingRule.value', currentEditingRule.value,commandConfigForm.value)
      rule.commandList = commandConfigForm.value.commandList.map((item: any, index: number) => {
        let id
        if(currentEditingRule.value.commandList && currentEditingRule.value.commandList[index] && currentEditingRule.value.controlCommandTemplateId === currentRow.value.id) {
          id = currentEditingRule.value.commandList[index]['id']
        }
        if(item.controlType === 'status') {
          const {controlPointId, controlType, status, measurePointId} = item
          const {value,iconCode, iconColor} = status
          // const result = {controlPointId, controlType, controlValue, iconCode, iconColor, measurePointId}
          const result = {controlPointId, controlType, controlValue:value, iconCode, iconColor, measurePointId}
          return id ? {...result, id} : result
        }else if(item.controlType === 'measure') {
          const {controlPointId, controlType, measurePointId, measure } = item
          // const result = {controlPointId, controlType, controlValue,  measurePointId}
          const result = {controlPointId, controlType, controlValue:measure,  measurePointId}
          return id ? {...result, id} : result
        }
      })
      rule.controlCommandTemplateId = currentRow.value.id;
      currentEditingRule.value = null
    }
  })
}
// 删除规则
const deleteRule = async (rule) => {
  console.log(rule,11111);
  if(rule.id) {
    rule['useDel'] = true // 如果编辑之前的配置规则，把该条记录标记为删除，标记为删除状态的数据不会显示在页面上
  }else {
    const index = configForm.value.ruleList.findIndex(item => item.vId === rule.vId)
    configForm.value.ruleList.splice(index, 1) // 如果是新增规则，直接从数组中删除
  }
}
const hourArray = ref<{ id: number; name: string }[]>(
  Array.from({ length: 24 }, (_, index) => ({
    // id: index,
    id: `${index.toString().padStart(2, '0')}`,
    name: `${index.toString().padStart(2, '0')}`
  }))
);

const minuteArray = ref<{ id: number; name: string }[]>(
  Array.from({ length: 60 }, (_, index) => ({
    // id: index,
    id: `${index.toString().padStart(2, '0')}`,
    name: `${index.toString().padStart(2, '0')}`
  }))
);
// let deviceTypeArray = ref(['E_JT_XBZ','E_JT_XSB','E_JT_BXB']);//情报板
// let deviceTypeArray = ref(['E_JT_XSB','E_JT_XBZ_HWY','E_JT_XBZ_MXP','E_JT_XBZ_XBX','E_JT_XBZ_DNX','E_JT_XBZ_FWQ']);//情报板
let deviceTypeArray = ref(app.sysParamsMap['IntelligenceBoard']?app.sysParamsMap['IntelligenceBoard'].split(','):[]);//情报板
// 计算属性，获取测控参数的类型
const parameterType = computed(() => {
  return (parameterId: string | number) => {
    const option = parameterOptions.value.find(option => option.id === parameterId);
    return option ? option.type : '';
  };
});
// 测控参数改变
// const controlOptions = ref([])
const changeParameter=async (row:number,index:number)=>{
  const selectedOption = parameterOptions.value.find(option => option.id == row);
  if(selectedOption.type === 'control'){
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({id:selectedOption.measurePointId});
    if(res&&res.success){
    // controlOptions.value = res.result&&res.result.controlConfigList?res.result.controlConfigList:[]
    configForm.value.ruleList[index].controlOptions = res.result&&res.result.controlConfigList?res.result.controlConfigList:[]
    }else{ElMessage.error(res.message)}
  }
}
 
// 源设备值改变
const changePointId=(val:number)=>{
  console.log(val);
}
// 参数名称改变
const channelType = computed(() => {
  return (parameterId: string | number) => {
    const option = channelList.value.find(option => option.id === parameterId);
    return option ? option.type : '';
  };
});
const resetConfig=()=>{
  configForm.value.ruleList=[]
}
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
.controlBox {
  background-color: #d7d7d7;
  padding: 8px 0px;
  border-radius: 15px;
  margin: 10px 0;
}
.deviceBox {
  background-color: #d7d7d7;
  padding: 10px 10px 10px 0;
  border-radius: 15px;
  margin-bottom: 10px;
}
.desc-content {
  margin-bottom: 20px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  .desc-header {
    height: 40px;
    background: #e9e9e9;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-left: 20px;
    .desc-title {
      line-height: 40px;
      font-size: 12px;
      font-weight: 700;
      color: #000000;
      flex-shrink: 0;
    }
  }
}
.desc-container {
  padding: 0 20px;
  .strategyCur {
    width: 100%;
    max-height: 100px !important;
    overflow-y: auto;
    display: flex;
    background-color: #d9d9d9;
    align-items: center;
    padding-left: 20px;
    margin-top: 14px;
    margin-bottom: 10px;
    > :nth-child(1) {
      width: 350px;
      padding: 5px 0;
    }
    > :nth-child(2) {
      width: 180px;
      padding: 5px 0;
    }
    > :nth-child(3) {
      flex: 1;
      text-align: left;
      padding: 5px 0;
    }
  }
  .strategy-content{
    overflow-y: auto;
  }
   .rule-content{
          :deep(.el-form-item--default){
            margin-top: 0;
          }
          width: 100%;
          // height: 44px;
          max-height: 100px !important;
          overflow-y: auto;
          display: flex;
          align-items: center;
          padding-left: 10px;
          border:1px solid #EDF0F5;
            >:nth-child(4){
                margin-left: 30px;
            }
   }
}
 .dialog-content {
    display: flex;
    align-items: stretch;
    height: 520px;
    .dialog-left-content {
      width: 319px;
      max-width: 319px;
      box-sizing: border-box;
      flex-shrink: 0;
      padding: 0 19px 0 30px;
      border-right: 1px solid #d9d9d9;
      height: 100%;
      h4 {
        font-size: 14px;
        font-weight: 700;
        color: #333333;
        margin: 0;
        line-height: 53px;
      }
      :deep(.el-table){
        .el-table__row:hover .el-table__cell {
          background-color: #1156BE !important;
          color: #fff;
        }
        .current-row .el-table__cell {
          background-color: #1156BE !important;
          color: #fff;
        }
        .el-table__header{
          min-height: 38px !important;
          .cell{
            padding: 0 !important;
          }
        }
        thead tr{
          th{
            background-color: #fff!important;
          }
        }
        .el-table__row{
          height: 38px;
        }
      }
      .list-content {
        height: calc(100% - 53px - 25px);
        overflow-y: auto;
        &::-webkit-scrollbar {
          display: none;
        }
        .list-item {
          padding: 0 16px;
          background: #fafafa;
          cursor: pointer;
          &.active {
            background: #1156be;
            color: #fff;
            cursor: initial;
          }
        }
      }
      line-height: 43px;
    }
    .dialog-right-content {
      flex: 1;
      padding: 0 30px 0 16px !important;
      .params-list {
        display: flex;
        justify-content: space-between;
        width: 100%;
        .list-item {
          width: 138px;
          > div {
            width: 100% !important;
          }
        }
      }
      .el-select {
        margin-top: 14px !important;
        width: 138px !important;
      }
      .el-input-number {
        width: 138px !important;
        :deep(.el-input__inner){
          text-align: center !important;
        }
      }
      .preview {
        margin-top: 52px;
        h4 {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #333333;
          line-height: 19px;
        }
        .preview-content {
          height: 191px;
          background: #fafafa;
          border-radius: 4px;
        }
      }
    }
  }
  .u
.el-form-item--default {
  margin: 5px 0 !important;
}
:deep(.el-dialog) {
  .el-dialog__header {
    height: 50px;
    line-height: 50px;
    background-color: #fafafa;
    padding: 0 16px 0 19px !important;
    display: flex;
    align-items: center;
    justify-content: space-between;
    > button {
      position: static;
    }
  }
  .el-dialog__body {
    background: #fff;
  }
  .el-dialog__footer {
    border-top: 1px solid #d9d9d9;
    .el-button--primary {
      background-color: var(--el-button-bg-color) !important;
      &:hover {
        background-color: var(--el-button-hover-bg-color) !important;
      }
    }
  }

  .el-checkbox-button.is-checked .el-checkbox-button__inner {
    background-color: #ee9f18;
    border-color: #ee9f18;
  }
  .el-checkbox-button {
    width: 90px;
    height: 30px;
    margin-right: 13px;
    margin-bottom: 8px;
    span {
      width: 100%;
      padding: 8px 15px;
      border-radius: 3px;
      border-color: transparent;
      background-color: #edf0f5;
    }
  }
}
.el-form-item--default {
  margin-top: 10px;
  margin-bottom: 0px;
}
:deep .el-form-item__label{
  font-weight: 700 !important;
}
</style>
<style>
.custom-dropdown .el-select-dropdown .el-select-dropdown__item{
  font-size: 12px !important;
  padding: 0 10px !important;
}
</style>