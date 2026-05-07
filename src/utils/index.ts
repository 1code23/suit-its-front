import useStore from '@/store';
import { timeFormatObject } from '@/types';
import moment from 'moment';

const pasArr = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '_', '-', '$', '%', '&', '@', '+', '!']

export function parseTime(time: any, cFormat?: string) {
  if (!time) {
    return 
  }
  if (arguments.length === 0) {
    return null
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if (('' + time).length === 10) time = parseInt(time) * 1000
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  } as timeFormatObject
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result: string | any[], key: string) => {
    let value: any = formatObj[key]
    if (key === 'a') return ['一', '二', '三', '四', '五', '六', '日'][value - 1]
    if (result.length > 0 && value < '10') {
      value = '0' + value
    }
    return value || 0
  })
  return time_str
}

export function parseDate(time) {
  return parseTime(time, '{y}-{m}-{d}');
}

/**
 * Check if an element has a class
 * @param {HTMLElement} elm
 * @param {string} cls
 * @returns {boolean}
 */
export function hasClass(ele: HTMLElement, cls: string) {
  return !!ele.className.match(new RegExp('(\\s|^)' + cls + '(\\s|$)'));
}

/**
 * Add class to element
 * @param {HTMLElement} elm
 * @param {string} cls
 */
export function addClass(ele: HTMLElement, cls: string) {
  if (!hasClass(ele, cls)) ele.className += ' ' + cls;
}

/**
 * Remove class from element
 * @param {HTMLElement} elm
 * @param {string} cls
 */
export function removeClass(ele: HTMLElement, cls: string) {
  if (hasClass(ele, cls)) {
    const reg = new RegExp('(\\s|^)' + cls + '(\\s|$)');
    ele.className = ele.className.replace(reg, ' ');
  }
}

export function mix(color1: string, color2: string, weight: number) {
  weight = Math.max(Math.min(Number(weight), 1), 0);
  const r1 = parseInt(color1.substring(1, 3), 16);
  const g1 = parseInt(color1.substring(3, 5), 16);
  const b1 = parseInt(color1.substring(5, 7), 16);
  const r2 = parseInt(color2.substring(1, 3), 16);
  const g2 = parseInt(color2.substring(3, 5), 16);
  const b2 = parseInt(color2.substring(5, 7), 16);
  const r = Math.round(r1 * (1 - weight) + r2 * weight);
  const g = Math.round(g1 * (1 - weight) + g2 * weight);
  const b = Math.round(b1 * (1 - weight) + b2 * weight);
  const rStr = ('0' + (r || 0).toString(16)).slice(-2);
  const gStr = ('0' + (g || 0).toString(16)).slice(-2);
  const bStr = ('0' + (b || 0).toString(16)).slice(-2);
  return '#' + rStr + gStr + bStr;
}

// 根据字典父code和子code 获取名字
export function getNameByCode(code: string | number | undefined, parentCode: string): string {
  const { app } = useStore()
  const dic = app.dictMap[parentCode];
  if (!(dic && dic[0])) return '';
  return dic.find((item: any) => item.code === code) ? dic.find((item: any) => item.code === code).name : '';
}

export function getNamesByCode(codes: Array<string | number>, parentCode: string): string {
  const { app } = useStore()
  const dic = app.dictMap[parentCode];
  if (!(dic && dic[0])) return '';
  const back = codes.map((item) => {
    const find = dic.find((inneritem: any) => item === inneritem.code);
    return find ? find.name : '';
  });
  return back.join(',');
}

// tree from list
export interface TreeHelperConfig {
  id: string;
  children: string;
  pid: string;
  hasChildren: string
}
export const DEFAULT_CONFIG: TreeHelperConfig = {
  id: 'id',
  children: 'children',
  pid: 'pid',
  hasChildren: 'hasChildren'
};

export const getConfig = (config: Partial<TreeHelperConfig>) => Object.assign({}, DEFAULT_CONFIG, config);

/**
 * 将列表数据转换为树形结构
 * @param list 要转换的列表数据
 * @param options 配置选项
 * @returns 树形结构数据
 */
export function listToTree<T = any>(
  list: T[],
  options: {
    idKey?: string;        // ID字段名
    parentIdKey?: string;  // 父ID字段名
    childrenKey?: string;  // 子节点字段名
  } = {}
): T[] {
  const {
    idKey = 'id',
    parentIdKey = 'parentId',
    childrenKey = 'children'
  } = options;

  // 创建节点映射表
  const nodeMap = new Map();
  const result: T[] = [];

  // 第一次遍历：创建节点映射
  for (const node of list) {
    node[childrenKey] = node[childrenKey] || [];
    nodeMap.set(node[idKey], node);
  }

  // 第二次遍历：构建树形结构
  for (const node of list) {
    const parent = nodeMap.get(node[parentIdKey]);
    if (parent) {
      parent[childrenKey].push(node);
    } else {
      result.push(node);
    }
  }

  return result;
}

export function treeToList<T = any>(tree: any, config: Partial<TreeHelperConfig> = {}): T {
  config = getConfig(config);
  const { children } = config;
  const result: any = [...tree];
  for (let i = 0; i < result.length; i++) {
    if (!result[i][children!]) continue;
    result.splice(i + 1, 0, ...result[i][children!]);
  }
  return result;
}

// 把列表数据转换为树形数据 flag-- 转换为表格树数据
export function treeListUtil(
  data: Array<any>,
  parentId: string | number | undefined = undefined,
  id = 'id',
  flag = false
) {
  const itemArr: Array<any> = [];
  for (let i = 0; i < data.length; i++) {
    if (flag) {
      data[i].hasChildren = !data[i].leaf;
    }
    const node = data[i];
    if (node.parentId === parentId) {
      if (treeListUtil(data, node[id]).length > 0) {
        node.children = treeListUtil(data, node[id]);
      }
      itemArr.push(node);
    }
  }
  return itemArr;
}

// 文件大小转换
export function fileSizeChange(length: number) {
  if (length < 1024) {
    return length + 'B'
  } else if (length >= 1024 && length < 1048576) {
    return (length / 1024).toFixed(2) + 'KB'
  } else if (length >= 1048576 && length < 1073741824) {
    return (length / 1048576).toFixed(2) + 'MB'
  } else if (length > 1073741824) {
    return (length / 1073741824).toFixed(2) + 'GB'
  }
}

// base64 转 blob
export function dataURLtoBlob(urlData: any) {
  const bytes = window.atob(urlData.split(',')[1])
  const ab = new ArrayBuffer(bytes.length)
  const ia = new Uint8Array(ab)
  for (let i = 0; i < bytes.length; i++) {
    ia[i] = bytes.charCodeAt(i)
  }
  return new Blob([ab], {
    type: 'image/png'
  })
}

// 拼接场景版本
export function getScenesUnionId(sceneId: number, version: number) {
  return version ? sceneId + '.' + version : sceneId
}

// 数组深拷贝
export function deepCloneArray(arr: Array<any>) {
  const arrStr = JSON.stringify({
    arr
  })
  arr = JSON.parse(arrStr).arr
  return arr
}

// 排顺序 -- 区分排列第几个
export function setArrangeOrder(data: Array<any>) {
  const object = {} as any;
  const parentNode = data.filter(item => !item.parentId);
  parentNode.forEach((node, index) => {
    object[node.id] = {
      numberChildren: index + 1,
      // numberChildren: node.treeId / 1,
      totalChildren: parentNode.length
    }
  });
  const leafNode = data.filter(item => item.parentId);
  const parentIdList = Array.from(new Set(leafNode.map(item => item.parentId)));
  parentIdList.forEach(parentId => {
    const list = leafNode.filter(item => item.parentId === parentId);
    list.forEach((node, index) => {
      const treeList = node.treeId.split('.');
      object[node.id] = {
        numberChildren: index + 1,
        // numberChildren: treeList[treeList.length - 1] / 1,
        totalChildren: list.length
      }
    });
  });
  data.forEach(item => {
    const number = object[item.id];
    item.numberChildren = number.numberChildren;
    item.totalChildren = number.totalChildren;
  })
  return data
}

//将普通的数组转换为父子结构
export function transformTozTreeFormat(sNodes: Array<any>) {
  let i, l;
  const r = [] as any[];
  const tmpMap: any = {};
  for (i = 0, l = sNodes.length; i < l; i++) {
    tmpMap[sNodes[i].id] = sNodes[i];
  }
  for (i = 0, l = sNodes.length; i < l; i++) {
    const p = tmpMap[sNodes[i].parentId];
    if (p && sNodes[i].id != sNodes[i].parentId) {
      let children = nodeChildren(p);
      if (!children) {
        children = nodeChildren(p, []);
      }
      children.push(sNodes[i]);
    } else {
      r.push(sNodes[i]);
    }
  }
  return r;
}
function nodeChildren(node: any, newChildren: any = undefined) {
  if (typeof newChildren !== 'undefined') {
    node.children = newChildren;
  }
  return node.children;
}

export function expandChange(scope: any, val: any) {
  if (val) {
    scope.isExpend = true
  } else {
    scope.isExpend = false
  }
}
export function tableRowClass(val: any) {
  if (val.row.treeLevel !== 1) {
    return 'row-bg'
  } else {
    if (val.row.isExpend) {
      return 'high-light-current-row'
    }
  }
}

// 统一处理viewinfo的信息
/**
 * 原viewinfo的值格式：
 * {"8573166":{"show":true,"familyTypeList":[],"familyList":[],"modelList":[]},"8574002":{"show":true,"familyTypeList":[],"familyList":[],"modelList":[]},"9263857":{"show":true,"familyTypeList":[],"familyList":[],"modelList":[]}}
 * 修改后viewinfo的格式：
 * {
 * bim: // 原viewinfo,
 * cim: [{}, {}] // object存储完整的对象
 * }
 *
 */
export function isJsonString(str: any) {
  try {
    JSON.parse(str);
  } catch (e) {
    return false;
  }
  return true;
}
// 判断viewinfo是否无数据，无数据返回true，有数据返回false
export function judgeViewInfo(viewInfo: any) {
  const type = Object.prototype.toString.call(viewInfo)
  // viewInfo是字符串且为空
  if (type === '[object String]') {
    const canparse = isJsonString(viewInfo)
    return (canparse && (viewInfo === '{}')) || !viewInfo
  }
  if (type === '[object Object]') {
    return JSON.stringify(viewInfo) === '{}'
  }
  return !viewInfo
}
// 构造最新视图数据结构
export function handleViewInfo(viewInfo: any) {
  let res;
  const type = Object.prototype.toString.call(viewInfo)
  // viewInfo是字符串且为空
  if (type === '[object String]') {
    const canparse = isJsonString(viewInfo)
    if (canparse) {
      res = JSON.parse(viewInfo)
    } else {
      throw Error('viewInfo格式错误')
    }
  }
  if (type === '[object Object]') {
    res = viewInfo
  }
  const keys = Object.keys(res);
  let cimview;
  let bimview;
  if (keys.includes('cim')) {
    cimview = res['cim']
    delete res['cim']
  }
  if (keys.includes('bim')) {
    bimview = res['bim']
  } else {
    bimview = res
  }
  return { bim: bimview, cim: cimview }
}

/**
 * 导出csv文件
 * @param data {Array} 需要导出的数据 例:[{},{},{},{}]
  * @param csvTrName {string} 表头 例如：测点名称,数值
  * @param fileName {string} 导出的CSV的文件名称,不需要加文件后缀名.csv
 */
export function downLoadCsv(data: any[], csvTrName: string, fileName: string) {
  //列标题，逗号隔开，每一个逗号就是隔开一个单元格
  let str = csvTrName += '\n';
  //增加\t为了不让表格显示科学计数法或者其它格式
  for (let i = 0; i < data.length; i++) {
    for (const item in data[i]) {
      str += `${data[i][item] + '\t'},`;
    }
    str += '\n';
  }
  //encodeURIComponent解决中文乱码
  const uri = 'data:text/csv;charset=utf-8,\ufeff' + encodeURIComponent(str);
  //通过创建a标签实现
  const link = document.createElement("a");
  link.href = uri;
  //对下载的文件命名
  link.download = `${fileName}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * 修改bim引擎配置文件里的接口地址
 */
export function resetBimUrl(url: string) {
  const Urls = (window as any).BIMRUN.Urls;
  const baseDomain = Urls.baseDomain = url;
  const resUrl = baseDomain + "resource";
  const baseUrl = baseDomain + "webgl";
  const baseUrlRest = baseDomain + 'rest';

  Urls.baseUrl = baseUrl;
  Urls.getProjects = baseUrl + "/webGLInterface/getProjects",
    Urls.getOGLs = baseUrl + "/webGLInterface/getOGLs";
  Urls.getAttributes = baseUrl + "/getAttributes";
  Urls.getScenes = baseUrlRest + "/api/scenes";
  Urls.getManifestBySceneId = baseUrl + "/getManifest";
  Urls.getManifest = baseUrl + "/manifest";
  Urls.getManifestByCriteria = baseUrl + "/webGLInterface/getManifestByCriteria";
  Urls.getManifestByProject = baseUrl + "/webGLInterface/getImproveManifest";
  Urls.getManifestByMilestoneAndSize = baseUrl + "/webGLInterface/getManifestByMilestoneAndSize";
  Urls.getManifestByModelAndBox = baseUrl + "/webGLInterface/getManifestByModelAndBox";
  Urls.getModelInfo = baseUrl + "/getSimpleModelInfo";
  Urls.getViewPorts = baseUrl + "/getViewports";
  Urls.saveViewPort = baseUrl + "/webGLInterface/saveViewPort";
  Urls.deleteViewPort = baseUrl + "/webGLInterface/deleteViewPort";
  Urls.getLevels = baseDomain + "/rest/api/levels";
  Urls.getGridlines = baseDomain + "/rest/api/gridLines";
  Urls.getAllModelTypeOGL = resUrl + '/' + 'pack';
  Urls.getOglPack = resUrl + '/' + 'pack';
  Urls.getTexture = function (textureName: any) {
    return resUrl + textureName;
  };
  Urls.getModelTypeOGL = function (projectId: any, geometryHash: any, lod: any) {
    return resUrl + "/" + projectId + "/geometry/ogl/" + geometryHash + ".ogl";
  };
}

/**
 * 手机号 中间四个数字用*替换，如：159****3095
 */
export function filterPhoneNumber(phoneNumber: string) {
  const reg = /^1[3456789]{1}\d{9}$/	//必须是以1开头，第二位必须是3-9中的任意一个数，后面9位必须是数字
  //校验手机号是否正确
  if (reg.test(phoneNumber)) {
    phoneNumber = phoneNumber.toString()	//先强制转换成字符串类型
    return phoneNumber.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2')
  } else {
    return ''
  }
}

/**
 *
 * @param url
 * @returns
 */
export function getImgUrl(url: string) {
  return new URL(`/src/assets/img/${url}.png`, import.meta.url).href;
}
//用于转换size单位
export function caculateSize(size: any) {
  if (size < 1024) {
    return size + 'B';
  } else if (size >= 1024 && size < Math.pow(1024, 2)) {
    return parseFloat((size / 1024).toString()).toFixed(2) + 'KB';
  } else if (size >= Math.pow(1024, 2) && size < Math.pow(1024, 3)) {
    return parseFloat((size / Math.pow(1024, 2)).toString()).toFixed(2) + 'MB';
  } else if (size > Math.pow(1024, 3)) {
    return parseFloat((size / Math.pow(1024, 3)).toString()).toFixed(2) + 'GB';
  } else {
    return 0 + 'B';
  }
}

//不同后缀名展示不同图标
// 点云文件、avi文件、wma文件、wmv文件、mov文件、flv文件、dwg文件均不能预览
export function getNowIcon(name: string | undefined) {
  let suffix = ''
  if (name) {
    suffix = name.substring(name.lastIndexOf("."))
    if (suffix === '.jpg' || suffix === '.png' || suffix === '.gif') {
      return '#icon-a-zu19859'
    } else if (suffix === '.pdf') {
      return '#icon-a-zu19841'
    } else if (suffix === '.mp4' || suffix === '.mov' || suffix === '.flv'
      || suffix === '.wmv' || suffix === '.avi' || suffix === '.mp3' || suffix === '.wma' || suffix === '.ogg') {
      return '#icon-a-zu19844'
    } else if (suffix === '.pts' || suffix === '.las' || suffix === '.xyz' || suffix === '.asc') {
      return '#icon-a-zu19877'
    } else if (suffix === '.dwg') {
      return '#icon-a-zu19926'
    } else if (suffix === '.doc' || suffix === '.docx') {
      return '#icon-a-zu19838'
    } else if (suffix === '.ppt' || suffix === '.pptx') {
      return '#icon-a-zu19843'
    }
    else {
      return '#icon-a-zu19926'
    }
  } else {
    return ''
  }
}

// 获取资源管理列表
export function getDefinition(url: string) {
  const { app } = useStore();
  const list = url.split('/');
  app.setDefinition(app.definitionMap[list[list.length - 1]])
}

/**
 * 时间格式化
 * @param time
 * @param type 'timestamp' | 'timestr' | 'Date'
 * @param formatStr 'YYYY-MM-DD HH:mm:ss'
 */
export function getTimeFormat(type: string, time?: number | string | Date, formatStr?: string) {
  if (time === undefined) time = new Date();
  if (type === 'Date') return new Date(time)
  const dateTime = new Date(time).getTime();
  switch (type) {
    case 'timestamp':
      return dateTime
    case 'timestr':
      return moment(dateTime).format(formatStr)
  }
}
// zk106+110转为106*1000+110
export function convertToNumber(mileage) {
  // // 提取k或zk后面的数字
  // const match = mileage.match(/k(\d+)\+(\d+)/);
  // 提取最后一个k或K后面的数字
  const match = mileage.match(/.*[kK](\d+)\+(\d+)/);
  if (!match) {
    throw new Error('Invalid mileage format');
  }
  const km = parseInt(match[1], 10);
  const meters = parseInt(match[2], 10);
  return km * 1000 + meters;
}
// 给两个里程数比较，返回相差的距离 startMileage设备位置 mileage事故位置，diff距离
export function compareMileage(startMileage, mileage, direction) {
  const start = convertToNumber(startMileage);
  const end = convertToNumber(mileage);
  const diff = Math.abs(start - end);
  if ((start < end && direction === 'ascending') || (start == end)) {
    return ['事故后方', `${diff}米`]
  } else if (start > end && direction === 'ascending') {
    return ['事故前方', `${diff}米`]
  } else if (start < end && direction === 'descending') {
    return ['事故前方', `${diff}米`]
  } else if (start > end && direction === 'descending') {
    return ['事故后方', `${diff}米`]
  } else {
    return ['数据有误', '']
    throw new Error('数据有误');
  }
}
// 判断两个数组是否完全相等
export function deepEqual(obj1: any, obj2: any): boolean {
  if (obj1 === obj2) {
    return true;
  }

  if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) {
    return false;
  }

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) {
    return false;
  }

  for (const key of keys1) {
    if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  return true;
}

function arraysAreDeepEqual(arr1: any[], arr2: any[]): boolean {
  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (!deepEqual(arr1[i], arr2[i])) {
      return false;
    }
  }

  return true;
}
// 图片文件返回可访问地址
export function getImg(url: string) {
  const { app } = useStore();
  if (url) {
    return app.fileUrl + 'img/' + url;
  }
  return '';
}
export const getAssetsFile = (url: string) => {
  return new URL(`../assets/${url}`, import.meta.url).href;
}
export function numberToChinese(num) {
  const digit = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

  if (num < 0 || num > 9) {
    throw new Error('仅支持0到9之间的数字');
  }

  return digit[num];
}


/**
 * 导出csv文件
 * @param obj
 */
export function exportCsv(obj: any, fileName: string) {
  // 列表头部
  const title = obj.title;
  // 拿到对象数据的键，因为是一样的只去第一个即可
  const dataKey = Object.keys(obj.data[0]);
  // 列表内容
  const data = obj.data;
  const str = [] as any[];
  // 拼接 enter 键或者换行符
  str.push(title.join(",") + "\r\n");
  for (let i = 0; i < data.length; i++) {
    const temp = [] as any[];
    for (let j = 0; j < dataKey.length; j++) {
      temp.push(data[i][dataKey[j]]);
    }
    // 拼接 enter 键或者换行符
    str.push(temp.join(",") + "\r\n");
  }
  const blob = new Blob(['\uFEFF' + str.join('')], {
    type: 'text/csv;charset=utf-8',
  });
  const url = window.URL.createObjectURL(blob)
  const downloadLink = document.createElement("a");
  downloadLink.href = url;
  downloadLink.download = fileName; // 导出的文件名
  downloadLink.click();
  window.URL.revokeObjectURL(url);
}
// 获取树形的所有父节点
interface TreeNode {
  id: number;
  children?: TreeNode[];
}
export function findParentNodes(tree: TreeNode[], targetId: number, path: TreeNode[] = []): TreeNode[] | null {
  for (const node of tree) {
    // 将当前节点加入路径
    const currentPath = [...path, node];

    // 如果找到目标节点，返回当前路径
    if (node.id === targetId) {
      return currentPath;
    }

    // 如果有子节点，递归查找
    if (node.children) {
      const result = findParentNodes(node.children, targetId, currentPath);
      if (result) {
        return result;
      }
    }
  }

  // 如果没有找到目标节点，返回 null
  return null;
}
/**
 * 平滑滚动到指定位置
 * @param element 要滚动的元素
 * @param targetPosition 目标滚动位置
 * @param duration 动画持续时间(毫秒)
 */
export const smoothScrollTo = (
  element: HTMLElement,
  targetPosition: number,
  duration = 300
): void => {
  const startPosition = element.scrollTop;
  const distance = targetPosition - startPosition;
  let startTime: number | null = null;

  const animation = (currentTime: number) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);

    // 使用 easeInOutQuad 缓动函数
    const easeProgress = progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;

    element.scrollTop = startPosition + distance * easeProgress;

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  };

  requestAnimationFrame(animation);
};

/**
 * 截取数组最后N条数据
 * @param array 要截取的数组
 * @param n 要截取的数量
 * @returns 最后N条数据组成的数组
 */
export function getLastNItems<T>(array: T[], n: number): T[] {
  if (!Array.isArray(array) || array.length === 0) {
    return [];
  }
  return array.slice(-n);
}

/**
 * 截取数组最后两条数据（常用场景）
 * @param array 要截取的数组
 * @returns 最后两条数据组成的数组
 */
export function getLastTwoItems<T>(array: T[]): T[] {
  return getLastNItems(array, 2);
}
// 随机颜色
export function getRandomColor() {
  // 生成一个0~16777215之间的整数（0xFFFFFF）
  const color = Math.floor(Math.random() * 16777216);
  // 转为16进制并补齐6位
  return '#' + color.toString(16).padStart(6, '0');
}
// 获取时长
export function getFormatSeconds(startDate, endDate) {
  if (!startDate) return '';
  const start = moment(startDate, 'YYYY-MM-DD HH:mm:ss.SSS');
  const end = endDate ? moment(endDate, 'YYYY-MM-DD HH:mm:ss.SSS') : moment(new Date(), 'YYYY-MM-DD HH:mm:ss.SSS');
  // 3. 验证时间是否解析成功
  if (!start.isValid() || !end.isValid()) {
    return '';
  }
  const duration = moment.duration(end.diff(start));
  const days = duration.days();
  const hours = duration.hours();
  const minutes = duration.minutes();
  const seconds = duration.seconds();
  const value = days !== 0 ? `${days}天${hours}小时${minutes}分${seconds}秒` : `${hours}小时${minutes}分${seconds}秒`;
  return value;
}
