<template>
    <div v-if="mrDetail" class="cardContainer" :class="'qrcode'+ mrDetail?.id">
        <!-- 已下载过的二维码不允许删除 -->
        <div class="delBtn" @click="detailDel()" v-if="!mrDetail.downloadCount" v-buttonPrivilege="'P_mrDelete'"  >
            <el-icon><CircleClose /></el-icon>
        </div>
        <div class="poster" :style="{backgroundImage: 'url(' + app.fileUrl + 'img/' + mrDetail?.pic + '?size=72*72' + ')'}" @click="coverClick()"></div>
        <div class="cardInfo">
            <div class="title" :title="mrDetail?.name" @click="coverClick()">{{mrDetail?.name}}</div>
            <div class="code" :title="mrDetail?.code">{{mrDetail?.code}}</div>
            <div class="tools">
                <i class="toolItem icon iconfont" title="详情" v-buttonPrivilege="'P_mrEdit'"
                :class="['icon-a-zu19577', {'iconActive': tools[0].active}]" @click="toolClick(tools[0])"></i>
                <i class="toolItem icon iconfont" title="下载"
                :class="['icon-xiazai1', {'iconActive': tools[1].active}]" @click="toolClick(tools[1])"></i>
            </div>
        </div>
    </div>
    <div class="infoDetail" v-if="extentInfo">
        <div class="user">
            <div class="profile">
                <img :src="mrDetail.photo === undefined?defaultImg:app.fileUrl + 'img/' + mrDetail.photo" class="user-avatar" />
            </div>
            <div class="userInfo">
                <p>{{mrDetail.userName}}</p>
                <p>创建于{{ parseTime(mrDetail.recordCreateDate) }}</p>
            </div>
        </div>
        <div class="mainInfo">
            <el-row style="align-items: center;">
                <el-col :span="4">
                    <span>名称:</span>
                </el-col>
                <el-col :span="20">
                    <el-select-v2
                        v-model="mrInfo.name"
                        :options="nameOptions"
                        placeholder="Please select"
                        style="width: 100%; vertical-align: middle"
                        allow-create
                        filterable
                        clearable
                    />
                </el-col>
            </el-row>
            <el-row style="align-items: center;margin-top: 12px;">
                <el-col :span="4">
                    <span>编码:</span>
                </el-col>
                <el-col :span="20">
                    <el-select-v2
                        v-model="mrInfo.code"
                        :options="codeOptions"
                        placeholder="Please select"
                        style="width: 100%; vertical-align: middle"
                        allow-create
                        filterable
                        clearable
                    />
                </el-col>
            </el-row>
        </div>
        <div class="mrOffset">
            <div class="offsetRow">
                <span>X:</span>
                <div class="slider">
                    <el-slider v-model="mrInfo.x" :min="-1" :max="1" :step="0.01" :marks="marks" @change="exposureChanging"/>
                </div>
                <div class="inputNum">
                    <el-input-number v-model="mrInfo.x" :min="-1" :max="1" :step="0.01" size="small" @change="exposureChanging"/>
                </div>
            </div>
            <div class="offsetRow">
                <span>Y:</span>
                <div class="slider">
                    <el-slider v-model="mrInfo.y" :min="-1" :max="1" :step="0.01" :marks="marks" @change="exposureChanging"/>
                </div>
                <div class="inputNum">
                    <el-input-number v-model="mrInfo.y" :min="-1" :max="1" :step="0.01" size="small" @change="exposureChanging"/>
                </div>
            </div>
            <div class="offsetRow">
                <span>θ:</span>
                <div class="slider">
                    <el-slider v-model="mrInfo.angle" :min="-100" :max="100" :step="1" :marks="bigMarks" @change="exposureChanging"/>
                </div>
                <div class="inputNum">
                    <el-input-number v-model="mrInfo.angle" :min="-100" :max="100" :step="1" size="small" @change="exposureChanging"/>
                </div>
            </div>
        </div>
        <div class="codes">
            <span>多码合一:</span>
            <el-checkbox v-model="mrInfo.mrCheck" disabled>MR</el-checkbox>
            <el-checkbox v-model="mrInfo.digitalCheck">数字资产码</el-checkbox>
        </div>
        <div class="tipInfo">
            调整XY值后点击“提交”按钮，滚动条及其后值将归0，但二维码在模型界面移动的位置会保存下来。
        </div>
        <div class="operateButton">
            <el-button @click="cancelEditing">取消</el-button>
            <el-button type="primary" @click="updateArQrcode">提交</el-button>
        </div>
    </div>

    <el-dialog
    v-model="dialogVisible"
    draggable
    :before-close="handleClose"
  >
  <template #header>
    <span class="qrCode-header icon iconfont icon-a-zu19588" style="color: var(--el-color-primary);"></span>
    <span class="main-title">下载MR二维码</span>
    <span class="subTitle">（已扫描次数:{{mrDetail.scanCount ? mrDetail.scanCount : 0 }}）</span>
  </template>
  <div id="arCodePdf">
      <div id="qrCodeBg">
          <div id="qrCodeContainer">
            <!-- <qr-code :size="169" :value="qrCodeText"></qr-code> -->
            <!-- <VueQr :size="169" :text="'qrCodeText'" correctLevel="3"></VueQr> -->
            <qrcode-vue :value="qrCodeText" :size="169" level="H" />
            <div id="qrCodeLogo"></div>
          </div>
          <div id="ArMakerName">{{mrDetail.name}}</div>
          <div id="ArMakerCode">{{mrDetail.code}}</div>
        </div>
    </div>
    <div id="arCodeTips" >该二维码打印后的尺寸应为14*14cm，请使用PDF阅读器进行打印，打印时选择打印方式为“实际大小”，即可避免打印后二维码尺寸有偏差</div>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="createPdf()">
          下载
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script lang="ts">
 export default {
    name: 'MrCard'
  }
</script>
<script setup lang="ts">
import useStore from '@/store';
import { BimMr, Project, SelectOptions } from '@/types';
import { computed, CSSProperties, getCurrentInstance, onMounted, PropType, reactive, ref, toRefs, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus';
import { sessionStorage } from '@/utils/storage'
import { getSimpleModelInfo } from '@/api/system/bimFolder';
import { PdfFromHtmlService } from '@/utils/pdf-from-html.service'
import { dataURLtoBlob, parseTime } from '@/utils';
import QrcodeVue from 'qrcode.vue'
import defaultImg from '@/assets/img/maleUser2.png'



const { app, bim } = useStore();
const { proxy }: any = getCurrentInstance();
const props = defineProps({
    mrDetail: {
        type: Object as PropType<BimMr>,
        required: true,
        default: () => {}
    },
    selectedId: {
        type: Number,
        required: true,
        default: 0
    },
    arQrcode: {
        type: Object as any,
        default: null
    }
})
// const initials = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']
// const nameOptions = Array.from({ length: 1000 }).map((_, idx) => ({
//   value: `Option ${idx + 1}`,
//   label: `${initials[idx % 10]}${idx}`,
// }))
interface Mark {
  style: CSSProperties
  label: string
}
const emits = defineEmits(['delMr','updateMr', 'imageClick','adjustCurrentQRCodeParam','editStatusChange','updateSuccess','update:currentArMarkerInfoId'])

type Marks = Record<number, Mark | string>
const marks = reactive<Marks>({
'-1': {
    style: {
        top: '-38px'
    },
    label: '-1'
  },
  0: {
    style: {
        top: '-38px'
    },
    label: '0'
  },
  1: {
    style: {
        top: '-38px'
    },
    label: '1'
  }
})
const bigMarks = reactive<Marks>({
'-100': {
    style: {
        top: '-38px'
    },
    label: '-100'
  },
  0: {
    style: {
        top: '-38px'
    },
    label: '0'
  },
  100: {
    style: {
        top: '-38px'
    },
    label: '100'
  }
})
const qrCodeText = computed(() => {
    let resQrCode = {
        version: "1.0.0",
        businessTypes: ["MR"],
        businessIds: [] as string[],
        extObj: null
    }
    const {modelId, modelCode, uuid} = props.mrDetail
    
    if(props.mrDetail.enableAsset) {
        resQrCode.businessTypes.push("Asset")
        resQrCode.businessIds.push(`${uuid}`)
        resQrCode.businessIds.push(`${modelId}:${modelCode}`)
    } else {
        resQrCode.businessIds.push(`${uuid}`)
    }
    return JSON.stringify(resQrCode)
})
let extentInfo = ref(false)
const state = reactive({
    tools: [
        { icon: 'icon-a-zu19577', title: '详情', active: false },
        // { icon: 'icon-a-zu19577', title: '详情', active: false},
        { icon: 'icon-xiazai1', title: '下载'},
    ],
    mrInfo: {
        id: props.mrDetail.id,
        name: props.mrDetail.name,
        code: props.mrDetail.code,
        x: 0,
        y: 0,
        angle: 0,
        mrCheck: true,
        digitalCheck: props.mrDetail.enableAsset,
    },
    dialogVisible: false,
    downloadArMarkerInfo: {} as any,
    project: {} as Project,
    nameOptions:[] as SelectOptions[],
    codeOptions:[] as SelectOptions[],
    bimrunProjectId: null
})
const {
    tools,
    mrInfo,
    dialogVisible,
    downloadArMarkerInfo,
    project,
    nameOptions,
    codeOptions,
    bimrunProjectId
} = toRefs(state)
// 修改展开详情的状态，每次只展开一个mr二维码的详细信息
// 改变详情按钮的状态
watch(() => props.selectedId,(val) => {
    extentInfo.value = (props?.mrDetail?.id === val)
    tools.value[0].active = extentInfo.value
})

watch(state.tools[0], (v: any) => {
    if(v.active) {
        // 详情展开设置当前name和code的可选项及默认选项
        getNameCodeSelect()
        setCurrentSelect()
        emits('updateMr', props.mrDetail)
        emits('update:currentArMarkerInfoId', props.mrDetail.id)
    }
}, {
    deep: true
})
// 初始加载时，比如新建，展开详情
onMounted(() => {
    state.bimrunProjectId = sessionStorage.get('bimProjectId')
    state.project = sessionStorage.get('project');
    // 获取项目详情是否展开
    extentInfo.value = (props?.mrDetail?.id === props.selectedId)
    tools.value[0].active = extentInfo.value
})
/** methods **/
// 将当前名称添加到选项中，如果选项中存在 当前选项则不需要重新添加
function setCurrentSelect() {
    if(props.mrDetail.name) {
        mrInfo.value.name = props.mrDetail.name
        let hasCurrentName
        nameOptions.value.forEach(it => {
            if(it.label === '当前选项') {
                hasCurrentName = true
                mrInfo.value.name = it.value
            }
        })
        if(!hasCurrentName) {
            nameOptions.value.unshift({label: '当前选项', value: props.mrDetail.name})
        }
    }
    if(props.mrDetail.code) {
        mrInfo.value.code = props.mrDetail.code
        let hasCurrentCode
        codeOptions.value.forEach(it => {
            if(it.label === '当前选项') {
                hasCurrentCode = true
                mrInfo.value.code = it.value
            }
        })
        if(!hasCurrentCode) {
            codeOptions.value.unshift({label: '当前选项', value: props.mrDetail.code})
        }
    }
}
// 获取当前name和code的可选项
async function getNameCodeSelect() {
    const api = await proxy.$api();
    const modelInfo:any = await getSimpleModelInfo(proxy.mrDetail.modelId)
    let allObj = {} as any
    let resObj = {} as any
    for(let i in modelInfo) {
      for(let j in modelInfo[i]) {
        if(!['是','','否','无','<无>'].includes(modelInfo[i][j])) {
          allObj[`${i}_${j}`] = modelInfo[i][j]
        }
      }
    }
    for(let i in allObj) {
        nameOptions.value.push({label: i, value: allObj[i]})
        codeOptions.value.push({label: i, value: allObj[i]})
    }
}
// 删除当前二维码
async function detailDel() {
    ElMessageBox.confirm('您确认删除该MR吗?', '警告', {
      customClass: 'warning',
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(async () => {
        const api = await proxy.$api();
        const res = await api.api.bimMrRest.remove.request({id: props.mrDetail.id})
        if(res && res.success) {
          ElMessage.success(res.message);
          emits('delMr',props.mrDetail.id)
        } else {
          ElMessage.error(res.message);
        }
      })
    const api = await proxy.$api();
}
// 点击图片
function coverClick() {
    emits('imageClick', props.mrDetail)
}
// 点击详情按钮，展开详情
// 点击下载按钮，弹出下载二维码的弹框
function toolClick(item: any) {
    if(item.title === '详情') {
        item.active = !item.active
        extentInfo.value = item.active
    }
    if(item.title === '下载') {
        arQrcodeDownload(props.mrDetail)
    }
}
// 下载二维码弹框
function arQrcodeDownload(item: any) {
    downloadArMarkerInfo.value = item;
    dialogVisible.value = true
  }
//   创建pdf
  async function createPdf() {
    PdfFromHtmlService.prototype.getPdfFromHtml({
      ele: document.getElementById('arCodePdf'),
      name: props.mrDetail.name
    });
    const api = await proxy.$api();
    const res = await api.api.bimMrRest.save.request({
        id: props.mrDetail.id,
        downloadCount: 1
    })
    if(res && res.success) {
        ElMessage.success('已下载')
        // 因为下载的数据更新，因此进行列表更新
        emits('updateSuccess')
    } else {
      ElMessage.error(res.message)
    }
  }
function handleClose() {
    dialogVisible.value = false
}
// 调整二维码位置
function exposureChanging(value:any) {
    emits('adjustCurrentQRCodeParam', {
      x: mrInfo.value.x,
      y: mrInfo.value.y,
      angle: mrInfo.value.angle,
    })
}
// 取消编辑
function cancelEditing() {
  resetMrInfo()
  tools.value[0].active = extentInfo.value = false
  emits('adjustCurrentQRCodeParam', {
      x: 0,
      y: 0,
      angle: 0,
  })
  emits('editStatusChange', 'cancel')
}
function resetMrInfo() {
    mrInfo.value.id = props.mrDetail.id
    mrInfo.value.name = props.mrDetail.name
    mrInfo.value.code = props.mrDetail.code
    mrInfo.value.x = 0
    mrInfo.value.y = 0
    mrInfo.value.angle = 0
    mrInfo.value.mrCheck = true
    mrInfo.value.digitalCheck = props.mrDetail.enableAsset
}
// 确定更新二维码信息
async function updateArQrcode() {
    const api = await proxy.$api();
    // 对二维码的位置和旋转角度进行更新
    const x = props.arQrcode ? props.arQrcode.position.x : props.mrDetail.x;
    const y = props.arQrcode ? props.arQrcode.position.y : props.mrDetail.y;
    const z = props.arQrcode ? props.arQrcode.position.z : props.mrDetail.z;
    const rx = props.arQrcode ? Number(((props.arQrcode.rotation['_x'] / Math.PI) * 180).toFixed(2)) : props.mrDetail.rx;
    const ry = props.arQrcode ? Number(((props.arQrcode.rotation['_y'] / Math.PI) * 180).toFixed(2)) : props.mrDetail.ry;
    const rz = props.arQrcode ? Number(((props.arQrcode.rotation['_z'] / Math.PI) * 180).toFixed(2)) : props.mrDetail.rz;
    const poseInfo = props.arQrcode ? JSON.stringify({position: props.arQrcode.position, quaternion: props.arQrcode.quaternion, normal: props.arQrcode.normal}) : props.mrDetail.poseInfo;
    const cameraPosition = JSON.stringify(bim.getCameraInfo());
    // console.log('normal:',props.arQrcode.normal)
    let pic
    // 更新缩略图
    const formData = new FormData();
    formData.append('attach', dataURLtoBlob(bim.getScreenShot(72,72)));
    formData.append('projectId', String(state.project.id))
    const uploadImgRes = await api.api.docRest.uploadImg.request(formData);
    if(uploadImgRes && uploadImgRes.success) {
      pic = uploadImgRes.result;
    } else {
      ElMessage.error(uploadImgRes.message);
      return
    }
    const res = await api.api.bimMrRest.save.request({
        id: props.mrDetail.id,
        x,
        y,
        z,
        rx,
        ry,
        rz,
        poseInfo,
        cameraPosition,
        name: state.mrInfo.name,
        code: state.mrInfo.code,
        enableAsset: state.mrInfo.digitalCheck,
        downloadCount: 0,
        pic
    })
    if(res && res.success) {
        tools.value[0].active = extentInfo.value = false
        emits('update:currentArMarkerInfoId', 0)
        emits('editStatusChange', 'update', props.mrDetail.id)
        // emits('updateSuccess')
        resetMrInfo()
        ElMessage.success('数据已经保存')
    } else {
      ElMessage.error(res.message)
    }
  }

defineExpose({
    coverClick
})
</script>
<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
.cardContainer {
    width: 100%;
    height: 94px;
    background: var(--el-bg-color);
    border-radius: 4px;
    display: flex;
    flex-direction: row;
    padding: 10px;
    box-sizing: border-box;
    position: relative;
    margin-bottom:10px;
    div{
        display: flex;
    }
    .delBtn {
        width: 14px;
        height: 14px;
        position: absolute;
        top: 10px;
        right: 10px;
        cursor: pointer;
        background: var(--el-bg-color-input);
        border-radius: 50%;
        color: var(--el-text-color-base);
    }
    .poster {
        width: 72px;
        height: 72px;
        border-radius: 4px;
        margin-right: 10px;
        background-repeat: no-repeat;
        background-position: center center;
        background-size: contain;
        cursor: pointer;
    }
    .cardInfo {
        width: calc(100% - 72px);
        display: flex;
        flex-direction: column;
        .title {
            display: block;
            width: 162px!important;
            height: 20px;
            font-size: 14px;
            font-family: var(--el-font-family-bold);
            text-align: left;
            color: var(--el-text-color-primary);
            line-height: 20px;
            letter-spacing: 0.7px;
            cursor: pointer;
            white-space:nowrap;
            text-overflow: ellipsis;
            overflow:hidden;
        }
        .code {
            display: block;
            width: 162px!important;
            height: 18px;
            font-size: 12px;
            font-weight: 400;
            text-align: left;
            color: var(--el-text-color-placeholder);
            line-height: 20px;
            letter-spacing: 0.6px;
            white-space:nowrap;
            text-overflow: ellipsis;
            overflow:hidden;
        }
        .tools {
            margin-top: 10px;
            // color: map.get($icon-color, '');
            color:var(--icon-color-default);
            .toolItem {
                cursor: pointer;
            }
            .toolItem:first-child {
                margin-right: 12px;
            }
            
        }
        .iconActive {
            color: var(--el-color-primary) !important;
        }

    }
}
.infoDetail {
    padding: 6px 10px 20px;
    width: 100%;
    height: 490px;
    background: var(--el-bg-color);
    box-sizing: border-box;
    color: var(--el-text-color-placeholder);
    .user {
        width: 260px;
        height: 44px;
        background: var(--el-bg-color-list);
        border-radius: 22px;
        padding: 9px;
        display: flex;
        flex-direction: row;
        align-items: center;
        .profile {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            .user-avatar {
                width: 24px;
                height: 24px;
                border-radius: 50%;
                object-fit: cover;
                vertical-align: middle;
            }
        }
        .userInfo {
            margin-left: 10px;
            font-size: 12px;
            font-weight: 400;
            text-align: left;
            color: var(--el-text-color-placeholder);
            line-height: 20px;
            letter-spacing: 0.6px;

        }
    }
    .mainInfo {
        padding: 16px 0;
        span {
            font-size: 14px;
            font-weight: 400;
            text-align: left;
            color: var(--el-text-color-primary);
            line-height: 20px;
            letter-spacing: 0.7px;
        }
    }
    .mrOffset {
        width: 260px;
        height: 160px;
        background: var(--el-bg-color-list);
        border: 1px solid #e4e4e4;
        border-radius: 4px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        align-items: center;
        
        .offsetRow {
            height: 46px;
            display: flex;
            flex-direction: row;
            align-items: center;
            font-size: 14px;
            font-weight: 400;
            text-align: left;
            color: var(--el-text-color-primary);
            span {
                margin-right: 10px;
            }
            .slider {
                width: 133px;
                margin-right: 10px;
                :deep(.el-slider__button) {
                    width: 14px;
                    height: 14px;
                }
            }
            .inputNum {
                width: 74px;
                .el-input-number--small {
                    width: 74px;
                    height: 22px;
                }
                :deep(.el-input-number--small .el-input-number__decrease) {
                    width: 16px;
                }
                :deep(.el-input-number--small .el-input-number__increase) {
                    width: 16px;
                }
            }

        }
    }
    .codes {
        font-size: 14px;
        font-weight: 400;
        text-align: left;
        color: var(--el-text-color-primary);
        line-height: 20px;
        span {
            margin-right: 10px;
        }
    }
    .tipInfo {
        width: 260px;
        height: 66px;
        padding: 10px;
        background: var(--el-bg-color-list);
        border-radius: 4px;
        font-size: 12px;
        font-weight: 400;
        text-align: left;
        color: var(--el-color-primary);
    }
    .operateButton {
        padding: 18px 0;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-end;
        .el-button {
            width: 60px;
            height: 22px;
            font-size: 12px!important;
            font-weight: 400;
            // color: var(--el-text-color-regular);
        }
    }
}
.qrCode-header {
    font-size: 18px;
    margin-right: 8px;
}
.main-title {
    font-size: 20px;
    font-weight: 400;
    text-align: left;
    color: var(--el-text-color-regular);
    letter-spacing: -0.12px;
}
.subTitle {
    font-size: 14px;
    font-weight: 400;
    text-align: left;
    color: var(--el-text-color-primary);
    line-height: 20px;
    letter-spacing: 0.7px;
}
#arCodePdf{
    overflow-y: auto;
    // height: 424px;
    // width: 420px;
    border-radius: 4px;
    padding: 30px 30px;
    box-sizing: border-box;

}
#qrCodeBg {
    padding-top: 50px;
    // padding-left: 95px;
    width: 360px;
    height: 360px;
    background: url('@/assets/img/mr/arcodeBg.png') no-repeat;
    background-size: cover;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
#arCodeTips{
    width: 420px;
    height: 58px;
    background: var(--el-bg-color-list);
    border-radius: 4px;
    // padding-left: 30px;
    display: inline-block;
    box-sizing: content-box;
    margin:10px 0;
    // width: 360px;
    // font-size: 10px;
    text-indent: 2em;
    font-size: 12px;
    font-weight: 400;
    text-align: left;
    color: var(--el-color-primary);
    line-height: 20px;
    padding: 13px 12px;
    box-sizing: border-box;

}
#qrCodeLogo{
    width:42px;
    height:42px;
    position: absolute;
    top: calc(50% - 21px);
    left: calc(50% - 21px);
    background: url('@/assets/img/mr/arcode-logo.png') no-repeat;
    background-size: cover;
}
#qrCodeContainer{
    width: 169px;
    height: 169px;
    position: relative;
}
#ArMakerName, #ArMakerCode {
    width: 169px;
    height: 20px;
    font-size: 15px;
    color: var(--el-text-color-primary);
    text-align: center;
    vertical-align: middle;
    display: table-cell;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>