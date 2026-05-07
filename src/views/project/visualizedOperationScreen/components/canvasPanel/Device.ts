// import { test } from '@/api/mods/constructionContentRest';
import { directionIsNorth, mileageToNumber } from './index.ts';
import { it } from 'element-plus/es/locale';
// import mileageSimulateList from './mileageList.json';
// import mileageLaneList from './mileageLaneList.json';
// import mileageLaneSimulateList from './mileageLaneSimulateList.json';

/**
 * 动态加载标签图片
 * @type {{jlm_b, jlm_t, jlm_b,jlm_t,zsq_t,zsq_b,fj_t,fj_b}}
 */

let loadResolve;
const loadPromise = new Promise(resolve => (loadResolve = resolve));
const imgMarker: any = {};
const eventAlarmImgMark: any = {};
(async () => {
  const baseContext: any = import.meta.glob('../../images/mileageMarker/*.png');
  const baseContextEvetAlarm: any = import.meta.glob('../../images/eventAlarm/*.png');
  const t = Object.keys(baseContext);
  const tEvetAlarm = Object.keys(baseContextEvetAlarm);
  for (const path of t) {
    const imgName: string = path.match(/\w+(?=\.)/)?.[0] || '';
    Reflect.set(imgMarker, imgName, (await baseContext[path]()).default);
  }
  for (const path of tEvetAlarm) {
    // const imgName: string = path.match(/\w+(?=\.)/)?.[0] || '';
    let arr = path.split('/');
    const imgName: string = arr[arr.length - 1].split('.')[0];
    Reflect.set(eventAlarmImgMark, imgName, (await baseContextEvetAlarm[path]()).default);
  }
  setTimeout(loadResolve, 0);
})();

interface DeviceRestAttr {
  id: string;
  list: Array<any>;
  componentCode?: string; // 构件大类
  subComponentCode?: string; // 构件小类
  getList(param: any): Promise<any>;
}
interface IconAttr {
  img?: URL;
  name?: string;
  m?: number; // 米数
  mileage?: string;
  imgWidth?: number;
  leftOffset?: string;
  d?: number;
  repetitive?: Array<IconAttr>;
  row?: any;
}

class Device implements IconAttr {
  id = '';
  img: URL | undefined;
  m: number | undefined;
  mileage: string | undefined;
  name: string | undefined;
  row: any | undefined;
  imgWidth: number | undefined;
  leftOffset: string | undefined;
  repetitive?: Array<Device>;
  d: number | undefined;
  constructor(id) {
    this.id = id;
  }
}
/**
 * 里程条上显示的设备模板
 */
class DeviceRest implements DeviceRestAttr {
  id = '';
  list: Array<any> = [];
  subComponentCode: string | undefined = '';
  componentCode: string | undefined = '';
  static spaceGroup: any = {};
  private proxy;
  constructor(id: BT_COMPONENT_CODE | string, proxy, componentCode?: string | BT_BIG_COMPONENT_CODE) {
    this.id = getEnumKey(BT_COMPONENT_CODE, id) || id;
    this.proxy = proxy;
    this.componentCode = componentCode;
  }
  formatName(it, name = '') {
    return `${it.subComponentName || name} / ${it.original || it.startNumber}`;
  }
  async getList(param: any = {}, isRepetitive = false, imgWidth = 27, markerOtherParam = {}, mileageSimulateList?: any): Promise<any> {
    await loadPromise;
    // 模拟请求
    // const list = await fetch({ url: new URL(param || `./test.json` , import.meta.url).href })
    const { api } = await this.proxy.$api();
    this.subComponentCode = param.subComponentCode || BT_COMPONENT_CODE[this.id];
    // const { result } = await api.btComponentCodeManagerRest.getList.request({
    //   currPage: 1,
    //   pageSize: 9999,
    //   params: {
    //     subComponentCode: this.subComponentCode,
    //     ...param
    //   }
    // });
    // console.log(param.subComponentCode,'请求参数');
    // 修改前start
    // let result = param.subComponentCode=='ZSQ,BXB'?mileageLaneSimulateList:mileageSimulateList;
    // let result = {};
    // if(param.subComponentCode=='ZSQ,BXB'){
    //   result = mileageLaneSimulateList;
    // }else if(param.subComponentCode=='ZSQ'){
    //   result = mileageLaneList;
    // }else if(param.subComponentCode=='BXB'){
    //   result = mileageSimulateList;
    // }else{
    //   result ={list:[]}
    // }
    // 修改前end

// 修改后start
const result = param&&param.mileageSimulateList?param.mileageSimulateList : {list:[]};
// 修改后end
    // const result =mileageSimulateList
    // let arr =result.list&&result.list.length>0? result.list.map(it => {
    //   return {...it,curAddType:it.id>=100&&it.id<=200?1:(it.id>300?2:3)}
    // }):[];
    // const list = arr; // 这里可以做一些数据处理 自定义增加一个字段curAddType
    const list = result.list;
    if (list?.[0]?.componentCode) {
      this.componentCode = list?.[0].componentCode;
    }
    const groupData = this.setSpaceGroupByList(list);
    // console.log(this.setSpaceGroupByList(list),'数据处理',list);
    for (const key in groupData) {
      const m_group = this.mileageMerge(groupData[key], 'm');// 里程桩合并 根据m字段合并数组
      // 筛方向
      const filterData: any[] = [];
      Object.values(m_group).forEach(item => {
        const mileage_group = this.mileageMerge(item, 'isNorth');// 里程桩合并 根据isNorth字段合并数组
        filterData.push(Object.values(mileage_group));
      });
      // m_group
      Reflect.set(
        groupData,
        key,
        filterData.flat().map((arr: any) => {
          const it = arr[0];
          // let flag
          // const d = it.isNorth
          const { img } = this.m_setMileageBarImg(arr);
          const device = new Device(it.id);
          device.name = this.formatName(it);
          device.img = img;
          device.m = it.m;
          device.mileage = it.startNumber;
          device.row = it;
          device.imgWidth = imgWidth;
          device.repetitive = isRepetitive
            ? arr.length > 1
              ? arr.map(kt => {
                  return {
                    name: this.formatName(kt),
                    m: kt.m
                  };
                })
              : undefined
            : undefined;
          if (Object.keys(markerOtherParam).length) {
            Object.keys(markerOtherParam).forEach(k => {
              device[k] = markerOtherParam[k];
            });
          }
          return device;
        })
      );
    }
    this.list = groupData as any;
    // console.log(groupData,'处理后的数据');
    return Promise.resolve(groupData);
  }
  // mileageBarImgMapKey = ['flag', 'alarmStatus', 'subComponentCode', 'isNorth'];
  mileageBarImgMapKey = [ 'isNorth'];
  deviceAlarmJudge(state) {
    return [{ name: 'alarm', code: '0,3,4' }].find(it => it.name === 'alarm')?.code?.includes(state);
  }
  /**
   * 统一根据状态设置里程条图片
   * @param items {Array<Object>} 同小类构件 必须包含构件信息指定字段
   * @return {Object} {img: Image<base64>, flag: String}
   */
  m_setMileageBarImg(items) {
    let judgmentKey = '';
    const bool = items.every(item => {
      return this.mileageBarImgMapKey.every(mapKey => {
        const temp = Object.keys(item).includes(mapKey);
        if (!temp) judgmentKey = mapKey;
        return temp;
      });
    });
    if (!bool) throw new Error('检查是否有不存在要求的键值:' + judgmentKey);
    const result: any = { img: undefined, flag: undefined, isAnime: undefined };
    const item = items[0],
      d = item.isNorth;
    const flags = items.map(it => it.flag),
      alarmStates = items.map(it => it.alarmStatus);
    const alarmLen = alarmStates.filter(el => this.deviceAlarmJudge(el)).length;
    switch (item.subComponentCode) {
      case BT_COMPONENT_CODE.风机:
        if (alarmLen) {
          result.img = !d ? imgMarker.fj_t_e : imgMarker.fj_b_e;
          result.flag = BT_DEVICE_STATE.风机关闭;
        } else if (flags.includes(BT_DEVICE_STATE.风机开启) || flags.includes(BT_DEVICE_STATE.射流风机反转)) {
          result.img = !d ? imgMarker.fj_t : imgMarker.fj_b;
          result.flag = BT_DEVICE_STATE.风机开启;
          result.isAnime = true;
          result.is_slfj = true;
        } else {
          result.img = !d ? imgMarker.fj_t_g : imgMarker.fj_b_g;
          result.flag = BT_DEVICE_STATE.风机关闭;
        }

        if (item.runStatus === BT_DEVICE_RUN_STATUS.风机正转 || item.runStatus === BT_DEVICE_RUN_STATUS.风机反转) {
          result.img = !d ? imgMarker.fj_z_t : imgMarker.fj_z_b;
        } else {
          result.img = !d ? imgMarker.fj_t_g : imgMarker.fj_b_g;
        }
        return result;
      case BT_COMPONENT_CODE.交通指示:
        if (alarmLen) {
          result.img = !d ? imgMarker.zsq_t_e : imgMarker.zsq_b_e;
        } else if (flags.includes(BT_DEVICE_STATE.指示器关闭)) {
          result.img = !d ? imgMarker.zsq_t_g : imgMarker.zsq_b_g;
        } else {
          result.img = !d ? imgMarker.zsq_t : imgMarker.zsq_b;
        }

        if (item.runStatus === BT_DEVICE_RUN_STATUS.车道指示器正向通行 || item.runStatus === BT_DEVICE_RUN_STATUS.车道指示器反向通行) {
          result.img = !d ? imgMarker.zsq_t : imgMarker.zsq_b;
        } else if (item.runStatus === BT_DEVICE_RUN_STATUS.车道指示器道路禁行) {
          result.img = !d ? imgMarker.zsq_t_g : imgMarker.zsq_b_g;
        }
        return result;
      case BT_COMPONENT_CODE.情报板:
        if (alarmLen) {
          result.img = !d ? imgMarker.qbb_t_e : imgMarker.qbb_b_e;
        } else {
          result.img = !d ? imgMarker.qbb_t : imgMarker.qbb_b;
        }
        return result;
      case BT_COMPONENT_CODE.人行卷帘门:
        result.img = !d ? imgMarker.jlm_t : imgMarker.jlm_b;
        return result;
      case BT_COMPONENT_CODE.车行卷帘门:
        result.img = !d ? imgMarker.jlm_t : imgMarker.jlm_b;
        return result;
      // case BT_COMPONENT_CODE.鸿蒙控制器:
      //     if(alarmLen){
      //         result.img = d ? imgMarker.hm_b_e : imgMarker.hm_t_e
      //     }else{
      //         result.img = d ? imgMarker.hm_b : imgMarker.hm_t
      //     }
      //     return result
      // case BT_COMPONENT_CODE.主照明灯组:
      //     if(alarmLen){
      //         result.img = d ? imgMarker.zm_b_e : imgMarker.zm_t_e
      //         result.flag = BT_DEVICE_STATE.照明关闭
      //     }else if(flags.includes(BT_DEVICE_STATE.照明关闭)){
      //         result.img = d ? imgMarker.zm_b_c : imgMarker.zm_t_c
      //         result.flag = BT_DEVICE_STATE.照明关闭
      //     }else if(flags.includes(BT_DEVICE_STATE.照明开启)){
      //         result.img = d ? imgMarker.zm_b : imgMarker.zm_t
      //         result.flag = BT_DEVICE_STATE.照明开启
      //     }
      //     return result
      // case BT_COMPONENT_CODE.消防防火门:
      //     result.img = d ? imgMarker.xf_b : imgMarker.xf_t
      //     return result
      // case BT_COMPONENT_CODE.主照控制器:
      //     if(alarmLen){
      //         result.img = d ? imgMarker.zmc_b_e : imgMarker.zmc_t_e
      //     }else{
      //         result.img = d ? imgMarker.zmc_b : imgMarker.zmc_t
      //     }
      //     return result
      // case BT_COMPONENT_CODE.轴流风机:
      //     if(flags.includes(BT_DEVICE_STATE.风机开启)){
      //         result.img = !d ? imgMarker.fj_z_t : imgMarker.fj_z_b
      //         result.flag = BT_DEVICE_STATE.风机开启
      //     }else{
      //         result.img = !d ? imgMarker.fj_z_t_g : imgMarker.fj_z_b_g
      //         result.flag = BT_DEVICE_STATE.风机关闭
      //     }
      //     return result
      case BT_COMPONENT_CODE.雷视一体机:
        if (alarmLen) {
          result.img = imgMarker.sxt_e;
        } else {
          result.img = imgMarker.sxt;
        }
        return result;
      case BT_COMPONENT_CODE.枪型摄像头:
        if (alarmLen) {
          result.img = imgMarker.sxt_2_e;
        } else {
          result.img = imgMarker.sxt_2;
        }
        return result;
      case BT_COMPONENT_CODE.遥控摄像机:
        if (alarmLen) {
          result.img = imgMarker.yksxj_e;
        } else {
          result.img = imgMarker.yksxj;
        }
        return result;
      case BT_COMPONENT_CODE.球型摄像头:
        if (alarmLen) {
          result.img = imgMarker.qj_e;
        } else {
          result.img = imgMarker.qj;
        }
        return result;
      case BT_COMPONENT_CODE.车辆检测器:
        if (alarmLen) {
          result.img = imgMarker.cljcq_e;
        } else {
          result.img = imgMarker.cljcq;
        }
        return result;
      case BT_COMPONENT_CODE.配电箱:
        if (alarmLen) {
          result.img = imgMarker.pdx_e;
        } else {
          result.img = imgMarker.pdx;
        }
        return result;
      default:
        console.error('未匹配对应构件');
        if (alarmLen) {
          result.img = !d ? imgMarker.zsq_t_e : imgMarker.zsq_b_e;
        } else {
          result.img = d ? imgMarker.xf_b : imgMarker.xf_t;
        }
        return result;
      // throw new Error('未匹配对应构件')
    }
  }

  getMileageBarImgByEventAlarmType(eventAlarm) {
    console.error(eventAlarmImgMark, eventAlarm);
    let d = directionIsNorth(eventAlarm.mileage);
    let result: any = {};
    switch (eventAlarm.type) {
      case '交通事故':
        result.img = !d ? eventAlarmImgMark['jiaotongshigu-left'] : eventAlarmImgMark['jiaotongshigu-right'];
        return result;
      case '行人闯入':
        result.img = !d ? eventAlarmImgMark['renfeiqinru-left'] : eventAlarmImgMark['renfeiqinru-right'];
        return result;
      case '抛洒物':
        result.img = !d ? eventAlarmImgMark['paosawu-left'] : eventAlarmImgMark['paosawu-right'];
        return result;
      case '车辆逆行':
        result.img = !d ? eventAlarmImgMark['chelinagnixing-left'] : eventAlarmImgMark['chelinagnixing-right'];
        return result;
      case '车辆违规':
        result.img = !d ? eventAlarmImgMark['chelinagweiting-left'] : eventAlarmImgMark['chelinagweiting-right'];
        return result;
      case '明火火灾':
        result.img = !d ? eventAlarmImgMark['minghuohuozai-left'] : eventAlarmImgMark['minghuohuozai-right'];
        return result;
      case '危化品车辆':
        result.img = !d ? eventAlarmImgMark['weihuache-left'] : eventAlarmImgMark['weihuache-right'];
        return result;
      case '危化品车辆驶入':
        result.img = !d ? eventAlarmImgMark['weihuache-left'] : eventAlarmImgMark['weihuache-right'];
        return result;
      case '超限车辆驶入':
        result.img = !d ? eventAlarmImgMark['chaoxianche-left'] : eventAlarmImgMark['chaoxianche-right'];
        return result;
      case '水浸事故':
        result.img = !d ? eventAlarmImgMark['shuijin_top'] : eventAlarmImgMark['shuijin_bottom'];
        return result;
      case '故障车':
        result.img = !d ? eventAlarmImgMark['guzhangche-left'] : eventAlarmImgMark['guzhangche-right'];
        return result;
      case '东行早高峰':
        result.img = !d ? eventAlarmImgMark['dong-left'] : eventAlarmImgMark['dong-right'];
        return result;
      case '西行晚高峰':
        result.img = !d ? eventAlarmImgMark['xi-left'] : eventAlarmImgMark['xi-right'];
        return result;
      case '隧道施工':
        result.img = !d ? eventAlarmImgMark['suidaoshigong-left'] : eventAlarmImgMark['suidaoshigong-right'];
        return result;
      case '机电设备事故':
        result.img = !d ? eventAlarmImgMark['jdsg-left'] : eventAlarmImgMark['jdsg-right'];
        return result;
      case '机电设备异常':
        result.img = !d ? eventAlarmImgMark['jdsg-left'] : eventAlarmImgMark['jdsg-right'];
        return result;
      case '非机动车闯入':
        result.img = !d ? eventAlarmImgMark['feijidongchechuangru-left'] : eventAlarmImgMark['feijidongchechuangru-right'];
        return result;
      case '道路拥堵':
        result.img = !d ? eventAlarmImgMark['daoluyongdu-left'] : eventAlarmImgMark['daoluyongdu-right'];
        return result;
      case '异常停车':
        result.img = !d ? eventAlarmImgMark['yichangtingche-left'] : eventAlarmImgMark['yichangtingche-right'];
        return result;
      case '车辆超速':
        result.img = !d ? eventAlarmImgMark['cheliangchaosu-left'] : eventAlarmImgMark['cheliangchaosu-right'];
        return result;
      case '车辆低速':
        result.img = !d ? eventAlarmImgMark['cheliangdisu-left'] : eventAlarmImgMark['cheliangdisu-right'];
        return result;
      case '烟火检测':
        result.img = !d ? eventAlarmImgMark['yanwutuanwu-left'] : eventAlarmImgMark['yanwutuanwu-right'];
        return result;
      default:
        result.img = !d ? eventAlarmImgMark['jdsg-left'] : eventAlarmImgMark['jdsg-right'];
        return result;
    }
  }

  // 判断图标文件是否加载完成
  async isImgsLoadComplete() {
    await loadPromise;
    return new Promise((resolve, reject) => {
      resolve(true);
    });
  }

  // 里程桩合并
  mileageMerge(arr, key = 'startNumber') {
    const result = {};
    arr.forEach(it => {
      if (result[it[key]]) {
        result[it[key]].push(it);
      } else {
        Reflect.set(result, it[key], [it]);
      }
    });
    return result;
  }
  // 空间组
  setSpaceGroupByList(list) {
    const data = {};
    if(!list){return data}
    // 分线路名字聚合
    list.forEach(it => {
      Reflect.set(it, 'm', mileageToNumber(it.startNumber));//里程桩转米数
      Reflect.set(it, 'isNorth', directionIsNorth(it.startNumber));//里程桩方向是否北向 isNorth为1在线的下发 0在线的上方
      // 复制空间组的基本名
      if (!DeviceRest.spaceGroup[it.spaceTypeName]) {
        // this.$set(this.m_spaceGroup, it.spaceTypeName, {})
        Reflect.set(DeviceRest.spaceGroup, it.spaceTypeName, {});
      }
      if (data[it.spaceTypeName]) {
        data[it.spaceTypeName].push(it);
      } else {
        Reflect.set(data, it.spaceTypeName, [it]);
      }
    });
    return data;
  }
}

const getEnumKey = function <T extends NonNullable<unknown>>(obj: T, value: string) {
  const keys = Object.keys(obj);
  return keys.find(key => obj[key] === value) || '';
};

// 构件小类编码 键-里程条菜单名字
enum BT_COMPONENT_CODE {
    '交通指示' = 'ZSQ',
    '情报板' = 'BXB',
    '风机' = 'SFJ',
    '照明灯具' = 'ZMDJ',
    '紧急电话' = 'JJDH',
    '雷视一体机' = 'GC',
    '遥控摄像机' = 'YSXJ',
    '枪型摄像头' = 'GSXJ',
    '球型摄像头' = 'QXJ',
    '配电箱' = 'PDX',
    '车辆检测器' = 'CJQ',
    '照明区域' = 'JQZM',
    '基本照明组' = 'JBZM',
    '主照明灯组' = 'ZZM',
    '车行卷帘门' = 'CJM',
    '人行卷帘门' = 'RJM'
}
// 构件大类编码
enum BT_BIG_COMPONENT_CODE {
  '交通指示' = 'JT',
  '通风系统' = 'TF',
  '监控系统' = 'SP',
  '照明系统' = 'ZMXT',
  '消防系统' = 'XF',
  '给排水系统' = 'PS',
  '供配电系统' = 'PD',
  '环境监测系统' = 'HJ',
  '电力监控' = 'DLJK'
}
enum BT_DEVICE_STATE {
  '射流风机反转' = '2',
  '风机开启' = '1',
  '风机关闭' = '0',
  '指示器开启' = '6',
  '指示器正绿反红' = '6',
  '指示器正红反绿' = '9',
  '指示器关闭' = '5',
  // '指示器停用' = '5',
  '照明开启' = '100',
  '照明关闭' = '0'
}

enum BT_DEVICE_RUN_STATUS {
  '风机关闭' = '0',
  '风机正转' = '1',
  '风机反转' = '2',
  '人行卷帘门停止' = '0',
  '人行卷帘门上升' = '1',
  '人行卷帘门下降' = '2',
  '车行卷帘门停止' = '0',
  '车行卷帘门上升' = '1',
  '车行卷帘门下降' = '2',
  '车道指示器正向通行' = '6',
  '车道指示器反向通行' = '9',
  '车道指示器道路禁行' = '5',
  '照明开启' = '100',
  '照明关闭' = '0'
}

enum BT_DEVICE_ALARM_STATE {
  alarm = 1
}

const DEVICE_OPERATE_BTN = {
  XHD: [
    {
      deviceCmd: 'OP_TRAFFIC_LED_LEFT_OPEN',
      name: '左转',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_TRAFFIC_LED_GREEN_OPEN',
      name: '绿灯',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_TRAFFIC_LED_YELLOW_OPEN',
      name: '黄灯',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_TRAFFIC_LED_RED_OPEN',
      name: '红灯',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: '',
      name: '一键重启',
      btnType: 'error',
      permission: ''
    }
  ], // 信号灯
  ZSQ: [
    {
      deviceCmd: 'SP_BIDIRECTIONAL_LANE_FRONT',
      name: '正向通行',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'SP_BIDIRECTIONAL_LANE_BACK',
      name: '反向通行',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'SP_BIDIRECTIONAL_LANE_STOP',
      name: '道路禁行',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: '',
      name: '指示关闭',
      btnType: '',
      permission: ''
    }
  ], // 车道指示器
  SFJ: [
    {
      deviceCmd: 'OP_FAN_JUST',
      name: '正转',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_FAN_REVERSE',
      name: '反转',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_FAN_CLOSE',
      name: '停止',
      btnType: '',
      permission: ''
    }
  ], // 射流风机
  GDYD: [
    {
      deviceCmd: 'OP_PHOTOELECTRIC_SIGN_OUT',
      name: '熄灭',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PHOTOELECTRIC_SIGN_ON',
      name: '常亮',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PHOTOELECTRIC_SIGN_SYNCHRONOUS_FLASH',
      name: '同步闪频',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PHOTOELECTRIC_SIGN_ALTERNATE_FLASH',
      name: '交替闪频',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PHOTOELECTRIC_SIGN_SLOW',
      name: '慢速',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PHOTOELECTRIC_SIGN_MEDIUM',
      name: '中速',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PHOTOELECTRIC_SIGN_FAST',
      name: '快速',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PHOTOELECTRIC_SIGN_SUPER',
      name: '超快速',
      btnType: '',
      permission: ''
    }
  ], // 光电诱导标
  CJM: [
    {
      deviceCmd: 'OP_CAR_HORIZONTAL_DOOR_UP',
      name: '上升',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_CAR_HORIZONTAL_DOOR_BELOW',
      name: '下降',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_CAR_HORIZONTAL_DOOR_STOP',
      name: '停止',
      btnType: '',
      permission: ''
    }
  ], // 车行卷帘门
  JBZM: [
    {
      deviceCmd: '',
      name: '开启',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: '',
      name: '关闭',
      btnType: '',
      permission: ''
    }
  ], // 隧道基本照明组
  DRP: [
    {
      deviceCmd: 'OP_ELECTRIC_HEATING_CONTROLLER_OPEN_1',
      name: '加热',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_ELECTRIC_HEATING_CONTROLLER_CLOSE_1',
      name: '停止',
      btnType: '',
      permission: ''
    }
  ], // 电伴热配电箱
  BXB: [
    {
      deviceCmd: '',
      name: '发布',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: '',
      name: '清屏',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: '',
      name: '重启',
      btnType: '',
      permission: ''
    }
  ], // 可变情报板
  CJQ: [
    {
      deviceCmd: '',
      name: '重启',
      btnType: '',
      permission: ''
    }
  ], // 车辆检测器
  PDX: [
    {
      deviceCmd: '',
      name: '重启',
      btnType: '',
      permission: ''
    }
  ], // 配电箱
  PWB: [
    {
      deviceCmd: 'OP_PUMP_OPEN',
      name: '给水',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: '',
      name: '排水',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PUMP_CLOSE',
      name: '停止',
      btnType: '',
      permission: ''
    }
  ], // 深井泵
  WYB: [
    {
      deviceCmd: 'OP_PUMP_OPEN',
      name: '给水',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: '',
      name: '排水',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PUMP_CLOSE',
      name: '停止',
      btnType: '',
      permission: ''
    }
  ], // 稳压泵
  SJB: [
    {
      deviceCmd: 'OP_PUMP_OPEN',
      name: '给水',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: '',
      name: '排水',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: 'OP_PUMP_CLOSE',
      name: '停止',
      btnType: '',
      permission: ''
    }
  ], // 深井泵
  HZBJZJ: [
    {
      deviceCmd: '',
      name: '重启',
      btnType: '',
      permission: ''
    }
  ], // 火灾报警主机
  YSQ: [
    {
      deviceCmd: '',
      name: '播放',
      btnType: '',
      permission: ''
    },
    {
      deviceCmd: '',
      name: '关闭',
      btnType: '',
      permission: ''
    }
  ], // 广播
  DHJ: [] // 紧急电话
};

export {
  BT_COMPONENT_CODE,
  BT_DEVICE_STATE,
  BT_BIG_COMPONENT_CODE,
  DeviceRest,
  IconAttr,
  Device,
  getEnumKey,
  DEVICE_OPERATE_BTN,
  BT_DEVICE_RUN_STATUS
};
