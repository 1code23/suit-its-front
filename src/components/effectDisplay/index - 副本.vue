<template>
  <!-- 情报板展示 -->
  <div class="boardImages" v-if="effectShow" :style="deviceTypeWeight">
    <div class="preview">
      <el-carousel
        ref="carousel"
        :interval="showTime * 1000"
        indicator-position="none"
        arrow="never"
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
            :style="boardFormObject()"
          >

            <div class="full_27001" v-if="item.id==27001">
              <div class="params_img">
                <img class="imgs" width="100%" src="@/assets/effectImages/params.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1 params_img1" :class="'params_img'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="commandList.includes(item.id)">
              <div class="params_img">
                <img
                  class="imgs"
                  width="100%"
                  :src="require(`@/assets/effectImages/${item.id}.png`)"
                  alt=""
                />
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1 params_img_type1" :class="item.id==27002?'params_img_type'+(parmIndex+1): (item.id == 27094 || item.id == 27095 || item.id == 97004 || item.id == 97005) ? 'params_img_'+ item.id + '_typeOneOne'+(parmIndex+1) : 'params_img_typeOneOne'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="item.id==27081||item.id==27082">
              <div class="params_img">
                <img class="imgs" width="100%" v-if="item.id==27081" src="@/assets/effectImages/27081.png" alt="">
                <img class="imgs" v-if="item.id==27082" width="100%" src="@/assets/effectImages/27082.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1" :class="'params_img_type_params'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="emergencyCommandList.includes(item.id)">
              <div class="params_img">
                <img
                  class="imgs"
                  width="100%"
                  :src="require(`@/assets/effectImages/${item.id}.png`)"
                  alt=""
                />
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1 params_img_type1" :class="`params_img_emergencyCommand${[2700101, 2700104, 2700107, 2700110].includes(item.id) ? '_6' : [2700102, 2700105, 2700108, 2700111].includes(item.id) ? '_7' : [2700103, 2700106, 2700109, 2700112].includes(item.id) ? '_8' : ''}_typeOneOne${(parmIndex+1)}`">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="item.id==27002||item.id==27018">
              <div class="params_img">
                <img class="imgs" v-if="item.id==27002" width="100%" src="@/assets/effectImages/27002.png" alt="">
                <img class="imgs" v-if="item.id==27018" width="100%" src="@/assets/effectImages/27018.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1 params_img_type1" :class="item.id==27002?'params_img_type'+(parmIndex+1):'params_img_typeOneOne'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="item.id==27003||item.id==27004||item.id==27009||item.id==27010">
              <div class="params_img">
                <img v-if="item.id==27003" class="imgs" width="100%" src="@/assets/effectImages/27003.png" alt="">
                <img v-if="item.id==27004" class="imgs" width="100%" src="@/assets/effectImages/27004.png" alt="">
                <img v-if="item.id==27009" class="imgs" width="100%" src="@/assets/effectImages/27009.png" alt="">
                <img v-if="item.id==27010" class="imgs" width="100%" src="@/assets/effectImages/27010.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1" :class="'params_img_elsetype'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="item.id==27029||item.id==27030">
              <div class="params_img">
                <img v-if="item.id==27029" class="imgs" width="100%" src="@/assets/effectImages/27029.png" alt="">
                <img v-if="item.id==27030" class="imgs" width="100%" src="@/assets/effectImages/27030.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1" :class="'params_effect_img'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" :class="item.id==27027||item.id==27028?'full_effect2':''" v-else-if="item.id==27025||item.id==27026||item.id==27027||item.id==27028||item.id==27033||item.id==27034">
              <div class="params_img">
                <img v-if="item.id==27025" class="imgs" width="100%" src="@/assets/effectImages/27025.png" alt="">
                <img v-if="item.id==27026" class="imgs" width="100%" src="@/assets/effectImages/27026.png" alt="">
                <img v-if="item.id==27027" class="imgs" width="100%" src="@/assets/effectImages/27027.png" alt="">
                <img v-if="item.id==27028" class="imgs" width="100%" src="@/assets/effectImages/27028.png" alt="">
                <img v-if="item.id==27033" class="imgs" width="100%" src="@/assets/effectImages/27033.png" alt="">
                <img v-if="item.id==27034" class="imgs" width="100%" src="@/assets/effectImages/27034.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1" :class="'params_img_effect'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002"  :class="item.id==27023||item.id==27024||item.id==27031||item.id==27032?'full_effect':''" v-else-if="item.id==27005||item.id==27006||item.id==27023||item.id==27024||item.id==27031||item.id==27032">
              <div class="params_img">
                <img v-if="item.id==27005" class="imgs" width="100%" src="@/assets/effectImages/27005.png" alt="">
                <img v-if="item.id==27006" class="imgs" width="100%" src="@/assets/effectImages/27006.png" alt="">
                <img v-if="item.id==27023" class="imgs" width="100%" src="@/assets/effectImages/27023.png" alt="">
                <img v-if="item.id==27024" class="imgs" width="100%" src="@/assets/effectImages/27024.png" alt="">
                <img v-if="item.id==27031" class="imgs" width="100%" src="@/assets/effectImages/27031.png" alt="">
                <img v-if="item.id==27032" class="imgs" width="100%" src="@/assets/effectImages/27032.png" alt="">
                <!-- {{ item.parameterScopeList }} -->
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1" :class="'params_img_else'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="item.id==27007||item.id==27008||item.id==27011||item.id==27019||item.id==27020||item.id==27021||item.id==27022||item.id==27093">
              <div class="params_img">
                <img v-if="item.id==27007" class="imgs" width="100%" src="@/assets/effectImages/27007.png" alt="">
                <img v-if="item.id==27008" class="imgs" width="100%" src="@/assets/effectImages/27008.png" alt="">
                <img v-if="item.id==27011" class="imgs" width="100%" src="@/assets/effectImages/27011.png" alt="">
                <img v-if="item.id==27019" class="imgs" width="100%" src="@/assets/effectImages/27019.png" alt="">
                <img v-if="item.id==27020" class="imgs" width="100%" src="@/assets/effectImages/27020.png" alt="">
                <img v-if="item.id==27021" class="imgs" width="100%" src="@/assets/effectImages/27021.png" alt="">
                <img v-if="item.id==27022" class="imgs" width="100%" src="@/assets/effectImages/27022.png" alt="">
                <img v-if="item.id==27093" class="imgs" width="100%" src="@/assets/effectImages/27093.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1" :class="[parm.type=='image_option'?'params_img_elseimages'+(parmIndex+1):'params_img_elsenumber'+(parmIndex+1), item.id == '27093' ? 'item27093Class'+(parmIndex+1): '']">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="item.id==27012||item.id==27013||item.id==27016||item.id==27017">
              <div class="params_img">
                <img v-if="item.id==27012" class="imgs" width="100%" src="@/assets/effectImages/27012.png" alt="">
                <img v-if="item.id==27013" class="imgs" width="100%" src="@/assets/effectImages/27013.png" alt="">
                <img v-if="item.id==27016" class="imgs" width="100%" src="@/assets/effectImages/27016.png" alt="">
                <img v-if="item.id==27017" class="imgs" width="100%" src="@/assets/effectImages/27017.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1" :class="parm.type=='image_option'?'params_img_elseimages'+(parmIndex+1):item.id==27016||item.id==27017?'params_img_elNum'+(parmIndex+1):'params_img_elsenum'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="item.id==27014||item.id==27015">
              <div class="params_img">
                <img v-if="item.id==27014" class="imgs" width="100%" src="@/assets/effectImages/27014.png" alt="">
                <img v-if="item.id==27015" class="imgs" width="100%" src="@/assets/effectImages/27015.png" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1" :class="parm.type=='image_option'?'params_img_elsetype'+(parmIndex+1):'params_img_num'+(parmIndex+1)">
                  <template v-if="parm.type=='int'">{{ dataList[index]['parameter'+(parmIndex+1)] }}</template>
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_27002" v-else-if="item.id==57002||item.id==47002">
              <div class="params_img">
                <img class="imgs" v-if="item.id==57002" width="100%" src="@/assets/effectImages/57002.jpg" alt="">
                <img class="imgs" v-if="item.id==47002" width="100%" src="@/assets/effectImages/47002.jpg" alt="">
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1" :class="item.id==57002?'params_img_danger'+(parmIndex+1):'params_img_dangers'+(parmIndex+1)">
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="36"
                      height="36"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_47001" v-else-if="item.id==47001">
              <div class="full_color">
                <img width="100%" src="@/assets/effectImages/71000.png" alt="">
                <span v-if="dataList[index].parameterSize >0">{{ item.parameter1 }}</span>
              </div>
            </div>
            <div class="full_79093" v-else-if="item.id==79093">
              <div class="full_color">
                <img width="100%" height="100%" src="@/assets/effectImages/13.png" alt="">
              </div>
            </div>
            <div class="full_79092" v-else-if="item.id==79092">
              <div class="full_color">
                <img width="100%" src="@/assets/effectImages/12.png" alt="">
              </div>
            </div>
            <div class="full_79091" v-else-if="item.id==79091">
              <div class="full_color">
                <img width="100%" src="@/assets/effectImages/11.png" alt="">
              </div>
            </div>
            <div class="full_72000" v-else-if="item.id==57001">
              <div class="full_color full_color2">
                <img width="100%" src="@/assets/effectImages/72000.png" alt="">
                <span v-if="dataList[index].parameterSize >0">{{ item.parameter1 }}</span>
              </div>
            </div>
            <div class="full_72000" v-else-if="meetList.includes(item.id)">
              <div class="full_color full_color2">
                <img
                  class="imgs"
                  width="100%"
                  :src="require(`@/assets/effectImages/${item.id}.png`)"
                  alt=""
                />
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1 params_img_one">
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="48"
                      height="48"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_72000" v-else-if="emergencyList.includes(item.id)">
              <div class="full_color full_color2">
                <img
                  class="imgs"
                  width="100%"
                  :src="require(`@/assets/effectImages/${item.id}.png`)"
                  alt=""
                />
                <span v-for="(parm,parmIndex) in item.parameterScopeList" :key="parmIndex" class="params_img_1 params_img_one params_img_two">
                  <template v-if="parm.type=='image_option'">
                    <img
                      v-if="dataList[index]['parameter'+(parmIndex+1)]&&dataList[index]['fileName'+(parmIndex)]"
                      :src="fileUrl+'img/' + dataList[index]['fileName'+(parmIndex)]"
                      alt=""
                      width="128"
                      height="128"
                    />
                  </template>
                </span>
              </div>
            </div>
            <div class="full_72000" v-else-if="item.id==57003||item.id==57004||item.id==57005||item.id==57006">
              <div class="full_color full_color3">
                <img v-if="item.id==57003" width="100%" src="@/assets/effectImages/57003.png" alt="">
                <img v-if="item.id==57004" width="100%" src="@/assets/effectImages/57004.png" alt="">
                <img v-if="item.id==57005" width="100%" src="@/assets/effectImages/57005.png" alt="">
                <img v-if="item.id==57006" width="100%" src="@/assets/effectImages/57006.png" alt="">
                <span v-if="dataList[index].parameterSize >0">{{ item.parameter1 }}</span>
              </div>
            </div>
            <div class="full_72000" v-else-if="item.id==57010||item.id==57011||item.id==57012||item.id==57013">
              <div class="full_color full_color4">
                <img v-if="item.id==57010" width="100%" src="@/assets/effectImages/57010.png" alt="">
                <img v-if="item.id==57011" width="100%" src="@/assets/effectImages/57011.png" alt="">
                <img v-if="item.id==57012" width="100%" src="@/assets/effectImages/57012.png" alt="">
                <img v-if="item.id==57013" width="100%" src="@/assets/effectImages/57013.png" alt="">
                <span v-if="dataList[index].parameterSize >0">{{ item.parameter1 }}</span>
              </div>
            </div>
            <div class="full_72000" v-else-if="item.id==57014">
              <div class="full_color full_color5">
                <img v-if="item.id==57014" width="100%" src="@/assets/effectImages/57014.png" alt="">
                <span v-if="dataList[index].parameterSize >0">{{ item.parameter1 }}</span>
              </div>
            </div>
            <div class="full_51000 full_79092" v-else-if="fPlateList.includes(item.id)">
              <div class="full_color full_color2">
                <img
                  class="imgs"
                  width="100%"
                  :src="require(`@/assets/effectImages/${item.id}.png`)"
                  alt=""
                />
              </div>
            </div>
            <div class="speed_limit" v-else-if="(item.deviceType&&item.deviceType.includes('限速板'))||item.deviceType=='车道指示器'" >
              <span style="letter-spacing:-1px" v-if="item.content&&!(item.content).includes('限速')" v-html="getContent(item.name,item)"></span>
              <span class="span" v-else>{{ item.name.split('限速')[1] }}</span>
            </div>
            <!-- <div v-else-if="item.deviceType=='应急车道（全彩）'" class="emergency_name">
              <div class="img">
                <img
                  v-if="item.icon"
                  :src="fileUrl+'img/' + item.fileName"
                  alt=""
                  :width="(item.iconSize)"
                  :height="(item.iconSize)"
                />
              </div>
              <span v-html="getContent(item.name,item)"></span>
            </div> -->
            <div v-else class="params_one" :class="item.textSize&&item.textSize.includes('128')?'params_one2':''">
              <img
                v-if="item.icon&&item.isIcon == '有'"
                :src="fileUrl+'img/' + item.fileName"
                alt=""
                :width="item.iconSize"
                :height="item.iconSize"
              />
              <div class="params_word2"
                   :class="item.id==43301||item.id==44401||item.id==34401||item.id==33301||item.id==54303||item.id==24501?'params_word':item.id==44101?'params_word3':item.id==54401?'params_word5':item.deviceType=='应急车道（全彩）'||item.id==33401||item.id==43401?'params_word4':''">
                <span v-html="getContent(item.content,item)"></span>
                <!-- <span class="params_word_span"
                      :class="item.deviceType=='F板（全彩）'?'params_word_span2':''"
                      v-if="dataList[index].parameterSize >0">
                  {{ item.parameters1 }}
                </span> -->
              </div>

            </div>

          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
  </div>
</template>

<script>
// import { mapGetters } from 'vuex'
export default {
/**
 * Props
 *
 * @prop {Array} boardList 命令内容显示集合
 * @prop {Object} boardForm 显示方式和显示时间
 *
 * @prop {Boolean} effectShow 是否显示
 * @prop {Boolean} effectScale 是否缩放显示
 * 图片路径已更改成effectImages文件夹
 */
  props: {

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
  },
  data() {
    return {
        active: 0, // 保证每次切换都会有效果显示
        showTypeClass: '' // 显示的类名
    }
  },
  computed: {
    // ...mapGetters(['fileUrl']),
    dataList() {
        return this.boardList
    },
    typeClass() {
        return this.showTypeClass
    },
    showTime() {
        return this.boardForm.showtime || 3
    },
    // 根据类型回显显示板的尺寸
    deviceTypeWeight() {
      const deviceType = {}
      if (!this.boardForm.deviceType) return deviceType
      if (this.boardForm.deviceType.includes('A板（双色）')) {
        deviceType.width = '480px'
        deviceType.height = '48px'
        if (this.effectScale) {
          // deviceType.scale = '0.6'
          deviceType.transform = 'scale(0.6) translateX(-140px)'
        }
      } else if (this.boardForm.deviceType.includes('A板（全彩）')) {
        deviceType.width = '1024px'
        deviceType.height = '128px'
        if (this.effectScale) {
          // deviceType.scale = '0.3'
          deviceType.transform = 'scale(0.3) translate(-1185px,-130px)'
        }
      } else if (this.boardForm.deviceType.includes('F板')) {
        deviceType.width = '160px'
        deviceType.height = '80px'
      } else if (this.boardForm.deviceType.includes('应急车道')) {
        deviceType.width = '208px'
        deviceType.height = '208px'
        if (this.effectScale) {
          // deviceType.scale = '0.3'
          deviceType.transform = 'scale(0.5) translate(-100px,-100px)'
        }
      } else if (this.boardForm.deviceType.includes('车道指示器')) {
        deviceType.width = '64px'
        deviceType.height = '64px'
      } else {
        deviceType.width = '64px'
        deviceType.height = '64px'
      }
      return deviceType
    },
    commandList() {
      const list = [27035, 27036, 27037, 27038, 27039, 27040, 27041, 27042, 27043, 27044, 27045, 27046, 27047, 27048, 27049, 27050, 27051, 27052, 27053, 27054, 27055, 27056, 27057, 27058, 27059, 27060, 27061, 27062, 27063, 27064, 27065, 27066, 27067, 27068, 27069, 27070, 27071, 27072, 27073, 27074, 27075, 27076, 27077, 27078, 27079, 27080, 27087, 27088, 27089, 27090, 27091, 27092, 27094, 27095, 97004, 97005]
      return list
    },
    fPlateList() {
      const list = [45001, 46001, 46002, 46003, 46004, 55001, 56001, 56002, 56003, 56004, 25001, 25002, 25003, 26001, 55003, 55004, 57009]
      return list
    },
    meetList() {
      const list = [97001, 97002, 97003, 47003, 47004, 47005]
      return list
    },
    emergencyList() {
      const list = [57007, 57008, 57009]
      return list
    },
    emergencyCommandList() {
      const list = [2700101, 2700102, 2700103, 2700104, 2700105, 2700106, 2700107, 2700108, 2700109, 2700110, 2700111, 2700112]
      return list
    }
  },
  watch: {
    'boardForm.showtype': {
      handler(val) {
        if (val) {
           this.showtypeChange(val)
        }
      },
      deep: true
    }
  },
  created() {
    this.showtypeChange(this.boardForm.showtype)
  },
  methods: {
    // 处理命令内容显示字体大小,颜色,和字体,行高
    boardFormObject() {
      const obj = {
        // lineHeight: this.boardList[this.active].textSize + 'px',
        fontSize: this.boardList[this.active].textSize && this.boardList[this.active].textSize != 'N/A' ? Number(this.boardList[this.active].textSize) + 'px' : '24px',
        color: this.boardColor(this.boardList[this.active].textColor),
        fontFamily: this.boardList[this.active].textFont ? this.boardList[this.active].textFont : '黑体',
        lineHeight: this.boardList[this.active].textSize && this.boardList[this.active].textSize != 'N/A' ? Number(this.boardList[this.active].textSize) + 'px' : '24px'
      }
      if (this.effectScale && this.boardForm.deviceType && (this.boardForm.deviceType.includes('A板（双色）') || this.boardForm.deviceType.includes('A板（全彩）'))) {
        // // lineHeight: this.boardList[this.active].textSize + 'px',
        //   obj.fontSize = this.boardList[this.active].textSize && this.boardList[this.active].textSize != 'N/A' ? Number(this.boardList[this.active].textSize / 2) + 'px' : '16px'
        //   obj.ineHeight = this.boardList[this.active].textSize && this.boardList[this.active].textSize != 'N/A' ? Number(this.boardList[this.active].textSize / 2) + 'px' : '16px'
      }
      return obj
    },
    // change
    change(val) {
      this.active = val
    },
    // 根据类型和字体处理换行显示
    getContent(val, item) {
      if (!val) return
      let wordLength = 8
      if (item.deviceType.includes('A板（双色）')) {
        if (item.textSize == 24 || item.textSize == 'N/A') {
          wordLength = 20
        }
        if (item.textSize == 32) {
          wordLength = 15
        }
        if (item.textSize == 48) {
          wordLength = 10
        }
      }
      if (item.deviceType.includes('A板（全彩）')) {
        wordLength = 10
        if (item.textSize == 48 || item.textSize == 'N/A') {
          wordLength = 21
        }
        if (item.textSize == 64) {
          wordLength = 16
        }
        if (item.textSize == 128) {
          wordLength = 8
        }
      }
      if (item.deviceType.includes('F板（双色）') || item.deviceType.includes('F板（全彩）')) {
        if (item.textSize == 24 || item.textSize == 'N/A') {
          wordLength = 6
        }
        if (item.textSize == 32) {
          wordLength = 4
        }
        if (item.textSize == 48) {
          wordLength = 3
        }
        if (item.textSize == 64) {
          wordLength = 2
        }
      }
      if (item.deviceType.includes('F板（汇源入口）')) {
        if (item.textSize == 24 || item.textSize == 'N/A') {
          wordLength = 4
        }
        if (item.textSize == 32) {
          wordLength = 4
        }
        if (item.textSize == 48) {
          wordLength = 3
        }
        if (item.textSize == 64) {
          wordLength = 2
        }
      }
      if (item.deviceType.includes('应急车道（全彩）')) {
        if (item.textSize == 32 || item.textSize == 'N/A') {
          wordLength = 6
        }
        if (item.textSize == 48) {
          wordLength = 4
        }
        if (item.textSize == 64) {
          wordLength = 3
        }
      }
      if (item.deviceType.includes('限速板（新增）')) {
          wordLength = 2
      }
      const reg = new RegExp(`(.{${wordLength}})`, 'g')
      let str = ''
      if (item.content.includes('\\n')) {
        str = val.replace(/\\n/g, '<br/>').replace(/\\p/g, '!')
      } else {
        str = val.replace(/\\p/g, '!').replace(reg, '$1\\n').replace(/\\n/g, '<br/>')
      }
      const strList = str.split('!')
      let sss = ''
      strList.forEach((ele, index) => {
        if (index <= item.parameterSize) {
          sss += ele + (item['parameter' + (index + 1)] ? item['parameter' + (index + 1)] : '')
        }
      })
      str = sss
      return str
    },
    // 转换颜色
    boardColor(val) {
      let color = ''
      if (val == '黄') {
        color = '#ffff00'
      } else if (val == '绿') {
        color = ' #00ff00'
      } else if (val == '红') {
        color = ' #ff0000'
      } else {
        color = ' #ff0000'
      }
      return color
    },
    // 切换显示方式
    showtypeChange(val) {
      let showType = ''
      switch (val) {
        case '立即显示':
          showType = ''
          break
        case '闪烁':
          showType = 'flicker'

          break
        case '左移出字':
          showType = 'leftshift'
          break
        case '上移出字':
          showType = 'topshift'
          break
        case '右移出字':
          showType = 'rightshift'
          break
        case '下移出字':
          showType = 'downshift'
          break
        default:
          showType = ''
          break
      }
      this.showTypeClass = showType
    }
  }
}
</script>

<style lang = "scss" scoped>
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
      left: 99px;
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
