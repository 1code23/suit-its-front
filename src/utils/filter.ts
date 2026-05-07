/**
 * Show plural label if time is plural number
 * @param {number} time
 * @param {string} label
 * @return {string}
 */
function pluralize(time: number, label: string) {
  if (time === 1) {
    return time + label;
  }
  return time + label + 's';
}

/**
 * @param {number} time
 */
export function timeAgo(time: number) {
  const between = Date.now() / 1000 - Number(time);
  if (between < 3600) {
    return pluralize(~~(between / 60), ' minute');
  } else if (between < 86400) {
    return pluralize(~~(between / 3600), ' hour');
  } else {
    return pluralize(~~(between / 86400), ' day');
  }
}

/**
 * Number formatting
 * like 10000 => 10k
 * @param {number} num
 * @param {number} digits
 */
export function numberFormatter(num: number, digits: number) {
  const si = [
    { value: 1e18, symbol: 'E' },
    { value: 1e15, symbol: 'P' },
    { value: 1e12, symbol: 'T' },
    { value: 1e9, symbol: 'G' },
    { value: 1e6, symbol: 'M' },
    { value: 1e3, symbol: 'k' }
  ];
  for (let i = 0; i < si.length; i++) {
    if (num >= si[i].value) {
      return (
        (num / si[i].value)
          .toFixed(digits)
          .replace(/\.0+$|(\.[0-9]*[1-9])0+$/, '$1') + si[i].symbol
      );
    }
  }
  return num.toString();
}

/**
 * 10000 => "10,000"
 * @param {number} num
 */
export function toThousandFilter(num: number) {
  return (+num || 0)
    .toString()
    .replace(/^-?\d+/g, m => m.replace(/(?=(?!\b)(\d{3})+$)/g, ','));
}

/**
 * Upper case first char
 * @param {String} string
 */
export function uppercaseFirst(string: string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

/**
 * 金额转换（分->元）
 * 100 => 1
 * @param {number} num
 */
export function moneyFormatter(num: number) {
  return '¥' + (isNaN(num) ? 0.0 : parseFloat((num / 100).toFixed(2)));
}
// 枚举转换
export function dictTypeChange(list:Array<any>,value: string) {
  if (!value) return '';
  if (!Array.isArray(list)) {
    list = [];
  }
  const foundItem = list.find((item: any) => item.code === value);
  return foundItem ? foundItem.name : value;
};
// 提取字符串最后一个 '-'分割后面的字符
export function strSplitLastHand(str:string,splitStrType?:string){
  if(!str) return ''
  const lastIndex = str.lastIndexOf(splitStrType||'-');
  if (lastIndex!== -1) {
    return str.slice(lastIndex + 1);
  }
  return str;
}
// 提取字符串第一个 '#'分割后面的字符
export function strSplitStartHand(str:string,splitStrType?:string){
  if(!str) return ''
  const index = str.indexOf(splitStrType||'#');
  if (index!== -1) {
      return str.slice(0, index);
  }
  return str;
}
// 阳信高速_猫兜岭1#隧道_下行_010#空间单元_1#车道-隧道-设备_交通监控系统_车道指示器-0001 提取车道
export function strSplitLaneHand(str:string){
  if(!str) return ''
  const parts = str.split('_');
    for (let i = 0; i < parts.length; i++) {
      if (parts[i].includes('#车道')) {
          return parts[i].split('-')[0];
      }
    }
    return '';
}
export function typeFilterChange(list: Array<any>, value: string | number) {
  if (!value) return '';
  if (!Array.isArray(list)) {
    list = [];
  }
  const foundItem = list.find((item: any) => item.code === value || item.code.toString() === value.toString());
  return foundItem ? foundItem.name : value;
};
// -1200转为-1.2 小数点后保留1位
export function formatMToKm (length: number | undefined | null) {
  if (length === undefined || length === null) return 0;
  const km = Math.abs(length) / 1000; // 转换为千米（取绝对值处理负值，确保显示为正数）
  // 拆分整数和小数部分
  const [integerPart, decimalPart] = km.toString().split('.');
  // 无小数部分（整数）：直接返回整数
  if (!decimalPart) {
    return integerPart;
  }
  // 有小数部分：判断是否超过1位
  if (decimalPart.length > 1) {
    return km.toFixed(1);// 超过1位小数，保留1位（四舍五入）
  } else {
    // 1位及以内小数，直接显示（如1.2 → 1.2，1.0 → 1.0）
    return km.toString();
  }
};