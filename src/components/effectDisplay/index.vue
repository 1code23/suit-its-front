<template>
  <!-- 情报板展示 -->
  <div class="boardImages" v-if="effectShow"  :key="carouselKey" :style="deviceTypeWeight">
    <div class="preview" >
      <el-carousel autoplay
        ref="refCarousel"
        :interval="showTime * 1000"
        indicator-position="none"
        arrow="none"
        :height="deviceTypeWeight.height"
        @change="change"
      >
        <el-carousel-item
          v-for="(item, index) in dataList"
          :key="index"
          :class="active == index ? 'carousel_show' : ''"
        >
          <div
            v-if="active == index"
            :class="active == index ? typeClass : ''"
            class="getItems"
          >
          <!-- {{ item.code }} -->
            <div class="full_27001" v-if="item.code==1">
              <div class="params_img">
                <img class="imgs" width="100%" src="@/assets/effectPics/1.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1 params_img1" :class="'params_img'+(parmIndex+1)">
                  <template v-if="parm.type=='num'">{{ dataList[index]['parameter'+(parmIndex)] }}</template>
                  <template v-if="parm.type=='pic'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="item.code==2">
              <div class="params_img">
                <img class="imgs" width="100%" src="@/assets/effectPics/2.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" :class="`params_img_1 params_img_type1 params_img_typeOneOne${parmIndex+1}`" :style="parmIndex==0?'display:none':''">
                  <template v-if="parm.type=='num'">{{ dataList[index]['parameter'+(parmIndex)] }}</template>
                  <template v-if="parm.type=='pic'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="dataList[index]['fileName'+parmIndex]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="top-text-bg params_img" v-else-if="isTopTextBg(item.code)" >
              <div class="top-text">
                <img
                    v-if="dataList[index]['parameter'+(1)]&&dataList[index]['fileName'+(1)]"
                    :src="dataList[index]['fileName'+1]"
                    alt=""
                    width="48"
                    height="48"
                  />
                  <div class="text"
                  :style="{
                    fontSize: item?.textObj?.textSize+'px',
                    fontFamily: item?.textObj?.textFont,
                    color: item?.textObj?.textColor
                  }"
                  v-html="getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0])"></div>
                  <!-- <span class="text">
                  
                    {{getContentTextTemplate(item?.content?.content).replace(/U/g, '').replace(/\{0\}/g, dataList[index]['parameter'+(0)]||0)}}
                  </span> -->
                </div>
              <img src="@/assets/effectPics/bgImgBottom.png" />
              <!-- 第一个和第二个参数设为 none 因为前面使用过了 -->
              <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" :style="`${parmIndex==0||parmIndex==1?'display:none':''}`" :class="`params_img_1 params_img_type1 params_img_typeOneOne${parmIndex+1-2}`">
                <template v-if="parm.type=='num'">{{ dataList[index]['parameter'+(parmIndex)] }}</template>
                <template v-if="parm.type=='pic'">
                  <img
                    v-if="dataList[index]['parameter'+(parmIndex)]&&dataList[index]['fileName'+(parmIndex)]"
                    :src="dataList[index]['fileName'+parmIndex]"
                    alt=""
                    width="48"
                    height="48"
                  />
                </template>
              </span>
            </div>
            <div class="top-text-bg params_img" v-else-if="isTopTextTwoBg(item.code)" >
              <div class="top-text">
                <img
                    v-if="dataList[index]['parameter'+(2)]&&dataList[index]['fileName'+(2)]"
                    :src="dataList[index]['fileName'+2]"
                    alt=""
                    width="48"
                    height="48"
                  />
                  <div class="text"
                  :style="{
                    fontSize: item?.textObj?.textSize+'px',
                    fontFamily: item?.textObj?.textFont,
                    color: item?.textObj?.textColor
                  }"
                  v-html="getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0,dataList[index]['parameter'+(1)]||0])"></div>
                </div>
              <img src="@/assets/effectPics/bgImgBottom.png" />
              <!-- 第一个和第二个参数设为 none 因为前面使用过了 -->
              <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" :style="`${parmIndex==0||parmIndex==1||parmIndex==2?'display:none':''}`" :class="`params_img_1 params_img_type1 params_img_typeOneOne${parmIndex+1-3}`">
                <template v-if="parm.type=='num'">{{ dataList[index]['parameter'+(parmIndex)] }}</template>
                <template v-if="parm.type=='pic'">
                  <img
                    v-if="dataList[index]['parameter'+(parmIndex)]&&dataList[index]['fileName'+(parmIndex)]"
                    :src="dataList[index]['fileName'+parmIndex]"
                    alt=""
                    width="48"
                    height="48"
                  />
                </template>
              </span>
            </div>
            <div class="top-text-bg params_img" v-else-if="isTopTextThreeBg(item.code)" >
              <div class="top-text">
                <img
                    v-if="dataList[index]['parameter'+(3)]&&dataList[index]['fileName'+(3)]"
                    :src="dataList[index]['fileName'+3]"
                    alt=""
                    width="48"
                    height="48"
                  />
                  <div class="text"
                  :style="{
                    fontSize: item?.textObj?.textSize+'px',
                    fontFamily: item?.textObj?.textFont,
                    color: item?.textObj?.textColor
                  }"
                  v-html="getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0,dataList[index]['parameter'+(1)]||0,dataList[index]['parameter'+(2)]||0])"></div>
                </div>
              <img src="@/assets/effectPics/bgImgBottom.png" />
              <!-- 第一个和第二个参数设为 none 因为前面使用过了 -->
              <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" :style="`${parmIndex==0||parmIndex==1||parmIndex==2||parmIndex==3?'display:none':''}`" :class="`params_img_1 params_img_type1 params_img_typeOneOne${parmIndex+1-4}`">
                <template v-if="parm.type=='num'">{{ dataList[index]['parameter'+(parmIndex)] }}</template>
                <template v-if="parm.type=='pic'">
                  <img
                    v-if="dataList[index]['parameter'+(parmIndex)]&&dataList[index]['fileName'+(parmIndex)]"
                    :src="dataList[index]['fileName'+parmIndex]"
                    alt=""
                    width="48"
                    height="48"
                  />
                </template>
              </span>
            </div>
            <div class="top-text-bg params_img" v-else-if="item.code=='17014'" style="color:red">
              <div class="top-text">
                <img
                    v-if="dataList[index]['parameter'+(2)]&&dataList[index]['fileName'+(2)]"
                    :src="dataList[index]['fileName'+2]"
                    alt=""
                    width="48"
                    height="48"
                  />
                  <span class="text"
                  :style="{
                    fontSize: item?.textObj?.textSize+'px',
                    fontFamily: item?.textObj?.textFont,
                    color: item?.textObj?.textColor
                  }"
                  v-html="getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0,dataList[index]['parameter'+(1)]||0])"></span>
                  <!-- <span class="text">
                    {{ getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0,dataList[index]['parameter'+(1)]||0]) }}
                  </span> -->
                </div>
              <img src="@/assets/effectPics/bgImgBottom.png"/>
              <!-- 第一个和第二个参数设为 none 因为前面使用过了 -->
              <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" :style="`${parmIndex==0||parmIndex==1||parmIndex==2?'display:none':''}`" :class="`params_img_1 params_img_type1 params_img_typeOneOne${parmIndex+1-3}`">
                <template v-if="parm.type=='num'">{{ dataList[index]['parameter'+(parmIndex)] }}</template>
                <template v-if="parm.type=='pic'">
                  <img
                    v-if="dataList[index]['parameter'+(parmIndex)]&&dataList[index]['fileName'+(parmIndex)]"
                    :src="dataList[index]['fileName'+parmIndex]"
                    alt=""
                    width="48"
                    height="48"
                  />
                </template>
              </span>
            </div>
            <!-- item.code==13207||item.code==13208 -->
            <div class="full_13207" v-else-if="isTopImg(item.code)">
              <img
                    v-if="dataList[index]['parameter'+(0)]&&dataList[index]['fileName'+(0)]"
                    :src="dataList[index]['fileName'+0]"
                    alt=""
                    width="48"
                    height="48"
                  />
              <div class="text"
              :style="{
                  fontSize: item?.textObj?.textSize+'px',
                  fontFamily: item?.textObj?.textFont,
                  color: item?.textObj?.textColor
                }" 
                v-html="getContentTextTemplateNew(item?.content?.content,[])"></div>
            </div>
            <div style="display:flex;align-items:center;vertical-align:middle" v-else-if="isTopImgOneText(item.code)">
              <img
                    v-if="dataList[index]['parameter'+(1)]&&dataList[index]['fileName'+(1)]"
                    :src="dataList[index]['fileName'+1]"
                    alt=""
                    width="48"
                    height="48"
                  />
                  <div class="text"
                    :style="{
                        fontSize: item?.textObj?.textSize+'px',
                        fontFamily: item?.textObj?.textFont,
                        color: item?.textObj?.textColor
                      }" 
                      v-html="getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0])"></div>
            </div>
            <div style="display:flex;align-items:center;vertical-align:middle" v-else-if="isTopImgTwoText(item.code)">
              <img
                    v-if="dataList[index]['parameter'+(2)]&&dataList[index]['fileName'+(2)]"
                    :src="dataList[index]['fileName'+2]"
                    alt=""
                    width="48"
                    height="48"
                  />
                  <div class="text"
                    :style="{
                        fontSize: item?.textObj?.textSize+'px',
                        fontFamily: item?.textObj?.textFont,
                        color: item?.textObj?.textColor
                      }" 
                      v-html="getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0,dataList[index]['parameter'+(1)]||0])"></div>
            </div>
            
            <div style="display:flex;align-items:center;vertical-align:middle" v-else-if="item.code==14502">
              <img
                    v-if="dataList[index]['parameter'+(0)]&&dataList[index]['fileName'+(0)]"
                    :src="dataList[index]['fileName'+0]"
                    alt=""
                    width="48"
                    height="48"
                  />
                  <div class="text"
                    :style="{
                        fontSize: item?.textObj?.textSize+'px',
                        fontFamily: item?.textObj?.textFont,
                        color: item?.textObj?.textColor
                      }" 
                      v-html="getContentTextTemplateNew(item?.content?.content,[0,dataList[index]['parameter'+(1)]||0,dataList[index]['parameter'+(2)]||0])"></div>
            </div>
            <div style="display:flex;align-items:center;vertical-align:middle" v-else-if="isTopImgThreeText(item.code)">
              <img
                    v-if="dataList[index]['parameter'+(3)]&&dataList[index]['fileName'+(3)]"
                    :src="dataList[index]['fileName'+3]"
                    alt=""
                    width="48"
                    height="48"
                  />
              <div class="text"
                :style="{
                  fontSize: item?.textObj?.textSize+'px',
                  fontFamily: item?.textObj?.textFont,
                  color: item?.textObj?.textColor
                }"
                v-html="getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0,dataList[index]['parameter'+(1)]||0,dataList[index]['parameter'+(2)]||0])"></div>
            </div>
             <!-- 限速情报板 -->
            <div class="full_17002" v-else-if="item.code==17002">
              <div class="top-text">
                <span class="text">客车</span>
                <span class="text">客车</span>
                <span class="text">客货</span>
                <span class="text">客货</span>
                <span class="text">应急车道</span>
              </div>
              <div class="bottom-img">
                <span class="img" v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" >
                  <img
                    v-if="dataList[index]['parameter'+(parmIndex)]&&dataList[index]['fileName'+(parmIndex)]"
                    :src="dataList[index]['fileName'+parmIndex]"
                    alt=""
                    width="48"
                    height="48"
                  />
                </span>
              </div>
            </div>
            <!-- 文字中含有一个参数 -->
            <div class="full_12001" v-else-if="isTextCode(item.code)">
               <div :style="{
                  fontSize: item?.textObj?.textSize+'px',
                  fontFamily: item?.textObj?.textFont,
                  color: item?.textObj?.textColor
                }" v-html="getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0])">
               </div>
            </div>
            <div class="full_17001 params_img" v-else-if="item.code==17001">
              <div class="top-text"  :style="{
                  fontSize: item?.textObj?.textSize+'px',
                  fontFamily: item?.textObj?.textFont,
                  color: item?.textObj?.textColor
                }" v-html="getContentTextTemplateNew(item?.content?.content,[dataList[index]['parameter'+(0)]||0])">
              </div>
              <img src="@/assets/effectPics/3.png"/>
              <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" :style="`${parmIndex==0?'display:none':''};margin-left:100px;margin-top:10px`" :class="`params_img_1 params_img_type1 params_img_typeOneOne${parmIndex+1-1}`">
                <template v-if="parm.type=='num'">{{ dataList[index]['parameter'+(parmIndex)] }}</template>
                <template v-if="parm.type=='pic'">
                  <img
                    v-if="dataList[index]['parameter'+(parmIndex)]&&dataList[index]['fileName'+(parmIndex)]"
                    :src="dataList[index]['fileName'+parmIndex]"
                    alt=""
                    width="48"
                    height="48"
                  />
                </template>
              </span>
            </div>
            <!-- 纯文字类型 -->
            <div v-else >
              <div
                :style="{
                  fontSize: item?.textObj?.textSize+'px',
                  fontFamily: item?.textObj?.textFont,
                  color: item?.textObj?.textColor
                }"
                v-html="getContentTextTemplateNew(item?.content?.content,[])"></div>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import useStore from '@/store';
  const { app } = useStore();
  const props = defineProps({
    boardList: {
      type: Array,
      default: () => []
    },
    boardForm: {
      type: Object,
      default: () => {}
    },
    effectShow: {
        type: Boolean,
        default: false
    },
    effectScale: {
        type: Boolean,
        default: false
    }
  })
  const active= ref(0) // 保证每次切换都会有效果显示
  const showTypeClass= ref('') // 显示的类名
  const carouselKey = ref(Math.random())
  const refCarousel = ref()//swiper
  const dataList = computed(()=>{
    return props.boardList
  })
  const typeClass = computed(()=>showTypeClass.value)
  const showTime = computed(()=>props.boardForm.showtime || 3)

  const isTopTextBg = computed(()=>{
    // '17005','17014','17027','17029'
    return (value:any)=>{
      const arr = ['17021','17019','17007']
      if(arr.includes(value)){
        return true
      }
      return false
    }
  })
  const isTopTextTwoBg =  computed(()=>{
    return (value:any)=>{
      const arr = ['17005','17023']
      if(arr.includes(value)){
        return true
      }
      return false
    }
  })
  const isTopTextThreeBg =  computed(()=>{
    return (value:any)=>{
      const arr = ['17005','17027','17029']
      if(arr.includes(value)){
        return true
      }
      return false
    }
  })
  const isTopImg =  computed(()=>{
    return (value:any)=>{
      const arr = ['13207','13208','13209','13210','13211','13212','13213','13214','13215','13216','13217','13218','13219','13220','13221','13222','13223','13224','13225','13226','13227','13228','13229','13230','13206',
        '13253','13301','13302','13252'
      ]
      if(arr.includes(value)){
        return true
      }
      return false
    }
  })
  
  const isTopImgOneText =  computed(()=>{
    return (value:any)=>{
      const arr = ['14206','14210','14219','14208','14217']
      if(arr.includes(value)){
        return true
      }
      return false
    }
  })
  const isTopImgTwoText =  computed(()=>{
    return (value:any)=>{
      const arr = ['14202','14213']
      if(arr.includes(value)){
        return true
      }
      return false
    }
  })
  const isTopImgThreeText =  computed(()=>{
    return (value:any)=>{
      const arr = ['14203','14503']
      if(arr.includes(value)){
        return true
      }
      return false
    }
  })
  
  
  const isTextCode =  computed(()=>{
    return (value:any)=>{
      const arr = ['12001','12002','12003','12004','12008','32001','32002','12007','32003','32004','12005','12006']
      if(arr.includes(value)){
        return true
      }
      return false
    }
  })
  const deviceTypeWeight= computed(()=>{
      const deviceType = {}
      deviceType.width = '1024px'
      deviceType.height = '128px'
      if (props.effectScale) {
        deviceType.transform = 'scale(0.3) translate(-1185px,-130px)'
      }
      return deviceType
    })
    
    // change
    function change(val) {
      active.value = val
    }
  
    // 切换显示方式
    function showtypeChange(val) {
      let showType = ''
      switch (val) {
        case '1'://立即显示
          showType = ''
          break
        case '闪烁':
          showType = 'flicker'

          break
        case '8'://左移出字
          showType = 'leftshift'
          break
        case '6'://上移出字
          showType = 'topshift'
          break
        case '9'://右移出字
          showType = 'rightshift'
          break
        case '7'://下移出字
          showType = 'downshift'
          break
        default:
          showType = ''
          break
      }
      showTypeClass.value = showType
    }
    function getContentTextTemplateNew(value:any,dataList:any){
      console.log(value,dataList,'value,dataList')
      if(!value) return 
      const list = JSON.parse(value).materialTxt.split('\\')
      const text = list.filter(item=>item[0]=='U')?list.filter(item=>item[0]=='U')[0]:''
      const text2 = list.filter(item=>item[0]=='N')?list.filter(item=>item[0]=='N')[0]:''
      const textNew = text.replace(/U/g, '')
      let textNew2 = ''
      if(text2){
        textNew2 = text2.replace(/N/g, '')
      }
      const textNewValue = replacePlaceholders(`${textNew}${textNew2?'<br/>'+textNew2:''}`,dataList)
      return textNewValue
    }
    function replacePlaceholders(str, arr) {
      if (typeof str !== 'string' || !Array.isArray(arr)) {
        return str;
      }
      
      return str.replace(/\{(\d+)\}/g, (match, index) => {
        const numIndex = parseInt(index);
        return arr[numIndex] !== undefined ? arr[numIndex] : match;
      });
    }

    showtypeChange(props.boardForm.showtype)
    // 显示方式
    watch(()=>props.boardForm.showtype,(value)=>{
      showtypeChange(value)
    },{
      deep:true
    })
    // 显示时间变化
    watch(()=>props.boardForm.showtime,()=>{
      carouselKey.value = Math.random()
    },{
      deep:true,
    })
    // 列表变化
    watch(()=>props.boardList,()=>{
      carouselKey.value = Math.random()
    },{
      deep:true,
    })
</script>

<style lang = "scss" scoped>
.top-text-bg{
  width: 100%;
  height: 100%;

  .top-text{
    text-align: center;
    height: 50%;
    padding-top: 20px;
    color: rgb(255, 255, 0);
    font-size: 30px;
    img,.text{
      vertical-align: middle;
      margin-right: 20px;
    }
    .text{
      display: inline-block;
    }
  }
  >img{
    width: 100%;
    position: absolute;
    bottom: 0;
  }
}
::v-deep .el-dialog__body {
  padding: 30px 50px 0 50px;
}
::v-deep .el-carousel--horizontal {
  width: 100%;
}
::v-deep .el-carousel__item {

  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0 !important;
  &.carousel_show {
    opacity: 1 !important;
  }
}
.full_79093 , .full_79092 , .full_79091{
  width: 100%;
  img{
    display: block;
    width: 100%;
    height: 100%;
  }
}
.params_img_one{
  top: 0px !important;
  left: 50% !important;
  transform: translateX(-50%) !important;
}
.params_img_two{
  top: 20px !important;
  left: 50% !important;
  transform: translateX(-50%) !important;
}
.event_span{
  cursor: pointer;
  &:hover{
    color: #409eff;
  }
}
.speed_limit{

  .span{
    display: block;
    border: 4px solid #ff0000;
    color: #ffff00;
    width: 62px;
    height: 64px;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    font-size: 36px;
  }
  &.speed_limit2{
    span{
      width: 48px;
      height: 48px;
    }
  }
}
.params{
  display: flex;
  align-items: center;
  .params_list{
    flex: 1;
    display: flex;
    align-items: center;
    margin-right: 10px;
    &:last-of-type{
      margin-right: 0px;
    }
    &>span{
      margin-right: 4px;
    }
    .iconShow{
      cursor: pointer;
    }

  }
}
.params_img{
  .imgs{
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%,-50%);
  }
  .params_img_1{
    position: absolute;
    display: block;
    z-index: 999;
    font-size: 32px;
    color: #f7041e;
    font-weight: bold;
    &.params_img_type_params1{
      left: 445px;
      top: 75px;
    }
    &.params_img_type_params2{
      left: 702px;
      top: 75px;
    }
    &.params_img_type_params3{
        left: 930px;
        top: 75px;
    }
    &.params_effect_img1{
        left: 250px;
        top: 22px;
    }
    &.params_effect_img2{
        left: 412px;
        top: 22px;
    }
    &.params_effect_img3{
        left: 460px;
        top: 22px;
    }
    &.params_effect_img4{
        left: 507px;
        top: 22px;
    }
    &.params_effect_img5{
        left: 875px;
        top: 22px;
    }
    &.params_effect_img6{
        /* left: 180px; */
         /* top: 75px; */
        left: 30px;
        top: 79px;
    }
    &.params_effect_img7{
      /* left: 445px;
      top: 75px; */
        left: 260px;
        top: 79px;
    }
    &.params_effect_img8{
        /* left: 702px;
        top: 75px; */
        left: 520px;
        top: 79px;
    }
    &.params_effect_img9{
      /* left: 930px;
      top: 75px; */
        left: 800px;
        top: 79px;
    }
    &.params_img_effect1{
        left: 340px;
        top: 22px;
      }
    &.params_img_effect2{
        left: 495px;
        top: 22px;
    }
    &.params_img_effect3{
        left: 542px;
        top: 22px;
    }
    &.params_img_effect4{
        left: 590px;
        top: 22px;
    }
    &.params_img_effect5{
        /* left: 180px; */
         /* top: 75px; */
        left: 30px;
        top: 79px;
    }
    &.params_img_effect6{
      /* left: 445px;
      top: 75px; */
        left: 260px;
        top: 79px;
    }
    &.params_img_effect7{
        /* left: 702px;
        top: 75px; */
        left: 520px;
        top: 79px;
    }
    &.params_img_effect8{
      /* left: 930px;
      top: 75px; */
        left: 800px;
        top: 79px;
    }
    &.params_img_danger1{
      left: 30px;
      top: 115px;
    }
    &.params_img_danger2{
      left: 130px;
      top: 115px;
    }
    &.params_img_dangers1{
      left: 40px;
      top: 38px;
    }
    &.params_img_dangers2{
      left: 90px;
      top: 38px;
    }
    &.params_img_elNum1{
        left: 800px;
        top: 22px;
    }
    &.params_img_num1{
        left: 340px;
        top: 22px;
    }
    &.params_img_num2{
        left: 800px;
        top: 22px;
    }
    &.params_img_elsenum1{
      left: 674px;
      top: 22px;
    }
    &.item27093Class1{
      left: 260px !important;
      top: 30px !important;
    }
    &.params_img_elsenumber1{
      left: 340px;
      top: 22px;
    }
    &.params_img_elseimages2{
        /* left: 180px; */
         /* top: 75px; */
        left: 30px;
        top: 79px;
    }
    &.params_img_elseimages3{
      /* left: 445px;
      top: 75px; */
        left: 260px;
        top: 79px;
    }
    &.params_img_elseimages4{
        /* left: 702px;
        top: 75px; */
        left: 520px;
        top: 79px;
    }
    &.params_img_elseimages5{
      /* left: 930px;
      top: 75px; */
        left: 800px;
        top: 79px;
    }

    &.params_img_else1{
      left: 265px;
      top: 22px;
    }
    &.params_img_else2{
      left: 428px;
      top: 22px;

    }
    &.params_img_else3{
      left: 840px;
      top: 22px;

    }
    &.params_img_else4{
        /* left: 180px; */
         /* top: 75px; */
        left: 30px;
        top: 79px;
    }
    &.params_img_else5{
      /* left: 445px;
      top: 75px; */
        left: 260px;
        top: 79px;
    }
    &.params_img_else6{
        /* left: 702px;
        top: 75px; */
        left: 520px;
        top: 79px;
    }
    &.params_img_else7{
      /* left: 930px;
      top: 75px; */
        left: 800px;
        top: 79px;
    }
    &.params_img_elsetype1{
      left: 340px;
      top: 22px;
    }
    &.params_img_elsetype2{
      left: 492px;
      top: 22px;
    }
    &.params_img_elsetype3{
        /* left: 180px; */
         /* top: 75px; */
        left: 30px;
        top: 79px;
    }
    &.params_img_elsetype4{
        /* left: 445px;
        top: 75px; */
        left: 260px;
        top: 79px;
    }
    &.params_img_elsetype5{
        /* left: 702px;
        top: 75px; */
        left: 520px;
        top: 79px;
    }
    &.params_img_elsetype6{
        /* left: 930px;
        top: 75px; */
        left: 800px;
        top: 79px;
    }
    &.params_img_type1{
      left: 60px;
      top: 60px;
    }
    &.params_img_type2{
      left: 266px;
      top: 60px;
    }
    &.params_img_type3{
      left: 475px;
      top: 60px;
    }
    &.params_img_type4{
      left: 695px;
      top: 60px;
    }
    &.params_img_type5{
      left: 910px;
      top: 60px;
    }
    &.params_img_typeOne1{
      /* 原 */
      left: 180px;
      top: 75px;
    }
    &.params_img_typeOne2{
      left: 445px;
      top: 75px;
    }
    &.params_img_typeOne3{
      left: 702px;
      top: 75px;
    }
    &.params_img_typeOne4{
      left: 930px;
      top: 75px;
    }
    &.iiiiii{
      left: 260px;
      top: 30px;
    }
    &.params_img_typeOneOne1{
        left: 30px;
        top: 79px;
    }
    &.params_img_typeOneOne2{
      left: 260px;
      top: 79px;
    }
    &.params_img_typeOneOne3{
        left: 520px;
        top: 79px;
    }
    &.params_img_typeOneOne4{
        left: 800px;
        top: 79px;
    }
    &.params_img_27094_typeOneOne1{
        left: 26px;
        top: 79px;
    }
    &.params_img_27094_typeOneOne2{
      left: 254px;
      top: 79px;
    }
    &.params_img_27094_typeOneOne3{
        left: 517px;
        top: 79px;
    }
    &.params_img_27094_typeOneOne4{
        left: 815px;
        top: 79px;
    }
    &.params_img_27095_typeOneOne1{
      left: 26px;
      top: 79px;
    }
    &.params_img_27095_typeOneOne2{
      left: 254px;
      top: 79px;
    }
    &.params_img_27095_typeOneOne3{
      left: 517px;
      top: 79px;
    }
    &.params_img_27095_typeOneOne4{
      left: 815px;
      top: 79px;
    }
    &.params_img_97004_typeOneOne1{
        left: 14px;
        top: 11px;
        width: 22px;
        height: 23px;
        img{
          width: 100%;
          height: 100%;
        }
    }
    &.params_img_97004_typeOneOne2{
      left: 50px;
      top: 11px;
      width: 22px;
      height: 23px;
      img{
        width: 100%;
        height: 100%;
      }
    }
    &.params_img_97004_typeOneOne3{
        left: 86px;
        top: 11px;
        width: 22px;
        height: 23px;
        img{
          width: 100%;
          height: 100%;
        }
    }
    &.params_img_97004_typeOneOne4{
        left: 124px;
        top: 11px;
        width: 22px;
        height: 23px;
        img{
          width: 100%;
          height: 100%;
        }
    }
    &.params_img_97005_typeOneOne1{
      left: 14px;
      top: 8px;
      width: 22px;
      height: 23px;
      img{
        width: 100%;
        height: 100%;
      }
    }
    &.params_img_97005_typeOneOne2{
      left: 50px;
      top: 8px;
      width: 22px;
      height: 23px;
      img{
        width: 100%;
        height: 100%;
      }
    }
    &.params_img_97005_typeOneOne3{
      left: 86px;
      top: 8px;
      width: 22px;
      height: 23px;
      img{
        width: 100%;
        height: 100%;
      }
    }
    &.params_img_97005_typeOneOne4{
      left: 124px;
      top: 8px;
      width: 22px;
      height: 23px;
      img{
        width: 100%;
        height: 100%;
      }
    }
    &.params_img_emergencyCommand_6_typeOneOne1{
      left: 296px;
      top: 24px;
    }
    &.params_img_emergencyCommand_6_typeOneOne2{
      left: 592px;
      top: 24px;
    }
    &.params_img_emergencyCommand_6_typeOneOne3{
      left: 26px;
      top: 79px;
    }
    &.params_img_emergencyCommand_6_typeOneOne4{
      left: 254px;
      top: 79px;
    }
    &.params_img_emergencyCommand_6_typeOneOne5{
      left: 517px;
      top: 79px;
    }
    &.params_img_emergencyCommand_6_typeOneOne6{
      left: 815px;
      top: 79px;
    }
    &.params_img_emergencyCommand_7_typeOneOne1{
      left: 281px;
      top: 24px;
    }
    &.params_img_emergencyCommand_7_typeOneOne2{
      left: 561px;
      top: 24px;
    }
    &.params_img_emergencyCommand_7_typeOneOne3{
      left: 607px;
      top: 24px;
    }
    &.params_img_emergencyCommand_7_typeOneOne4{
      left: 26px;
      top: 79px;
    }
    &.params_img_emergencyCommand_7_typeOneOne5{
      left: 254px;
      top: 79px;
    }
    &.params_img_emergencyCommand_7_typeOneOne6{
      left: 517px;
      top: 79px;
    }
    &.params_img_emergencyCommand_7_typeOneOne7{
      left: 815px;
      top: 79px;
    }
    &.params_img_emergencyCommand_8_typeOneOne1{
      left: 281px;
      top: 24px;
    }
    &.params_img_emergencyCommand_8_typeOneOne2{
      left: 561px;
      top: 24px;
    }
    &.params_img_emergencyCommand_8_typeOneOne3{
      left: 607px;
      top: 24px;
    }
    &.params_img_emergencyCommand_8_typeOneOne4{
      left: 655px;
      top: 24px;
    }
    &.params_img_emergencyCommand_8_typeOneOne5{
      left: 26px;
      top: 79px;
    }
    &.params_img_emergencyCommand_8_typeOneOne6{
      left: 254px;
      top: 79px;
    }
    &.params_img_emergencyCommand_8_typeOneOne7{
      left: 517px;
      top: 79px;
    }
    &.params_img_emergencyCommand_8_typeOneOne8{
      left: 815px;
      top: 79px;
    }
    &.params_img1{
      left: 271px;
      top: 8px;
      /* width: 50px; */
      font-size: 32px;
      color: #f7041e;
      font-weight: bold;
    }
    &.params_img2{
      left: 109px;
      top: 75px;
    }
    &.params_img3{
      left: 360px;
      top: 75px;
    }
      &.params_img4{
      left: 614px;
      top: 75px;
    }
  }
}
.full_effect{
  .params_img{
    .params_img_else1{
      left: 340px;
    }
    .params_img_else2{
      left: 490px;
    }
    .params_img_else3{
      left: 545px;
    }
  }
}
.full_effect3{
  .params_img{
    .params_img_else1{
      left: 335px;
    }
    .params_img_else2{
      left: 490px;
    }
    .params_img_else3{
      left: 545px;
    }
  }
}
.full_effect2{
  .params_img{
    .params_img_effect1{
      left: 260px;
    }
    .params_img_effect2{
      left: 422px;
    }
    .params_img_effect3{
      left: 473px;
    }
    .params_img_effect4{
      left: 870px;
    }
  }
}
.full_color{
  position: relative;
  &>span{
    /* width: 60px; */
    position: absolute;
    left: 112px;
    top: 35px;
    color: #fbee00;
  }
  &.full_color2{
   &>span{
    top: 166px;
    font-size: 44px;
   }
  }
  &.full_color3{
   &>span{
    top: 155px;
    font-size: 40px;
    left: 110px;
    color: #ff0000;
   }
  }
  &.full_color4{
   &>span{
    top: 130px;
    font-size: 40px;
    left: 100px;
    color: #fff;
   }
  }
  &.full_color5{
   &>span{
    top: 166px;
    font-size: 40px;
    left: 110px;
    color: #fff;
   }
  }
}
.full_47001{
  .full_color{
    span{
      top: 40px;
    }
  }
}
.params_one{
  display: flex;
  align-items: center;
  letter-spacing: -1px;
  &.params_one2{
    /* display: block; */
    .params_word_span{
      margin-left: 0;
      letter-spacing: -10px;
    }
    .params_word{
     letter-spacing: -16px;
    }
  }

}

.params_word2{
  letter-spacing: -2px;
  display: inline-block;
  min-width: 60px;
  .params_word_span{
    letter-spacing: -3px;
    margin-left: -9px;
  }
}
.params_word3{
   letter-spacing: -5px;
}
.params_word4{
   letter-spacing: -3px;
}
.params_word5{
   letter-spacing: -12px;
}
.params_word{
  letter-spacing: -4px;
  display: flex;
  align-items: center;
  .params_word_span{
    margin-left: 0px;
    letter-spacing: 0px;
  }
  .params_word_span2{
      margin-left: -0;
      letter-spacing: -3px;
  }

}
.emergency_name{
  text-align: center;
  .parameterSize_span{
    margin-left: -24px;
  }
}
.dialog_item_bottom {
  position: relative;
  .circle.el-icon-circle-plus-outline {
    position: absolute;
    left: 5px;
    cursor: pointer;
    font-size: 18px;
    top: 28px;
    z-index: 9;
    &:hover {
      color: #409eff;
    }
  }
}
.form_item_list {
  cursor: pointer;
  /* border: 1px solid #fff;
  &:hover{
    border: 1px solid #409eff;
  } */
  position: relative;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px 40px 0 20px;
  margin-bottom: 20px;
  &>.el-icon-remove-outline {
    cursor: pointer;
    color: #f56c6c;
    font-size: 18px;
    margin-left: 8px;
    margin-top: 8px;
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
  }
}
.parameters {
  display: flex;
  align-items: center;
  .iconShow {
    margin-left: 10px;
    display: flex;
    align-items: center;
  }
  .el-icon-circle-plus-outline {
    font-size: 24px;
    cursor: pointer;
    margin-left: 10px;
    &:hover {
      color: #409eff;
    }
  }
}
.boardImages{
    background-color: #000000;
}
.preview {

    /* padding: 2px; */
    display: flex;
    align-items: center;
    position: relative;
    height: 100%;
    width:100% ;
    &::after {
        position: absolute;
        content: " ";
        left: 0;
        top: 0;
        right: 0;
        bottom: 0;
        z-index: 9;
    }
}
.getItems {
  height: 100%;
  display: flex;
  align-items: center;
  z-index: 99;
  width: 100%;
  justify-content: center;
  .full_27001,.params_img{
    width: 100%;
    height: 100%;
  }
  .full_17002{
    width: 100%;
    height: 100%;
    padding: 10px 20px;
    
    .top-text,.bottom-img{
      color: #fff;
      align-items: center;
      font-size:24px;
      .text{
        display: inline-block;
        width: 20%;
        text-align: center;
      }
      .img{
        width: 20%;
        margin-top: 20px;
        text-align: center;
        display: inline-block;
      }
    }
  }
  .full_17001{
    width: 100%;
    height: 100%;
    .top-text{
      margin: auto;
      text-align: center;
      height: 50%;
      line-height:60px;
    }
    img{
      width: 100%;
      height: 50%;
    }
  }
  .full_12002{
    display: flex;
    align-items: center;
    .text{
      padding-left: 20px;
    }
  }
  .full_13207{
    display: flex;
    align-items: center;
    vertical-align: middle;
    .text{
      padding-left: 20px;
    }
  }
  
}
.flicker {
  animation: mydeamon linear 1 normal;
  animation-duration: 1s;
}

@keyframes mydeamon {
  0% {
    opacity: 0;
  }
  35% {
    opacity: 1;
  }
  75% {
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.leftshift {
  animation: leftshift linear 1 normal;
  animation-duration: 1s;
}

@keyframes leftshift {
  0% {
    transform: translateX(-100%);

    -webkit-transform: translateX(-100%);
    opacity: 0;
  }
  75% {
    transform: translateX(-50%);

    -webkit-transform: translateX(-50%);
    opacity: 0;
  }
  100% {
    transform: translateX(0%);

    -webkit-transform: translateX(0%);
    opacity: 1;
  }
}
.rightshift {
  animation: rightshift linear 1 normal;
  animation-duration: 1s;
}

@keyframes rightshift {
  0% {
    transform: translateX(100%);

    -webkit-transform: translateX(100%);
    opacity: 0;
  }
  75% {
    transform: translateX(50%);

    -webkit-transform: translateX(50%);
    opacity: 0;
  }
  100% {
    transform: translateX(0%);

    -webkit-transform: translateX(0%);
    opacity: 1;
  }
}
.topshift {
  animation: topshift linear 1 normal;
  animation-duration: 1s;
}

@keyframes topshift {
  0% {
    transform: translateY(-100%);

    -webkit-transform: translateY(-100%);
    opacity: 0;
  }
  75% {
    transform: translateY(-50%);

    -webkit-transform: translateY(-50%);
    opacity: 0;
  }
  100% {
    transform: translateY(0%);

    -webkit-transform: translateY(0%);
    opacity: 1;
  }
}
.downshift {
  animation: downshift linear 1 normal;
  animation-duration: 1s;
}

@keyframes downshift {
  0% {
    transform: translateY(100%);

    -webkit-transform: translateY(100%);
    opacity: 0;
  }
  75% {
    transform: translateY(50%);

    -webkit-transform: translateY(50%);
    opacity: 0;
  }
  100% {
    transform: translateY(0%);

    -webkit-transform: translateY(0%);
    opacity: 1;
  }
}
</style>
