import {BT_BIG_COMPONENT_CODE, BT_COMPONENT_CODE} from "@/views/bigPage/enums";

export const BT_DEVICE_STATE = {
    '射流风机反转': '20',
    '风机开启': '10',
    '风机关闭': '00',
    '指示器开启': '12',
    '指示器关闭': '22',
    '指示器停用': '00',
    '照明开启': '100',
    '照明关闭': '0'
  }
  export const BT_DEVICE_CONTROL_CODE = {
    '未执行': 0,
    '执行完成': 1,
    '执行失败': 2
  }
  /**
   * 枚举属性的匹配方法
   * @param enumPro 枚举值
   * @param mVal 匹配对象
   * @return boolean
   */
  export function enum_match(enumPro, mVal){
    switch (typeof enumPro){
      case "number":
        return enumPro === mVal
      case "string":
        return enumPro.includes(mVal)
    }
  }

  export const environmentalConditions = {
    co: {
      text: '一氧化碳CO',
      unit: (val) => val + 'ppm'
    },
    vi: {
      text: '能见度VI',
      unit: (val) => val + 'm'
    },
    windSpeed: {
      text: '风速',
      unit: (val) => val + 'm/s'
    },
    windDirection: {
      text: '风向',
      unit: (val) => findWind(val)
    }
  }

  let windData=[
      {
          name:'北风',
          vuale:[0,11.25]
      },
      {
          name:'北风',
          vuale:[348.76,360]
      },
      {
          name:'东北东风',
          vuale:[11.26,33.75]
      },
      {
          name:'东北风',
          vuale:[33.76,56.25]
      },
      {
          name:'东东北风',
          vuale:[56.26,78.75]
      },
      {
          name:'东风',
          vuale:[78.76,101.25]
      },
      {
          name:'东东南风',
          vuale:[101.26,123.75]
      },
      {
          name:'东南风',
          vuale:[123.76,146.25]
      },
      {
          name:'南东南风',
          vuale:[146.26,168.75]
      },
      {
          name:'南风',
          vuale:[168.76,191.25]
      },

      {
          name:'南西南风',
          vuale:[191.26,213.75]
      },
      {
          name:'西南风',
          vuale:[213.76,236.25]
      },
      {
          name:'西西南风',
          vuale:[236.26,258.75]
      },
      {
          name:'西风',
          vuale:[258.76,281.25]
      },
      {
          name:'西西北风',
          vuale:[281.26,303.75]
      },
      {
          name:'西北风',
          vuale:[303.76,336.25]
      },
      {
          name:'北西北风',
          vuale:[336.26,348.75]
      },
  ]

  export function findWind(num){
      return windData.find(_=> num >= _.vuale[0] && num <= _.vuale[1]).name
  }

   const jdType = {
      'PS': 'WSB,WFM,QSB,QFM,WSC',
      'DL': 'ZLP'
  }
  Reflect.set(jdType, BT_BIG_COMPONENT_CODE.照明系统, `${BT_COMPONENT_CODE.主照明灯组}`)
  Reflect.set(jdType, BT_BIG_COMPONENT_CODE.通风系统, `${BT_COMPONENT_CODE.轴流风机},${BT_COMPONENT_CODE.射流风机}`)
  Reflect.set(jdType, BT_BIG_COMPONENT_CODE.监控系统, `${BT_COMPONENT_CODE.球形摄像头},${BT_COMPONENT_CODE.枪型摄像头}`)
  Reflect.set(jdType, BT_BIG_COMPONENT_CODE.交通指示, `${BT_COMPONENT_CODE.情报板},${BT_COMPONENT_CODE.交通指示}`)
  // Reflect.set(jdType, BT_BIG_COMPONENT_CODE.鸿蒙控制器, `${BT_COMPONENT_CODE.鸿蒙控制器}`)
  Reflect.set(jdType, BT_BIG_COMPONENT_CODE.消防系统, `${BT_COMPONENT_CODE.卷帘门}`)
  Reflect.set(jdType, BT_BIG_COMPONENT_CODE.电话广播, `${BT_COMPONENT_CODE.紧急电话},${BT_COMPONENT_CODE.扬声器}`)
  export { jdType }
