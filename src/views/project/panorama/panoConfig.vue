<template>
  <div class="krpanoContainer">
    <!-- krpano -->
    <div id="pano" element-loading-text="加載中..." ></div>
    <!-- v-loading="imgloading" element-loading-text="加載中..." -->

    <div class="bottom" :style="bottomStyle">
      <!-- 拖拽栏 -->
      <div class="control" v-for="(item, index) in assistComponents" :key="index" :class="item.isActive ? 'is-active' : ''" @click="tagClickHandle(item)">
        <!-- <draggable
          :list="assistComponents"
          tag="div"
          v-bind="{group:{ name:'widget', pull:'clone',put:false},sort:false, ghostClass: 'ghost'}"
          @end="handleWidgetAdd"
          item-key="id"
        >
          <template #item="{element, index}">
            <img :src="element.url" alt="" :id="element.id" :name="element.url" :key="index">
          </template>
        </draggable> -->
        <img :src="item.url" alt="" v-if="!item.isActive">
        <i class="iconfont" :class="item.isActive ? 'icon-a-zu19611-copy' : 'icon-a-zu196111'" v-else></i>
      </div>
      <!-- 视口列表 -->
      <panoViewpointList
        :dataList="viewpointList"
        v-model:imgUrl="viewpointImgUrl"
        v-model:viewpointForm="viewpointForm"
        v-model:drawerVisible="drawerVisible"
        v-model:panelType="panelType"
        @getViewpointList="getViewpointList"
        @flyTo="flyTo"
      />
    </div>

    <div class="btn">
      <el-button type="primary" @click="openUpload">修改全景图</el-button>
    </div>

    <!-- 右侧面板 -->
    <Drawer
      v-model:display="drawerVisible"
      :inner="true"
      :mask="false"
      position="right"
    >
      <panoViewpointForm
        v-if="panelType === 'viewpoint'"
        :imgUrl="viewpointImgUrl"
        v-model:viewpointForm="viewpointForm"
        :panoViewpoint="panoViewpoint"
        @getViewpointList="getViewpointList"
        @getPanoImage="getPanoImage"
        @getLookat="getLookat"
        @close="close"/>
      <panoTagForm
        v-if="panelType === 'tag'"
        :position="tagPosition"
        :tagForm="tagForm"
        :tagObject="tagObject"
        @create_hotspot_data="create_hotspot_data"
        @add_hotspot_text="add_hotspot_text"
        @update_hotspot_pos="update_hotspot_pos"
        @update_hotspot_name="update_hotspot_name"
        @update_hotspot_text="update_hotspot_text"
        @removeTag="removeTag"
        @close="close"/>
    </Drawer>

    <!-- 上传图片弹框 -->
    <el-dialog title="修改全景图" v-model="showImgUpload">
      <el-upload
        action="#"
        ref="uploadRef"
        :auto-upload="false"
        :limit="1"
        :on-change="fileChange"
        v-model:file-list="imgList"
        list-type="picture-card"
        center
      >
        <div class="upload_content">
          <img :src="panoramaUploadImg" alt="">
          <p>点击上传</p>
        </div>
        <template #file="{ file }">
          <div>
            <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
            <span class="el-upload-list__item-actions">
              <span
                class="el-upload-list__item-delete"
                @click="handleRemove(file)"
              >
                <el-icon><Delete /></el-icon>
              </span>
            </span>
          </div>
        </template>
      </el-upload>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showImgUpload = false;">取 消</el-button>
          <el-button type="primary" @click="uploadImg">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
export default {
  name: 'Krpano'
}
</script>
<script setup lang="ts">
import { onMounted, onUnmounted, reactive, toRefs ,ref,getCurrentInstance, watch, computed} from 'vue';
import coordinate from '@/assets/img/panoramaTag1.png';
import { FilePageResult, PanoramaTag, PanoramaViewpoint, TagPosition} from '@/types';
import { ElMessage, ElLoading } from 'element-plus';
import useStore from '@/store';
import { sessionStorage } from '@/utils/storage';
import panoramaUploadImg from '@/assets/img/panoramaUpload.png';
import draggable from 'vuedraggable';
import panoTagForm from './component/panoTagForm.vue';
import panoViewpointForm from './component/panoViewpointForm.vue';
import panoViewpointList from './component/panoViewpointList.vue';
import { api } from '@/api';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();

const state = reactive({
  imgloading: false,
  panoramaImgMsg : {} as any,
  uploadFileRow : {} as any,
  imgURL : '' as any,
  imgList: [] as FilePageResult,
  dialogImageUrl : '',
  show : false,
  showImgUpload : false,
  krpano: {} as any,
  assistComponents: [
    {
      type: 'mark',
      name: '标注',
      id: 0,
      url: coordinate,
      isActive: false
    }
  ],
  posArr: [] as any,
  count: 0,
  currId: 0,
  dragFlag: false
})

const {
  imgloading,
  show,
  imgURL,
  imgList,
  showImgUpload,
  krpano,
  assistComponents,
  posArr,
  count,
  currId,
  dragFlag
} = toRefs(state)

  let currentTag = ref<any>({});
  let isEditTag = ref<boolean>(false);
  let isCreateTag = ref<boolean>(false);
  let drawerVisible = ref<boolean>(false);
  let panelType = ref<string>('');
  onMounted(() => {
    state.panoramaImgMsg = ref(sessionStorage.get('panoramaImgMsg'));
    state.imgURL = state.panoramaImgMsg.baseImage || ''
    initPano();
    getViewpointList(state.panoramaImgMsg.id);
    getTagList(state.panoramaImgMsg.id);
    addEventListener();
  })

  function addEventListener() {
    const doc = document.getElementById('pano');
    if(doc) {
      doc.addEventListener('click', (e) => {
        if(panelType.value === 'tag' && JSON.stringify(currentTag.value) !== "{}" && isEditTag.value === false) handleWidgetAdd(e);
      })
    }
  }

  //#region xml
  // 初始化
  function initPano() {
    const embedpano = (window as any).embedpano;
    // 创建全景容器
    embedpano({
      swf: null, // "krpano.swf", // flash渲染器
      xml: null, // "krpano.xml", // 主配置文件   缺省的时候会调用krpano.xml和krpano.swf  不加载设置0即可
      target:"pano", // 嵌入容器id
      id:"krpanoSWFObject", // 当前全景id，javascript接口调用会使用此id
      // bgcolor:"#000000",// 背景颜色
      html5:"prefer", // html5模式（auto：自动；prefer：优先使用html5；fallback：优先flash；only：只使用html5；always：始终使用html5-仅用于测试；never：始终使用flash；可加上webgl或css3d渲染技术，如auto+css3d）
      // flash: "auto",// flash模式（auto,prefer,fallback,only,never和html设置类似）
      // wmode:"window",// flash模式设置（window：窗口；opaque：不透明；opaque-flash：不透明，仅限flash；transparent：透明的；transparent-flash：透明的，仅限flash；direct：最佳性能，但可能不兼容旧系统和浏览器）
      // localfallback:"http://localhost:8090",
      // vars:{},// 在xml加载解析后设置启动变量
      // initvars: {},// 在xml加载解析前设置启动变量，可以在地址进行查询（our.html?initvars.variable=value）
      // // basepath:...// 基本路径 （相对于krpano.swf）
      consolelog: true,// 是否在浏览器控制台打印日志信息
      // mwheel:true,// 是否启用鼠标滚轮
      // focus:true,// 获得焦点
      // webglsettings:{preserveDrawingBuffer:false, depth:false, stencil:false},//webgl设置
      // mobilescale: 0.5, // 移动设备缩放
      // fakedevice:"",// "mobile", "tablet", "desktop"；模拟设备 （仅限测试）
      onready: krpano_onready_callback,// 准备就绪回调函数，一般当javascript调用krpano接口的时候，需要在此方法内
      // onerror:function(){},// 错误回调函数
      passQueryParameters:true, // 启用url查询参数（ html5, flash, wmode, mobilescale, fakedevice, initvars）作为变量传递，如tour.html?html5=only&startscene=scene2&initvars.design=flat
      // passQueryParameters:"xml,skin_settings.littleplanetintro,editmode"
    })
  }
  // xml
  function krpano_onready_callback(krpano: any) {
    state.krpano = krpano;
    state.panoramaImgMsg.baseImage?loadInitXml():1;
  }

  // 加载xml
  let currentViewpoint = ref<PanoramaViewpoint>({hlookat: 0, vlookat: 0, fov: 0, stagewidth: 0});
  function loadInitXml() {
    const imgUrl = state.imgURL;
    /**
     * <include> 载人其它的xml文件
     * <action>: 自定义动态代码，类似js中的function 需要时才载入
     * <lookat>: 视图设置, 观看全景的指定位置
     * <preview>：在装载全景图片的过程中显示一个小的
     * <scene>: 构建场景
     * asyncloop: 判断循环, 作用就相当于while, 只要判断条件为true, 就不断的执行方法体内的函数
     */
    const xmlString = `<krpano>
      <events onloadcomplete="normalview();"/>
      <action name="normalview">
        copy(lp_scene, xml.scene);
        copy(lp_hlookat, view.hlookat);
        copy(lp_vlookat, view.vlookat);
        copy(lp_fov, view.fov);
        copy(lp_fovmax, view.fovmax);
        copy(lp_limitview, view.limitview);
        set(view.limitview, lookto);
        lookat(calc(lp_hlookat - 180), 120, 150, 1, 0, 0);
        set(events[lp_events].onloadcomplete,
          delayedcall(0,
            if(lp_scene === xml.scene,
              set(control.usercontrol, off);
              copy(view.limitview, lp_limitview);
              set(view.vlookatmin, null);
              set(view.vlookatmax, null);
              tween(view.hlookat|view.vlookat|view.fov|view.distortion, calc('' + lp_hlookat + '|' + lp_vlookat + '|' + lp_fov + '|' + 0.0),
              3.0, easeOutQuad,
              set(control.usercontrol, all);
              tween(view.fovmax, get(lp_fovmax));
              );
            );
          );
        );
      </action>
      <contextmenu fullscreen="false" native="false" versioninfo="false" touch="false"></contextmenu>
      <preview url="${imgUrl}"/>
      <image>
        <sphere url="${imgUrl}" />
      </image>
      <view hlookat="0" vlookat="-5" fov="50" distortion="0"/>
      <action name="draghotspot">
        spheretoscreen(ath, atv, hotspotcenterx, hotspotcentery, calc(mouse.stagex LT stagewidth/2 ? 'l' : 'r'));
        sub(drag_adjustx, mouse.stagex, hotspotcenterx);
        sub(drag_adjusty, mouse.stagey, hotspotcentery);
        asyncloop(pressed,
          sub(dx, mouse.stagex, drag_adjustx);
          sub(dy, mouse.stagey, drag_adjusty);
          screentosphere(dx, dy, ath, atv);
        );
      </action>
    </krpano>`
    if(state.krpano) {
      // encodeURI() 把字符串作为 URI 进行编码
      state.krpano.call('loadxml(' + encodeURI(xmlString) + ', null, MERGE, BLEND(0.5));')
      state.imgloading = false;
    }
  }

  //#endregion

  //#region 全景图 - 图片
  // 弹出图片预览窗口
  function handlePictureCardPreview(file: any) {
    state.dialogImageUrl = file.url!
    state.show = true
  }
  // 按钮功能
  function openUpload(){
    state.showImgUpload = true
  }
  // 删除图片
  function handleRemove(file:any) {
    state.imgList.pop()

  }
  // 上传图片
  async function uploadImg(url:any){
    if(state.imgList.length === 0){
      state.showImgUpload = false
      return
    }else{
      state.showImgUpload = false
      const loadingInstance = ElLoading.service({
        target: '#pano',
      })
      const formdata = new FormData()
      formdata.append('attach',  state.uploadFileRow)
      const api = await proxy.$api();
      const res = await api.api.docRest.uploadImg.request(formdata);
      if (res.result) {
        state.imgURL = app.fileUrl + 'img/' + res.result
        state.panoramaImgMsg.baseImage = state.imgURL
        sessionStorage.set('panoramaImgMsg',state.panoramaImgMsg)
        loadInitXml()
        const res1 = await api.api.panoramaRest.save.request(state.panoramaImgMsg);
        if(res1 && res1.success) {
          ElMessage.success('上传成功');
          loadingInstance.close()
          state.imgList.pop()
        } else {
          if(res1) ElMessage.error(res.message);
        }
      } else {
        ElMessage.error(res.message);
      }
    }
  }
  // 选择完图片的事件
  async function fileChange(file:any) {
    const ext = file.name.substring(file.name.lastIndexOf('.') + 1)
    const extension =
      ext === 'jpg' || ext === 'png' || ext === 'webp' || ext === 'gif' || ext === 'jpeg'
    if (!extension) {
        ElMessage.error('只能上传图片')
        return false
    }
    // const isLt2M = file.size / 1024 / 1024 < 20000;
    // if (!isLt2M) {
    //   ElMessage.error('上传图片不能大于20M');
    //   return false
    // }
    state.uploadFileRow = file.raw
    return true
  }


  //#endregion


  //#region 标签相关
  let tagForm = ref<PanoramaTag>({});
  let tagDataList = ref<PanoramaTag[]>([]);
  let tagPosition = ref<TagPosition>({ath: 0, atv: 0});
  let tagArr = ref<any>([]);
  let tagObject = ref<any>({});
  // 获取标签列表
  async function getTagList(id: number) {
    const api = await proxy.$api();
    const res = await api.api.panoramaRest.tagList.request({id: id});
    if(res && res.success) {
      // 更新标签列表
      tagDataList.value = res.result;
      addTagList();
    }
  }

  // 批量添加标签
  function addTagList() {
    tagDataList.value.forEach((item) => {
      create_hotspot_data(item);
    })
  }

  function create_hotspot_data(data: PanoramaTag) {
    let position = ref<TagPosition>({ath: 0, atv: 0});
    if(data.coordinate)  position = JSON.parse(data.coordinate);
    const tagObject = {
      ...data,
      iconUrl: coordinate,
      ...position,
      text: data.name
    }
    add_hotspot(tagObject);
    add_hotspot_text(tagObject);
  }

  // 添加热点
  function add_hotspot(tagObject: any, isNewCreate?: boolean) {
    if(isNewCreate) isEditTag.value = true;
    if(state.krpano && tagObject) {
      // addhotspot(name)  动态添加热点
      state.krpano.call('addhotspot(hs' + tagObject.id + ')');
      // 设置热点图片，支持SWF, JPG, PNG, GIF
      state.krpano.set('hotspot[hs' + tagObject.id + '].url', tagObject.iconUrl);
      // 设置球坐标
      state.krpano.set('hotspot[hs' + tagObject.id + '].ath', tagObject.ath);
      state.krpano.set('hotspot[hs' + tagObject.id + '].atv', tagObject.atv);
      // 设置热点是否跟随场景进行3D扭曲（默认为false）
      state.krpano.set('hotspot[hs' + tagObject.id + '].distorted', true);
      // 设置热点宽高
      state.krpano.set('hotspot[hs' + tagObject.id + '].height', '20');
      state.krpano.set('hotspot[hs' + tagObject.id + '].width', '20');
      // 设置
      state.krpano.set('hotspot[hs' + tagObject.id + '].visible', true);
      // 鼠标按下时执行动作
      // if(isNewCreate) state.krpano.set('hotspot[hs' + tagObject.id + '].ondown', 'draghotspot()');
      tagPosition.value.ath = tagObject.ath;
      tagPosition.value.atv = tagObject.atv;
      // 给热点添加事件
      addHotspotEvents(tagObject);
    }
  }

  // 添加热点文本
  function add_hotspot_text(tagObject: any) {
    // 设置热点图片上的文本
    state.krpano.call('addhotspot(hsz' + tagObject.id + ')');
    // 设置热点类型，image，text（textfield.）【默认为image】
    state.krpano.set('hotspot[hsz' + tagObject.id + '].type', 'text');
    // 设置背景颜色
    state.krpano.set('hotspot[hsz' + tagObject.id + '].bgcolor', '0xFFFFFF');
    state.krpano.set('hotspot[hsz' + tagObject.id + '].bgalpha', '0.8');
    state.krpano.set('hotspot[hsz' + tagObject.id + '].bgroundedge', '2');
    state.krpano.set('hotspot[hsz' + tagObject.id + '].css', 'color: #1890FF;padding: 0px 7px;font-weight: 700;font-size: 8px;');
    // 设置渲染方式 webgl、css3d
    state.krpano.set('hotspot[hsz' + tagObject.id + '].renderer', 'webgl');
    // 设置球坐标
    state.krpano.set('hotspot[hsz' + tagObject.id + '].ath', tagObject.ath);
    state.krpano.set('hotspot[hsz' + tagObject.id + '].atv', tagObject.atv - 2.0);
    // 设置文本内容
    state.krpano.set('hotspot[hsz' + tagObject.id + '].html', tagObject.text);
    // 设置是否场景缩放时，热点跟随缩放
    state.krpano.set('hotspot[hsz' + tagObject.id + '].zoom', true);
    state.krpano.set('hotspot[hsz' + tagObject.id + '].distorted', true);
    state.krpano.set('hotspot[hsz' + tagObject.id + '].smoothing', true);
    state.krpano.set('hotspot[hsz' + tagObject.id + '].scale', 0.6);
  }

  // 修改热点名称
  function update_hotspot_name(oldName: string, name: string) {
    const hotspot = state.krpano.get("hotspot").getItem(oldName);
    hotspot.name = name;
  }

  // 修改热点位置
  function update_hotspot_pos(name: string, ath: number, atv: number) {
    const hotspot = state.krpano.get("hotspot").getItem(name);
    hotspot.ath = ath;
    hotspot.atv = atv;
  }

  // 修改热点text
  function update_hotspot_text(name: string, text: string) {
    const hotspot = state.krpano.get("hotspot").getItem(name);
    hotspot.html = text;
  }

  /**
   * 添加标签 krpano
   */
   function addHotspotEvents(tagObject: any) {
    if(state.krpano && tagObject) {
      if (state.krpano.get('device.html5')) {
        // 鼠标点击事件
        state.krpano.set('hotspot[hs' + tagObject.id + '].onclick', (hs: any) => {
          tagPosition.value = { ath: tagObject.ath, atv: tagObject.atv };
          state.count++;
          setTimeout(() => {
            state.count = 0;
          }, 1000)
          if (state.count === 2) {
            // 双击调用的方法
          } else if(state.count === 1){
            // 单击调用的方法
            if(!isCreateTag.value) {
              tagForm.value = tagObject.value = Object.assign({}, tagObject);
              panelType.value = 'tag';
              drawerVisible.value = true; // 打开编辑框
              isEditTag.value = true; // 当前有标签在编辑状态
              state.krpano.set('hotspot[hs' + tagObject.id + '].ondown', 'draghotspot()');
            }
          }
        })
        // 鼠标按键松开时执行动作
        state.krpano.set('hotspot[hs' + tagObject.id + '].onup', (hs: any) => {
          if(isEditTag.value) {
            state.currId = tagObject.id;
            state.dragFlag = true;
            const hlookat = state.krpano.get('hotspot[hs' + tagObject.id + '].ath');
            const vlookat = state.krpano.get('hotspot[hs' + tagObject.id + '].atv');
            clicked(hlookat, vlookat);
            dragFlagFunc();
          }
        })
      }
    }
  }

  // 标签栏点击事件
  function tagClickHandle(tag: any) {
    if(!tagForm.value.id) {
      tag.isActive = !tag.isActive;
      if(!tag.isActive && !tagForm.value.id) {
        removeTag('hs' + tagObject.value.id);
        removeTag('hsz' + tagObject.value.id);
        close();
      }
      currentTag.value = tag.isActive ? tag : {};
      tagForm.value.type = tag.isActive ? tag.type : '';
      panelType.value = tag.isActive ? 'tag' : '';
    }
  }

  // 删除标签
  function removeTag(name: string) {
    state.krpano.call("removehotspot(" + name + ")");
  }

  /**
   * 标签拖拽结束后调用
   */
   function handleWidgetAdd(e: any) {
    // 获取屏幕坐标x,y
    const mx = e.offsetX; // offsetX
    const my = e.offsetY; // offsetY
    // 将屏幕上的x/y转换为球面中的h/v
    const pnt = state.krpano.screentosphere(mx, my);
    const h = pnt.x;
    const v = pnt.y;
    const random = 'hs' + ((Date.now() + Math.random()) | 0);
    // console.log("e: ", e);
    // 组织添加热点需要的数据
    const obj = tagObject.value = {
      id: currentTag.value.type + random,
      ath: h.toFixed(2),
      atv: v.toFixed(2),
      text: currentTag.value.name,
      iconUrl: currentTag.value.url
    }
    tagPosition.value = { ath: e.ath, atv: e.atv };
    state.posArr.push(tagPosition.value);
    tagArr.value.push(obj);
    panelType.value = 'tag';
    drawerVisible.value = true;
    isCreateTag.value = true;
    // 添加热点
    add_hotspot(obj, true);
  }

  // 热点图片拖拽结束后，更新热点文本的位置
  function clicked(h: number, v: number) {
    // // 获取鼠标的位置，相对于区域
    // const mx = state.krpano.get('mouse.x');
    // const my = state.krpano.get('mouse.y');
    // // 将屏幕上的x/y转换为球面中的h/v
    // const pnt = state.krpano.screentosphere(mx, my);
    // const h = pnt.x;
    // const v = pnt.y;

    if (state.dragFlag) {
      tagPosition.value = {
        ath: Number(h.toFixed(2)),
        atv: Number(v.toFixed(2))
      }
      state.posArr.map((e: any) => {
        if (e.id === state.currId) {
          e.pos = {
            ath: h.toFixed(2),
            atv: v.toFixed(2)
          }
        }
      })
      state.krpano.call(
        `set(hotspot[hsz${state.currId}].ath, ${h.toFixed(2)});`
      )
      state.krpano.call(
        `set(hotspot[hsz${state.currId}].atv, ${Number(v.toFixed(2)) - 2.0});`
      )
    }
  }

  // 拖拽结束后执行
  function dragFlagFunc() {
    setTimeout(() => {
      state.dragFlag = false
    }, 300)
  }

  //#endregion

  //#region 视口相关
  let panoViewpoint = ref<PanoramaViewpoint>({hlookat: 0, vlookat: 0, fov: 0, stagewidth: 0});
  let viewpointForm = ref<api.PanoramaViewpoint>({});
  let viewpointList = ref<api.PanoramaViewpoint[]>([]);
  // 获取视口列表
  async function getViewpointList(id: number) {
    const api = await proxy.$api();
    const res = await api.api.panoramaRest.viewpointList.request({id: id});
    if(res && res.success) {
      // 更新标签列表
      viewpointList.value = res.result;
    }
  }

  // 获取视口图片
  let viewpointImgUrl = ref<string>('');
  function getPanoImage() {
    const krpano = state.krpano.get("global");
    // 获取krpano截图
    const screenshotcanvas = krpano.webGL.makeScreenshot(500, 400, true, "canvas", 0, null, {w:0, h:0}, {});
    viewpointImgUrl.value = screenshotcanvas.toDataURL();
  }

  // 获取当前视口
  function getLookat() {
    const hlookat = state.krpano.get("view.hlookat");
    const vlookat = state.krpano.get("view.vlookat");
    const fov = state.krpano.get("view.fov");
    const stagewidth = state.krpano.get('stagewidth');
    panoViewpoint.value = {hlookat, vlookat, fov, stagewidth};
  }

  // flyTo
  function flyTo(viewpoint: PanoramaViewpoint) {
    const krpano = state.krpano.get("global");
    const stagewidth = state.krpano.get("stagewidth");
    const fov = viewpoint.stagewidth ? viewpoint.fov * (stagewidth / viewpoint.stagewidth) : viewpoint.fov;
    krpano.actions.lookto(viewpoint.hlookat, viewpoint.vlookat, fov, 'smooth(90,90,90)', true, true);
  }

  //#endregion

  function close(id?: number | string) {
    drawerVisible.value = false;
    isEditTag.value = false;
    // 去掉热点的拖拽事件
    if(panelType.value === 'tag') state.krpano.set('hotspot[hs' + id + '].ondown', ''); // tagObject.value.id
    tagObject.value = {};
    tagForm.value = {};
    viewpointForm.value = {};
    state.assistComponents[0].isActive = false;
    currentTag.value = {};
    panelType.value = '';
    isCreateTag.value = false;
  }

  const removepano = (window as any).removepano;
  onUnmounted(() => {
    // 移除全景
    removepano('krpanoSWFObject');
    removepano('pano');
  })

  const bottomStyle: any = computed(() => {
    return {
      width: drawerVisible.value ? 'calc(100% - 460px)' : 'calc(100% - 140px)',
      transition: 'width 0.6s'
    }
  })
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.krpanoContainer {
  width: 100%;
  height: calc(100vh - 100px);

  .bottom {
    position: absolute;
    bottom: 21.5px;
    // width: calc(100% - 140px);
    margin: 0 70px;
    text-align: center;

    .control {
      z-index: 2;
      width: 79px;
      height: 53px;
      line-height: 53px;
      opacity: 0.7;
      background: var(--el-bg-color);
      border-radius: 27px;
      box-shadow: 0px 3px 6px 0px var(--box-shadow-primary);
      // padding: 0 20.71px;
      padding: 5.24px 20.71px 3.74px 20.71px;
      margin: 0 auto;

      img {
        width: 37.58px;
        height: 44.02px;
        cursor: pointer;
      }

      i {
        font-size: 32px;
        cursor: pointer;
      }
    }

    .viewpointList {
      margin-top: 12px;
    }
  }


  .is-active {
    background: var(--el-color-primary) !important;
    padding: 0 20.71px !important;

    i {
      color: var(--el-text-color-base);
    }
  }

  #pano {
    width:100%;
    height:100%;
  }
  .btn {
    position: absolute;
    top: 8px;
    left: calc(50% - 40px);
    :deep(.el-button) {
      width: 94px;
      height: 32px;
      border-radius: 4px;
    }
  }

  :deep(.drawer-body) {
    background: var(--el-bg-color-list);
  }


}

:deep .el-dialog .el-dialog__footer{
  text-align: center;
  // padding: 20px 36px !important;
  .el-button{
      position: static;
    }
}
// 上传
:deep  .el-upload-list{
  width: 100%;
  height: 125px;
  display: flex;
  justify-content: center;
  overflow: hidden;
  background-color: var(--el-bg-color-list) ;

  .el-upload-list__item{
    width: 210px !important;
    height: 125px !important;
    margin: 0;
  }

  .el-upload--picture-card{
    width: 210px;
    height: 125px;
    margin: 0 !important;
    border-radius: 0;
    &:hover{

    border: 1px dashed var(--el-color-primary);
  }
  }
}
.upload_content {
  display: flex;
  flex-direction: column;
  align-items: center;

  & > p {
    margin-top: 12px;
    color: var(--el-text-color-disabled);
  }
}
</style>
