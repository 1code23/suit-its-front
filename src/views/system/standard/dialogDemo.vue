<template>
  <div class="app-container">
    <h3 id="16">16.弹出框</h3>

    <!-- 可编辑弹出框 -->
    <h4>可编辑弹出框</h4>
    <!-- 大于6 -->
    <div class="button-card" style="width: 100%;">
      <div class="button-card-button-area"
        style="padding-left:40px;padding-top:30px;display: flex;justify-content: start;">
        <span v-if="!visibleOverSix" @click="visibleOverSix = true" class="textBtn">点击打开弹出框</span>
        <el-dialog title="输入框数量大于6个" v-model="visibleOverSix" :close-on-click-modal="false" class="el-dialog_two">
          <template #header>
            <div class="my-header">
              <i class="icon iconfont icon-map-site-full"></i>
              <h4>系统布局配置</h4>
            </div>
          </template>
          <el-form require-asterisk-position="right" :rules = "rules"  :model="form" label-width="120px" label-position="top" class="overSixForm">
            <el-col :span="12">
              <el-row style="margin-top: 0px;">
                <el-form-item label="厂商名称" prop="name">
                  <el-input placeholder= "请输入名称" />
                </el-form-item>
                <el-form-item label="厂商编码" prop="code">
                  <el-input placeholder= "请输入编码" />
                </el-form-item>
                <el-form-item label="厂商电话">
                  <el-input placeholder= "请输入电话" />
                </el-form-item>
                <el-form-item label="联系人">
                  <el-input placeholder= "请输入联系人" />
                </el-form-item>

                <el-form-item label="签章图片" class="imgUpload">
                  <el-upload
                    action="#"
                      ref="uploadRef"
                      :auto-upload="false"
                      :limit="10"
                      :on-preview="handlePictureCardPreview"
                      multiple
                      list-type="picture-card"
                    >
                      <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
                    </el-upload>
                    <ShowImg
                    :imgUrl="state.dialogImageUrl"
                    @close="state.show = false"
                    v-show="state.show"/>
                </el-form-item>
              </el-row>
            </el-col>

            <el-col :span="10">
              <el-row>
                <el-form-item label="地址">
                  <PositionSelect title="带地址选择器的示例弹框" />
                </el-form-item>

                <el-form-item label="联系人">
                  <el-switch class="el-switch-fill" v-model="value0" inline-prompt active-text="激活" inactive-text="禁用"
                    style="font-size: 10px !important;" />
                </el-form-item>

                <el-form-item label="参数" class="jsonItem">
                  <VAceEditor lang="json" label-position:top class="ace-editor" />
                </el-form-item>

              </el-row>

            </el-col>
          </el-form>
          <template #footer>
            <div class="dialog-footer dialog-footer_center">
              <el-button @click="(formOverSix.data = {}), (visibleOverSix = false)">取 消</el-button>
              <el-button type="primary" @click="(formOverSix.data = {}), (visibleOverSix = false)">保存</el-button>
            </div>
          </template>
        </el-dialog>
      </div>
      <div class="button-card-text-area" style="padding:20px 37px;">
        <p>当输入框的数量>6个时所用的宽边框;输入框优先放置在左边。</p>
      </div>
    </div>


    <!-- 小于6 -->
    <div class="button-card" style="width: 50%;">
      <div class="button-card-button-area blowSixBox"
        style="padding-left:40px;padding-top:30px;display: flex;justify-content: start;">
        <span v-if="!visibleBelowSix" @click="visibleBelowSix = true" class="textBtn">点击打开弹出框</span>
        <el-dialog title="输入框数量小于等于6个" class="viewDialog" v-model="visibleBelowSix" :close-on-click-modal="false"  >
          <template #header>
            <div class="my-header">
              <i class="icon iconfont icon-map-site-full"></i>
              <h4>输入框数量小于等于6个</h4>
            </div>
          </template>

          <el-form require-asterisk-position="right" :rules = "rules" :model="form" label-width="120px" label-position="top" class="blowSixForm">
            <el-form-item label="厂商名称" prop="name">
              <el-input placeholder= "请输入名称" />
            </el-form-item>
            <el-form-item label="厂商编码" prop="code">
              <el-input placeholder= "请输入编码"/>
            </el-form-item>
            <el-form-item label="厂商电话">
              <el-input placeholder= "请输入电话"/>
            </el-form-item>
            <el-form-item label="权限类型">
              <el-radio-group v-model="blowSixValue">
                <el-radio label="1" size="large">菜单</el-radio>
                <el-radio label="2" size="large">目录</el-radio>
                <el-radio label="3" size="large">按钮</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="结构名称">
              <el-tree 
              :data="structureList" 
              node-key="id" 
              ref="treeRef" 
              :expand-on-click-node="false"  
              class="tree structure">
          <template #default="{ node}">
            <span class="custom-tree-node" >
              <img v-if="node.level === 1" src="@/assets/img/attach.jpg" alt="" />
              <img v-else src="@/assets/img/subtree.png" alt="" />
              <span>{{ node.label}}</span>
              <span>
                <el-button  v-if="node.level === 1" class="tianjia"  size="small" link>
                  <i class="iconfont icon-tianjia" style="font-size: 12px;"></i>
                </el-button>
                <el-button v-if="node.level !== 1"  link>
                  <i class="iconfont icon-tianjia" style="margin-right: 5px; font-size: 12px;"></i>
                  添加
                </el-button>
                <el-button v-if="node.level !== 1"   size="small" link >
                  <i class="iconfont icon-wenbenshuru" style="margin-right: 5px"></i>
                  修改
                </el-button>
                <el-button v-if="node.level !== 1"  size="small" link>
                  <i class="iconfont icon-shanchu1"></i>
                  删除
                </el-button>
              </span>
            </span>
          </template>
          </el-tree>
            </el-form-item>
          </el-form>

          <template #footer>
            <div class="dialog-footer">
              <el-button @click="(formBelowSix.data = {}), (visibleBelowSix = false)">取 消</el-button>
              <el-button type="primary" @click="(formBelowSix.data = {}), (visibleBelowSix = false)">保存</el-button>
            </div>
          </template>
        </el-dialog>
      </div>
      <div class="button-card-text-area" style="padding:20px 37px;">
        <p>当输入框的数量>6个时所用的宽边框;输入框优先放置在左边。</p>
      </div>
    </div>


    <!-- 查看框 -->
    <h4>弹出框查看状态</h4>
    <h4>弹出框高度不得超过 696px，超过时进行滚动。当字段>200px时单独一行；&lt;=200px时，在不影响逻辑的前提下2个&lt;=200px为一行。</h4>

    <div class="button-card">
      <div class="button-card-button-area" style="padding-left:40px;padding-top:30px;">
        <span v-if="!visibleOnlyView" @click="visibleOnlyView = true" class="textBtn">点击打开查看框</span>
        <el-dialog title="查看状态弹出框" v-model="visibleOnlyView" :close-on-click-modal="false" class="viewDialog">
          <template #header>
            <div class="my-header">
              <i class="icon iconfont icon-yanjing02-mianxing"></i>
              <h4>查看</h4>
            </div>
          </template>
          <s-form :list="formOnlyView.list" v-model="formOnlyView.data" :isEdit="false" label-width="100px"
            label-position="top" requireAsteriskPosition="right" class="viewForm"/>
          <template #footer>
            <div class="dialog-footer">
              <el-button @click="visibleOnlyView = false">取 消</el-button>
              <el-button type="primary" @click="visibleOnlyView = false">保存</el-button>
            </div>
          </template>
        </el-dialog>
      </div>
      <div class="button-card-text-area" style="padding:20px 37px;">
        <p>只能查看，不能编辑的弹框</p>
      </div>
    </div>

    <!-- 提示框 -->
    <h4>提示框</h4>
    <!-- 提示 -->
    <div class="button-card divide">
      <div class="button-card-button-area" style="padding-left:40px;padding-top:30px;">
        <!-- <el-button @click="showTipDialog3">提示3</el-button> -->
        <span v-if="!showTipDialog" @click="showTipDialog = true" class="textBtn">点击打开提示框</span>
        <el-dialog v-model="showTipDialog" class="dialogMoveBgc yellowBgc">
          <template #header>
            <div class="my-header" style="color: var(--el-color-warning);">提示</div>
          </template>
            <div class="my-body">
              <img src="@/assets/img/MessageBox/warning.png" alt="">
              <div>是否绑定当前业务项目的bimRun项目?</div>
            </div>
          <template #footer>
            <div class="my-footer">
              <el-button @click="showTipDialog = false">取消</el-button>
              <el-button type="warning" @click="showTipDialog = false">
                确定
              </el-button>
            </div>
          </template>
        </el-dialog>
      </div>
      <div class="button-card-text-area" style="padding:20px 37px;">
        <p>用于提示的弹出框，以黄色为主色</p>
      </div>
    </div>
    <!-- 警告 -->
    <div class="button-card divide">
      <div class="button-card-button-area" style="padding-left:40px;padding-top:30px;">
        <span v-if="!showWarnDialog" @click="showWarnDialog = true" class="textBtn">点击打开警告提示框</span>
        <el-dialog v-model="showWarnDialog" class="dialogMoveBgc redBgc">
          <template #header>
            <div class="my-header" style="color: var(--el-color-danger);">警告</div>
          </template>
            <div class="my-body">
              <img src="@/assets/img/MessageBox/error.png" alt="">
              <div>确认删除已选中的数据项?</div>
            </div>
          <template #footer>
            <div class="my-footer">
              <el-button @click="showWarnDialog = false">取消</el-button>
              <el-button type="danger" @click="showWarnDialog = false">
                确定
              </el-button>
            </div>
          </template>
        </el-dialog>

      </div>
      <div class="button-card-text-area" style="padding:20px 37px;">
        <p>用于警告的弹出框，以红色为主色</p>
      </div>
    </div>

    <!-- 取消 -->
    <div class="button-card">
      <div class="button-card-button-area" style="padding-left:40px;padding-top:30px;">

        <span v-if="!showLogOutDialog" @click="showLogOutDialog = true" class="textBtn">点击打开登出提示框</span>
        <el-dialog v-model="showLogOutDialog" class="dialogMoveBgc blueBgc">
          <template #header>
            <div class="my-header" style="color: var(--el-color-primary);">登出</div>
          </template>
            <div class="my-body">
              <img src="@/assets/img/MessageBox/info.png" alt="">
              <div>确定注销并退出系统吗？</div>
            </div>
          <template #footer>
            <div class="my-footer">
              <el-button @click="showLogOutDialog = false">取消</el-button>
              <el-button type="primary" @click="showLogOutDialog = false">
                确定
              </el-button>
            </div>
          </template>
        </el-dialog>
        <div>
        </div>
      </div>
      <div class="button-card-text-area" style="padding:20px 37px;">
        <p>用于提示登出的弹出框，以蓝色为主色</p>
      </div>
    </div>

    <!-- 头像上传 -->
    <h4>头像上传框</h4>
    <div class="button-card">
      <div class="button-card-button-area" style="padding-left:40px;padding-top:30px;">
        <span v-if="!state.avatarUploadDemoVisible" type="primary"
          @click="state.avatarUploadDemoVisible = true" class="textBtn">点击打开头像上传框</span>
        <ImageCropper :width="300" :height="300"  url="/rest/user/uploadPhoto"
          @close="state.avatarUploadDemoVisible = false" field="attach" v-show="state.avatarUploadDemoVisible" />
      </div>
      <div class="button-card-text-area" style="padding:20px 37px;">
        <p>用于上传头像的弹出框，点击上传头像</p>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { reactive, toRefs, onMounted } from 'vue';
import { ElMessageBox } from 'element-plus';
import structureConfig from '@/views/project/structureConfig.vue'
export default {
  name: 'dialogDemo'
};
</script>
<script setup lang="ts">
import { ref } from 'vue';
import { ElMessage } from 'element-plus';
import useStore from '@/store';
const { app } = useStore();
const value0 = ref(false)
const showTipDialog = ref(true)
const showWarnDialog = ref(true)
const showLogOutDialog = ref(true)

const state = reactive({
  avatarUploadDemoVisible: true,
  dialogImageUrl : '',
  show : false,
  blowSixValue : "2",
  form: {
    list: [
      {
        tag: 'el-input',
        prop: 'name',
        label: '用户名',
        span: 24,
        maxlength: "31",
        width: "420px",
        placeholder: '请输入用户名',
        rules: [
          { required: true, message: '用户名不能为空' }
        ]
      }, {
        tag: 'el-input',
        prop: 'password',
        label: '密码',
        span: 24,
        type: 'password',
        maxlength: "31",
        placeholder: '请输入密码',
        rules: [
          { required: true, message: '密码不能为空' }
        ]
      }] as any,
    data: {
      name: '',
      password: ''
    },
    isEdit: true
  },
  formOnlyView: {
    data: {
      code: 'admin',
      id: 1681178155845647,
      ip: '223.166.28.136',
      logDate: 1681178155845,
      name: '管理员',
      path: '/meta-web/login',
      remark: '光以一个角度触及水，然后改变其路径。可以从因果关系的角度解释：因为空气与水的折射率不同，所以光改变了路径。 这是人类看待世界的方法。',
      value : '如果换一个角度看这个问题：光之所以改变路径，是为了最大限度减少它抵达目的所耗费的时间',
      note : '以将物理意义上的宇宙视为一种语言，其语法极度含混。每一个现象都是一种表述，可以用两种截然不同的角度加以诠释，一种是因果角度，一种是目的角度，两种都是成立的。无论上下文如何，任何一种解释角度都不会因此失效',
      prompt : '光如果走任何一条理论线，它在旅途中所费的时间都比实际线更长。换句话说，一束光实际选择的路线永远是最快的一条。这就是费尔马的最少时间律。',
      type : '规范'
    },
    list: [
      {
        prop: 'name',
        label: '用户',
      },
      {
        prop: 'code',
        label: '用户名'
      },
      {
        prop: 'logDate',
        label: '时间',
        viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
      },
      {
        prop: 'ip',
        label: 'IP地址'
      },
      {
        prop: 'path',
        label: '访问路径',
        span: 24
      },
      {
        prop: 'remark',
        label: '描述',
        span: 24
      },
      {
        prop: 'value',
        label: '值',
        span: 24
      },
      {
        prop: 'note',
        label: '备注',
        span: 24
      },
      {
        prop: 'prompt',
        label: '提示',
        span: 24
      },
      {
        prop: 'type',
        label: '类型',
        span: 24
      }
    ]
  },
  structureList:[
    {
      id : 5,
      label : '梧桐大道下辅道边坡',
      type : 'project',
      level : 1,
      children : [{
        label : '12',
        level : 2
      }]
    }
  ]as any,
  rules:{
    name: [
    { required: true , message : '请输入内容'},
  ],
    code : [
      {required : true, message : '请输入内容'}
    ]
  },
  visibleOnlyView: true,
  list: [] as any,
  imgList: [] as any,
  // 树结构
  formOverSix: {
    data: {} as any,
    list: [
      {
        tag: 'el-input',
        prop: 'title1',
        label: '标题一',
        span: 11.5,
        placeholder: '请输入标题一',
        maxlength: '30'
      },
      {
        tag: 'el-input',
        prop: 'title2',
        label: '标题二',
        span: 11.5,
        placeholder: '请输入标题二',
        maxlength: '30'
      },
      {
        tag: 'el-input',
        prop: 'title3',
        label: '标题三',
        span: 11.5,
        placeholder: '请输入标题三',
        maxlength: '30'
      },
      {
        tag: 'el-input',
        prop: 'title4',
        label: '标题四',
        span: 11.5,
        placeholder: '请输入标题四',
        maxlength: '30'
      },
      {
        tag: 'el-input',
        prop: 'title5',
        label: '标题五',
        span: 11.5,
        placeholder: '请输入标题五',
        maxlength: '30'
      },
      {
        tag: 'el-input',
        prop: 'title6',
        label: '标题六',
        span: 11.5,
        placeholder: '请输入标题六',
        maxlength: '30'
      },
      {
        tag: 'el-input',
        prop: 'title7',
        label: '标题七',
        span: 11.5,
        placeholder: '请输入标题七',
        maxlength: '30'
      }
    ] as any
  },
  formBelowSix: {
    data: {},
    list: [
      {
        tag: 'el-input',
        prop: 'title1',
        label: '厂商名称',
        span: 11.5,
        placeholder: '请输入名称',
        maxlength: '30'
      },
      {
        tag: 'el-input',
        prop: 'title2',
        label: '厂商编码',
        span: 11.5,
        placeholder: '请输入编码',
        maxlength: '30'
      },
      {
        tag: 'el-input',
        prop: 'title3',
        label: '厂商电话',
        span: 11.5,
        placeholder: '请输入电话',
        maxlength: '30'
      },
      {
        tag: 'el-input',
        prop: 'title4',
        label: '联系人',
        span: 11.5,
        placeholder: '请输入联系人',
        maxlength: '30'
      },


      {
        tag: 'el-input',
        prop: 'title5',
        label: '标题五',
        span: 11.5,
        placeholder: '请输入标题五',
        maxlength: '30'
      },

    ]
  },
  visibleBelowSix: true,
  visibleOverSix: true
});
const {
  form,
  formOnlyView,
  structureList,
  visibleOnlyView,
  formOverSix,
  formBelowSix,
  visibleBelowSix,
  visibleOverSix,
  rules,
  blowSixValue
} = toRefs(state);

function handlePictureCardPreview(file: any) {
    state.dialogImageUrl = file.url!
    state.show = true
  }
onMounted(() => { });
</script>

<!-- 结构配置弹框私有样式 -->
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.divide {
  margin-right: 20px;
}
:deep .imgpos{
  img{
    max-width: 800px !important;
  }
}

.textBtn{
  font-size: 14px;
  font-weight: 400;
  color: var(--el-color-primary);
  cursor: pointer;
}

.button-card {
  width: calc((100% - 10px)/2);
  border-radius: 4px;
  background: white;
  border: 1px solid var(--el-border-color-lighter);
  display: inline-block;
  margin-bottom: 2%;
}

.button-card-button-area {
  border-bottom: 1px solid var(--el-border-color-lighter);
  padding: 30px 20px;
}

.el-form-item__content {
  display: block;
  width: 420px;

  .el-input--large .el-input__wrapper {
    padding: 1px 15px;
    width: 420px;
  }

}

.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;

  .dialogTitle {
    // font-size: 16px;
    font-weight: bold;
    margin-bottom: 15px;
  }
}

//去除弹窗的遮罩层，消除弹窗的定位
.dialogBox {
  position: relative;
  overflow: hidden;
}

:deep .el-overlay-dialog {
  position: static;
  z-index: 0;
  overflow: hidden;
}

:deep .el-overlay {
  position: static !important;
  background-color: transparent !important;
  .el-dialog {
    position: static;
    overflow: hidden;
    -webkit-user-drag: none;
  }
}

//去除头像上传的遮罩层，消除定位
:deep .vue-image-crop-upload {
  position: static;
  background-color: transparent;
  .vicp-wrap {
    position: relative;
  }
}

// 通用表单格式修改
:deep .el-form {
  display: flex;
  flex-wrap: wrap;
  .el-form-item {
    width: 100%;
  }
  .buttonItem {
    margin-right: 10px;
    margin-left: 0px;
  }
}

// 修改小于6个项目的表单
:deep .blowSixForm {
  :first-child {
    margin-top: 0px;
  }
  .custom-tree-node {
    display: flex;
    align-items: center;
    .el-button {
      font-family: var(--el-font-family);
    }
    img{
      width: 16px;
      height: 16px;
      margin-right: 5px;
    }
    span:nth-of-type(2) {
      position: absolute;
      right: 36px;
      button{
        top: 12px;
        width: 22px;
        border-radius: 50%;
      }
    }
  }
  .el-tree-node__children{
    display: flex;
    position: relative;
    align-items: center;
      img{
        width: 16px;
        height: 16px;
        margin-right: 5px;
      }
      span:nth-of-type(2) {
        button{
          position : static;
          width: 82px;
          margin-left: 0;
          border-radius : 0;
          border: 0px;
          span {
            i {
              text-align: center;
              color: var(--el-color-primary);
            }
            font-weight: normal;
            color: var(--el-text-color-secondary);
          }
        }
      }
  }
}

// 修改超过6个项目的表单
:deep .overSixForm {
  .el-form-item {
    width: 420px;
  }
  :first-child.el-col {
    margin-right: 30px !important;
  }

  .jsonItem .el-form-item__content{
    height: 300px;
  }
  .el-col {
    .el-row {
      :first-child {
        margin-top: 0px;
      }
    }
  }
  // 按钮默认样式
  .el-switch-fill {
    margin-right: 40px;
  }
  
  // 地址组件居中
  .bdMapDiv div{
    align-items:center
  }
}



//修改查看状态弹出框
:deep .viewDialog {
  .el-dialog__body{
    // overflow-x: hidden;
    max-height: 527px !important;
    overflow-y: auto !important;
  }

  .viewForm .el-row{
  :nth-child(2) .el-form-item{
    margin-top: 0px;
  }
}

.el-form-item__content{
  div{
    width: 400px;
    line-height: 20px;
    overflow-wrap: break-word;
  }
}
}


// 设置弹窗属性(主要应用在项目大于6的表单)
:deep .el-dialog {
  border: 1px solid var(--el-border-color);
  box-shadow: 0px 3px 6px 1px var(--box-shadow-primary);
  border-radius: 8px;
  .el-dialog__header{
    position: relative;
  }
  .el-dialog__body {
    max-height: 600px;
    overflow: hidden;
    .imgUpload {
      overflow: hidden;
      .el-upload{
        margin-top: 0;
      }
      .el-upload-list{
        max-height: 116px;
        padding-left: 8px;
        padding-top: 10px;
        overflow-y: auto;
        border: 1px solid var(--el-border-color);
        .el-upload-list__item{
          margin-top: 0px !important;
        }
        :nth-child(4n){
          margin-right: 0px !important;
        }
      }
    }
  }
}


// 设置提示框样式
.titleClass{
  font-size: 18px !important;
}
.my-header{
  font-size: 18px;
  font-weight: bold;
}

.my-body{
  display: flex;
  align-items: center;
  div{
    padding-left: 5px;
  }
  i{
    color:red;
    z-index: 1000;
  }
}
:deep .dialogMoveBgc{
  width: 492px;
  height: 185px;
  background-image: none !important;
}

:deep .redBgc{
  .el-dialog__header{
    background: linear-gradient(180deg, #FFF5F5 0%, #FFFFFF 100%) !important;
  }
}
:deep .blueBgc{
  .el-dialog__header{
    background: linear-gradient(180deg, #D9EEFF 0%, #FFFFFF 100%) !important;
  }
}
:deep .yellowBgc{
  .el-dialog__header{
    background: linear-gradient(180deg, #FFF8EB 0%, #FFFFFF 100%) !important;
  }
}

:deep .blowSixBox{
  :first-child{
    z-index: 2000 !important;
  }

}
</style>