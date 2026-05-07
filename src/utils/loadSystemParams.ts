import { sessionStorage } from '@/utils/storage';
import useStore from '@/store';

const { app } = useStore();

class LoadSystemParams {
  load() {
    // 获取系统参数
    app.setSysParamsMap();
  }
  static dealBg(url: string, width: string) {
    // 直接转换为背景图
    return `background: url(${url}) center center no-repeat;background-size: ${
      width || '100%'
    } 100%;`
  }
  static filter(config: any, filterKey: any) {
    const filterKeys = Object.keys(config).filter(
      (item) => item.indexOf(filterKey) !== -1
    )
    return filterKeys.map((key) => ({ key, value: config[key] }))
  }
  loadDecorator(prop: any){

  }

  // loadDecorator(prop: any, { type: any, isProject: any, filterKey, width } = {}) {
  //   // loadDecorator(prop: any, { type: string, isProject?: any, filterKey?: any, width?: any } = {}) {
  //   // type = null | bg | base64
  //   return (traget: any, name: string, descriptor: any) => {
  //     console.log("descriptor: ", descriptor)
  //     const oldValue = descriptor.value
  //     descriptor.value = async function fn(...args) {
  //       const projectId = JSON.parse(sessionStorage.get('project'))
  //         ? JSON.parse(sessionStorage.get('project')).id
  //         : null
  //       const getProp = isProject ? `${prop}#${projectId}` : prop
  //       let config = app.sysParamsMap
  //       if (config) {
  //         // 当store中已经存在 直接设置
  //         this[prop] = config[getProp]
  //       } else {
  //         config = await app.setSysParamsMap();
  //         this[prop] = config[getProp]
  //       }
  //       if (type === 'bg') {
  //         this[prop] = LoadSystemParams.dealBg(config[getProp], width) // 直接转换为背景图
  //       } else if (type === 'filter') {
  //         this[prop] = LoadSystemParams.filter(config, filterKey) // 过滤筛选参数
  //       }

  //       // if(type === 'base64')   可以转换为base64
  //       return oldValue.call(this, ...args)
  //     }
  //     return descriptor
  //   }
  // } 
}

export default new LoadSystemParams()