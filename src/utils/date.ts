/**
 * 转换时间格式
 *  @param { Date }             date        时间
 *  @param { number }           index       选择的类型
 *  @param { Array<string>[2] } splitStrs   年月日的分割符号、时分秒的分割符号
 */
export const handleFormatDate = (date, index = 1, splitStrs = ['-', ':']) => {
  const _date = new Date(date)
  const year = _date.getFullYear()
  const month = (_date.getMonth() + 1).toString().padStart(2, '0')
  const day = _date.getDate().toString().padStart(2, '0')
  const hours = _date.getHours().toString().padStart(2, '0')
  const minutes = _date.getMinutes().toString().padStart(2, '0')
  const seconds = _date.getSeconds().toString().padStart(2, '0')

  switch (index) {
    case 1:
      return year + splitStrs[0] + month + splitStrs[0] + day

    case 2:
      return year + splitStrs[0] + month + splitStrs[0] + day + ' ' + hours + splitStrs[1] + minutes

    case 3:
      return year + splitStrs[0] + month + splitStrs[0] + day + ' ' + hours + splitStrs[1] + minutes + splitStrs[1] + seconds

    case 4:
      return month + splitStrs[0] + day + ' ' + hours + splitStrs[1] + minutes

    case 5:
      return hours + splitStrs[1] + minutes

    case 6:
      return hours + splitStrs[1] + minutes + splitStrs[1] + seconds

    default:
      return ''
  }
}

/**
 * 获取本周、本月时间段
 * @param { number } type - 0: 本周(默认)  1: 本月
 */
export const getCurrentDate = (type = 0) => {
  let start = {}
  let end = {}
  const dayTime = 1000 * 60 * 60 * 24
  const date = new Date()
  const index = date.getDay()

  if (type === 0) {
    const startArray = [6, 0, 1, 2, 3, 4, 5]
    const endArray = [0, 6, 5, 4, 3, 2, 1]
    const currentTime = date.getTime()
    const startDate = new Date(currentTime - startArray[index] * dayTime)
    const endDate = new Date(currentTime + endArray[index] * dayTime)

    start = handleFormatDate(startDate)
    end = handleFormatDate(endDate)
  } else if (type === 1) {
    const year = date.getFullYear()
    const monthIndex = date.getMonth()
    const startDate = new Date(year, monthIndex)
    const endDate = new Date(year, monthIndex + 1)

    start = handleFormatDate(startDate)
    end = handleFormatDate(new Date(endDate.getTime() - dayTime))
  }
  return { start, end }
}

// 2024-01-01 00:00:00.000  转为2024-01-01 00:00:00
export const formatEmergencyStartTime = (startTime) => {
  if (startTime) {
    // 将字符串拆分，只保留前面的部分
    return startTime.split('.')[0];
  }
  return '';
}
// 2024-01-01 00:00:00.000与当前时间做对比，返回时间差
export const getTimeDifference=(dateStr)=> {
  if (!dateStr) {
      return '';
  }
  // 解析输入的日期字符串
  const targetDate = new Date(dateStr);
  // 获取当前时间
  const now = new Date();
  // 计算时间差（毫秒）
  const timeDifference = now - targetDate;
  // 如果时间差小于1分钟，返回"小于1分钟"
  if (timeDifference < 60000) {
      return "小于1分钟";
  }
  // 将时间差转换为分钟
  const minutesDifference = Math.floor(timeDifference / 60000);
  // 如果时间差小于1小时，返回分钟数
  if (minutesDifference < 60) {
      return `${minutesDifference}分钟`;
  }
  // 将时间差转换为小时和分钟
  const hoursDifference = Math.floor(minutesDifference / 60);
  const remainingMinutes = minutesDifference % 60;
  // 返回小时和分钟
  return `${hoursDifference}小时${remainingMinutes}分钟`;
}
// 获取当前时间xxxx-xx-xx xx:xx:xx
export const getFormattedDateTime=()=>{
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以要加1
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
// 格式化时间并计算时间差 例如：2025-03-09 17:19:12 1分钟前
export const formatTimeWithDiff=(startDate: string)=>{
  if (!startDate) return '';
  
  // 格式化时间为 HH:mm 格式
  const date = new Date(startDate);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const formattedTime = `${hours}:${minutes}`;
  // 计算时间差（分钟）
  const now = new Date().getTime();
  const diffMinutes = Math.floor((now - date.getTime()) / (1000 * 60));
  let diffText;
  if (diffMinutes <= 0) {
    diffText = '刚刚';
  } else if (diffMinutes < 60) {
    diffText = `${diffMinutes}分钟前`;
  } else if (diffMinutes < 1440) { // 24小时内
    const hours = Math.floor(diffMinutes / 60);
    diffText = `${hours}小时前`;
  } else {
    const days = Math.floor(diffMinutes / 1440);
    diffText = `${days}天前`;
  }
  return ` ${diffText}`;
};
// 获取当前日期一天的最后一分钟和后一天的第一分钟 格式为2025-03-28 00:01:00.000
export const calculateTimeRange=()=>{
  const currentDate = new Date();
  // 计算前一天的日期
  const oneDayBefore = new Date(currentDate);
  oneDayBefore.setDate(currentDate.getDate() - 1);
  oneDayBefore.setHours(23, 59, 0, 0);
  // 计算后一天的日期
  const oneDayAfter = new Date(currentDate);
  oneDayAfter.setDate(currentDate.getDate() + 1);
  oneDayAfter.setHours(0, 1, 0, 0);
  // 格式化日期
  const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const seconds = String(date.getSeconds()).padStart(2, '0');
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.000`;
  };
  const beginTime = formatDate(oneDayBefore);
  const endTime = formatDate(oneDayAfter);
  return {
      beginTime,
      endTime
  };
}
// 标准时间转为025-03-28 00:01:00.000 isEndDate为true表示结束时间时分秒为23:59:00.000 false表示00:00:00.000
export const formatTimeStandard = (date: Date, isEndDate?: boolean): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
  const day = String(date.getDate()).padStart(2, '0');
  let hours = String(date.getHours()).padStart(2, '0');
  let minutes = String(date.getMinutes()).padStart(2, '0');
  let seconds = String(date.getSeconds()).padStart(2, '0');
  const milliseconds = String(date.getMilliseconds()).padStart(3, '0');

  if (isEndDate === true) {
    minutes = '59';
    seconds = '00';
    hours = '23';
  }

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
};

/**
 * 处理时间字符串并根据偏移量调整时间
 * @param timeStr 时间字符串，格式为 "YYYY-MM-DD HH:mm:ss.SSS"
 * @param offset 时间偏移量（分钟），正数表示向后偏移，负数表示向前偏移
 * @returns 调整后的时间字符串，格式为 "YYYY-MM-DD HH:mm:ss"
 */
export function processTime(timeStr: string, offset: number): string {
  // 验证输入参数
  if (!timeStr || typeof offset !== 'number') {
    throw new Error('Invalid input parameters');
  }
  // 解析时间字符串
  const date = new Date(timeStr);
  // 检查时间是否有效
  if (isNaN(date.getTime())) {
    throw new Error('Invalid time string format');
  }
  // 计算偏移后的时间（将分钟转换为毫秒）
  const offsetTime = date.getTime() + offset * 60 * 1000;
  const newDate = new Date(offsetTime);
  // 格式化结果时间
  const year = newDate.getFullYear();
  const month = String(newDate.getMonth() + 1).padStart(2, '0');
  const day = String(newDate.getDate()).padStart(2, '0');
  const hours = String(newDate.getHours()).padStart(2, '0');
  const minutes = String(newDate.getMinutes()).padStart(2, '0');
  const seconds = String(newDate.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
