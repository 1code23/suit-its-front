<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-03-27 15:10:40
 * @Description:
 * @FilePath: \suit-its-front\src\views\dashboard\index.vue
 * @LastEditTime: 2025-04-11 15:41:16
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<!-- 多项目首页 -->
<template>
  <!-- app-container -->
    <div class="dashboard-container-wrap">
      <div class="dashboard-container">
        <div class="container-top">
          <div class="top-left">
            <div class="row1">【项目信息】</div>
            <div class="row2">智慧高速综合监控一体化平台</div>
            <div class="row3">11条高速公路, 全长899km.</div>
            <div class="row4">
              <span class="button">
                <span> 登入全路网</span>
                <img src="@/assets/images/dashboard/enter.png"/>
              </span>
            </div>
          </div>
          <div class="top-right">
            <div class="title">
              【下载专区】
            </div>
            <div class="item-con-tab">
              <div :class="`item-con ${activeIndex==index?'active':''}`" v-for="(item,index) in tabList" :key="index" @click="handleClick(item,index)">
                <img :src="getAssetsFile(`images/dashboard/${item.icon}${activeIndex==index?'Active':''}.png`)" :alt="item.name"></img>
                <div>{{ item.name }}</div>
              </div>
            </div>
            <el-scrollbar style="height:400px">
              <ul class="data-list">
                <li class="data-list-item" v-for="(item,index) in dataList" :key="index">
                  <div class="list-item-left">
                    <div class="name">{{ item.name }}</div>
                    <div class="date">更新日期：{{ item.time }}</div>
                  </div>
                  <div class="list-item-right">
                    <img src='@/assets/images/dashboard/down.png'/>
                    <img class="del" src='@/assets/images/dashboard/del.png'/>
                    <img/>
                  </div>
                </li>
              </ul>
            </el-scrollbar>
          </div>
        </div>
        <div class="container-bottom">
          <el-carousel indicator-position="outside" trigger="click" :autoplay="false" height="150px">
            <el-carousel-item v-for="(item,index) in Math.ceil(projectList.length /4)" :key="item">
               <div class="carousel-item">
                  <div class="item-con-wrap">
                    <div class="item-con" @click="handleClickProject(projectList[index * 4])">
                      <div class="img">
                        <img src="@/assets/images/dashboard/card1.png"/>
                      </div>
                      <div class="con-right">
                        <div class="name" :title="projectList[index * 4]?.name">{{projectList[index * 4]?.name }}</div>
                        <div class="text">设计时速: 120km/h</div>
                        <div class="text">总里程: 140km</div>
                      </div>
                    </div>
                  </div>
                  <div class="item-con-wrap">
                    <div class="item-con" v-if="projectList[index * 4+1]" @click="handleClickProject(projectList[index * 4+1])">
                      <div class="img">
                        <img src="@/assets/images/dashboard/card2.png"/>
                      </div>
                      <div class="con-right">
                        <div class="name" :title="projectList[index * 4+1]?.name">{{projectList[index * 4+1]?.name }}</div>
                        <div class="text">设计时速: 120km/h</div>
                        <div class="text">总里程: 140km</div>
                      </div>
                    </div>
                  </div>
                  <div class="item-con-wrap">
                    <div class="item-con" v-if="projectList[index * 4+2]" @click="handleClickProject(projectList[index * 4+2])">
                      <div class="img">
                        <img src="@/assets/images/dashboard/card2.png"/>
                      </div>
                      <div class="con-right">
                        <div class="name" :title="projectList[index * 4+2]?.name">{{projectList[index * 4+2]?.name }}</div>
                        <div class="text">设计时速: 120km/h</div>
                        <div class="text">总里程: 140km</div>
                      </div>
                    </div>
                  </div>
                  <div class="item-con-wrap">
                    <div class="item-con" v-if="projectList[index * 4+3]" @click="handleClickProject(projectList[index * 4+3])">
                      <div class="img">
                        <img src="@/assets/images/dashboard/card2.png"/>
                      </div>
                      <div class="con-right">
                        <div class="name" :title="projectList[index * 4+3]?.name">{{projectList[index * 4+3]?.name }}</div>
                        <div class="text">设计时速: 120km/h</div>
                        <div class="text">总里程: 140km</div>
                      </div>
                    </div>
                  </div>
                  <!-- <div class="item-con-wrap">
                    <div class="item-con">
                      <div class="img">
                        <img src="@/assets/images/dashboard/card2.png"/>
                      </div>
                      <div class="con-right">
                        <div class="name" title="阳信高速公路">阳信高速公路</div>
                        <div class="text">设计时速: 120km/h</div>
                        <div class="text">总里程: 140km</div>
                      </div>
                    </div>
                  </div>
                  <div class="item-con-wrap">
                    <div class="item-con">
                      <div class="img">
                        <img src="@/assets/images/dashboard/card2.png"/>
                      </div>
                      <div class="con-right">
                        <div class="name" title="前海高速公路">前海高速公路</div>
                        <div class="text">设计时速: 120km/h</div>
                        <div class="text">总里程: 140km</div>
                      </div>
                    </div>
                  </div> -->
               </div>
            </el-carousel-item>
          </el-carousel>
        </div>
      </div>
    </div>
  </template>


  <script lang="ts">
  export default { name: 'Dashboard' };
  </script>

  <script setup lang="ts">
    import { getCurrentInstance, onMounted, ref } from 'vue';
  import moment from 'moment'
  import {getAssetsFile} from '@/utils/index';
  import useStore from '@/store';
  import { useRouter } from 'vue-router';
  import { resetRouter } from '@/router';
  import { sessionStorage } from '@/utils/storage';
  const { app } = useStore();
  const { proxy }: any = getCurrentInstance();

  const router = useRouter();
  // 下载专区
  const tabList = ref([
    { name: '用户手册', icon: 'userManual' },
    { name: '需求建议', icon: 'demandSuggestion' },
    { name: '管理要求', icon: 'management' },
    { name: '其他', icon: 'other' },
  ])
  const activeIndex = ref(0);

  const dataList = ref([
    {
      name:'应急管理',
      time:'2025-03-27 14:00:00',
    },
    {
      name:'值班管理',
      time:'2025-03-27 14:00:00',
    },
    {
      name:'APP',
      time:'2025-03-27 14:00:00',
    },
    {
      name:'供应商管理',
      time:'2025-03-27 14:00:00',
    }
  ])
  // 项目列表
  const projectList:any = ref([])
  // 点击下载专区列表
  const handleClick = (item:any,index:number)=>{
    activeIndex.value = index
  }
  // 获取项目列表
  async function getProjectList() {
    const api = await proxy.$api();
    const res = await api.api.projectAuthRest.projectList.request();
    if(res && res.success) {
      projectList.value = res.result
      sessionStorage.set('projectList', [...projectList.value]);
    }
  }
  // 点击项目
  const handleClickProject = (val:any)=>{
    sessionStorage.set('project', { ...val });
    app.setProjectId(val.id);
    app.setBimServerUrl();
    app.changeStatus(true)
    // 清空路由
    resetRouter()
    router.push({path: '/'})
  }
  onBeforeMount(async ()=>{
    await getProjectList()
  })
  onMounted(()=>{
    app.toggleSidebar(false)
  })
  </script>

  <style lang="scss" scoped>
  ul,li{
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .dashboard-container-wrap{
    padding:0  24px 0px 24px;
    height:calc(100vh - 100px);
    .dashboard-container{
      position: relative;
      width:100%;
      height:100%;
      background:url('@/assets/images/dashboard/bgImg.png') no-repeat center;
      background-size:100% 100%;

      .container-top{
        // padding: 64px 47px 0 96px;
        padding: 0 47px 0 96px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height:calc(100vh - 280px);
        .top-left{
          height: 587px;
          padding: 24px 0 16px 0;
          .row1{
            font-family: Alibaba PuHuiTi, Alibaba PuHuiTi;
            font-weight: 500;
            font-size: 32px;
            color: #C3D9FF;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
          .row2{
            padding-top:20px;
            font-family: Alibaba PuHuiTi, Alibaba PuHuiTi;
            font-weight: 500;
            font-size: 64px;
            color: #FFFFFF;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
          .row3{
            padding-top:24px;
            font-family: Alibaba PuHuiTi, Alibaba PuHuiTi;
            font-weight: 400;
            font-size: 40px;
            color: #EAF5FF;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
          .row4{
            padding-top:42px;
            .button{
              display: flex;
              align-items: center;
              justify-content: space-around;

              cursor: pointer;
              color:#fff;
              width: 348px;
              height: 79px;
              line-height: 79px;
              background: linear-gradient( 180deg, #409FFF 0%, #006CFF 100%);
              border-radius: 11px 11px 11px 11px;

              font-family: Alibaba PuHuiTi, Alibaba PuHuiTi;
              font-weight: 400;
              font-size: 40px;
              color: #FFFFFF;
              text-align: left;
              font-style: normal;
              text-transform: none;

            }
          }
        }
        .top-right{
          width: 473px;
          height: 587px;
          background: linear-gradient( 180deg, rgba(0, 60, 162,0.85) 0%, rgba(24, 84, 196,0.85) 100%);
          box-shadow: 0px 3px 6px 1px rgba(0,0,0,0.16);
          border-radius: 4px 4px 4px 4px;
          padding: 24px 24px 16px;
          .title{
            font-family: Alibaba PuHuiTi, Alibaba PuHuiTi;
            font-weight: 500;
            font-size: 32px;
            color: #FFFFFF;
            text-align: left;
            font-style: normal;
            text-transform: none;
            text-align: center;
            &::before,&::after{
              content: '';
              display: inline-block;
              vertical-align: middle;
              width: 56px;
              height: 4px;
              border-radius: 0px 0px 0px 0px;
            }
            &::before{
              background: linear-gradient( 270deg, #0089FF  0%, rgba(0,137,255,0) 100%);
            }
            &::after{
              background: linear-gradient( 270deg, rgba(0,137,255,0) 0%, #0089FF 100%);
            }
          }
          .item-con-tab{
            display: flex;
            padding-top: 30px;
            .item-con{
              position:relative;
              cursor: pointer;
              flex:1;
              text-align: center;
              font-family: Alibaba PuHuiTi, Alibaba PuHuiTi;
              font-weight: 400;
              font-size: 20px;
              color: #A2C6FF;
              font-style: normal;
              text-transform: none;
              &.active{
                color: #00CEFF;
              }
              &:not(:last-child):after{
                content: '';
                display: inline-block;
                position: absolute;
                right: 0;
                width:1px;
                height:48px;
                top: 0;
                background: linear-gradient( 180deg, rgba(162,198,255,0) 0%, #A2C6FF 54%, rgba(162,198,255,0) 100%);
              }
            }
          }
          // 列表
          .data-list{
            padding-top:24px;
            .data-list-item{
              padding: 15px 24px 15px 16px;
              // box-sizing: border-box;
              margin-bottom:16px;
              width: 100%;
              height: 80px;
              background: rgba(9,112,232,0.42);
              box-shadow: 3px 3px 6px 1px rgba(0,0,0,0.07);
              border-radius: 6px 6px 6px 6px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              &:nth-last-child(1){
                margin-bottom: 0;
              }
              .list-item-left{
                display: flex;
                flex-direction: column;
                justify-content: center;
                .name{
                  font-family: Alibaba PuHuiTi, Alibaba PuHuiTi;
                  font-weight: 500;
                  font-size: 16px;
                  color: #FFFFFF;
                  text-align: left;
                  font-style: normal;
                  text-transform: none;
                }
                .date{
                  padding-top:10px;
                  font-family: Microsoft YaHei, Microsoft YaHei;
                  font-weight: 400;
                  font-size: 12px;
                  color: #CBDFFF;
                  text-align: left;
                  font-style: normal;
                  text-transform: none;
                }
              }
              .list-item-right{
                img{
                  cursor: pointer;
                }
                .del{
                  margin-left:24px;
                }
              }
            }
          }
        }
      }
      .container-bottom{
        width:100%;
        position:absolute;
        bottom:0;
        .carousel-item{
          // height:100%;
          padding-top:10px;
          display: flex;
          align-items: center;
          .item-con-wrap{
            width:25%;
            text-align: center;
            .item-con{
              display: flex;
              position: relative;
              margin:auto;
              cursor: pointer;
              width: 387px;
              height: 140px;
              box-shadow: inset 4px 4px 12px 1px #FFFFFF;
              border-radius: 10px 10px 10px 10px;
              background: #fff;
              transition: transform 0.3s;
              padding: 8px;
              &:hover{
                // box-shadow: 4px 4px 12px 1px rgba(0, 0, 0,0.5);
                transition: transform 0.3s;
                transform: translateY(-4px);
                &:after,&:before{
                  z-index:-1;
                  position:absolute;
                  left:0;
                  top:0;
                  content:'';
                  display: inline-block;

                  box-shadow: inset 4px 4px 12px 1px #FFFFFF;
                  border-radius: 10px 10px 10px 10px;
                }
                &:after{
                  width: 387px;
                  height: 140px;
                  transform: translateY(4px);
                }
                &:before{
                  width: 370px;
                  height: 140px;
                  left:8px;
                  transform: translateY(10px);
                }
              }
              .img{
                width: 156px;
                height: 124px;
                background: #E2E2E2;
                border-radius: 8px 8px 8px 8px;
                overflow: hidden;
                img{
                  width:100%;
                  height:100%;
                }
              }
              .con-right{
                padding-left: 13px;
                .name{
                  font-family: Alibaba PuHuiTi, Alibaba PuHuiTi;
                  font-weight: 500;
                  font-size: 32px;
                  color: #121212;
                  text-align: left;
                  font-style: normal;
                  text-transform: none;
                  width:195px;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .text{
                  margin-top:7px;
                  font-family: Alibaba PuHuiTi, Alibaba PuHuiTi;
                  font-weight: 400;
                  font-size: 20px;
                  color: #404040;
                  text-align: left;
                  font-style: normal;
                  text-transform: none;
                }
              }
            }
          }
        }
      }
    }
  }
  </style>
