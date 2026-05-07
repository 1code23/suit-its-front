export const processData = (list, todayDate, avgSpeedField) => {
  // 将传入的字符串日期转换为 Date 对象
  const today = new Date(todayDate);
  
  // 获取昨天日期
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const formatDate = (date) => date.toISOString().split('T')[0];

  const todayStr = formatDate(today);
  const yesterdayStr = formatDate(yesterday);
  // 过滤出今天和昨天的数据
  const todayData = list&&list.length>0?list.filter(item => item.date === todayStr):[];
  const yesterdayData = list&&list.length>0?list.filter(item => item.date === yesterdayStr):[];

  // 补全缺失的小时数据
  const completeData = (data) => {
    const complete = new Array(24).fill(0);
    data.forEach(item => {
      complete[item.hour] = item[avgSpeedField];
    });
    return complete;
  };

  const todayComplete = completeData(todayData);
  const yesterdayComplete = completeData(yesterdayData);

  // 生成 chartData
  const chartData = [todayComplete, yesterdayComplete];
  return chartData;
};
export const processRainfallData  = (list,hourlyRainfall) => {
// 创建一个对象来存储每一天的数据
const dataByDate = {};

// 遍历原始数据，按日期分组
list.forEach(item => {
  const date = item.time.split(' ')[0]; // 提取日期部分
  const hour = parseInt(item.time.split(' ')[1].split(':')[0]); // 提取小时部分

  if (!dataByDate[date]) {
    dataByDate[date] = new Array(24).fill(0); // 初始化每天的数据数组，默认值为0
  }

  dataByDate[date][hour] = item[hourlyRainfall] || 0; // 填充对应小时的数据
});

// 将分组后的数据转换为所需的格式
const result = [];
for (const date in dataByDate) {
  for (let hour = 0; hour < 24; hour++) {
    result.push({
      date: date,
      hour: hour,
      [hourlyRainfall]: dataByDate[date][hour] || 0 // 确保缺失的小时数据补0
    });
  }
}

return result;
}
