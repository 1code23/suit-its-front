
import weatherCondition0 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-0.0.png'//晴天
import weatherCondition1 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-1.0.png'//多云
import weatherCondition2 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-2.0.png'//阴
import weatherCondition3 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-3.0.png'//阵雨
import weatherCondition6 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-6.0.png'//雨加雪
import weatherCondition7 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-7.0.png'//小雨
import weatherCondition8 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-8.0.png'//中雨
import weatherCondition9 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-9.0.png'//大雨
import weatherCondition13 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-13.0.png'//阵雪 
import weatherCondition14 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-14.0.png'//小雪 
import weatherCondition15 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-15.0.png'//中雪 
import weatherCondition16 from '@/assets/images/project/visualizedOperationScreen/weatherCondition-16.0.png'//大雪 
// 使用 import.meta.glob 动态导入 assets 文件夹中的所有图片
const images = import.meta.glob('@/assets/images/project/visualizedOperationScreen/*.png');
// 创建映射对象,
const weatherConditionMap = {
  0: weatherCondition0,
  1: weatherCondition1,
  2: weatherCondition2,
  3: weatherCondition3,
  6: weatherCondition6,
  7: weatherCondition7,
  8: weatherCondition8,
  9: weatherCondition9,
  13: weatherCondition13,
  14: weatherCondition14,
  15: weatherCondition15,
  16: weatherCondition16,
};
// import echarts from 'echarts';
export const chartOption = {
  //实时监测环形图
  realTimeAlarmOption(data) {
    var color = ["#15af15", "#ff3338"];
    const option = {
      color: color,
      tooltip: {
        trigger: 'item'
      },
      // legend: {
      //   orient: "vertical",
      //   right: 70,
      //   top: 30,
      //   formatter: function (name) {
      //     let sum = data.reduce((acc, cur) => acc + cur.value, 0);
      //     let item = data.find(item => item.name === name);
      //     let percentage = ` ${(item.value / sum * 100).toFixed(2)}% `;
      //     return `${name} ${item.value}${percentage}`;
      //   }
      // },
      series: [
        {
          name: '路段',
          type: 'pie',
          radius: ['40%', '70%'],
          center: ['40%', '45%'], // 调整图位置
          avoidLabelOverlap: false,
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 12,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: data
        }
      ]
    };
    return option
  },
  //24小时天气预报图
  weatherOption(data, typeConfig) {
    const weatherCondition = data.map(item => {
      return item.weatherCondition
    }).map((item) => {
      return weatherConditionMap[item] || null
    })//天气状况
    let xData = []
    xData = JSON.parse(JSON.stringify(data.map((item) => {
      return item.time?.substring(11, 16)
    })))//X轴数据（预报时间）
    const yData = JSON.parse(JSON.stringify(data.map((item) => {
      return item.temp
    })))//Y轴数据（预报温度）
    const maxDataValue = Math.max(...yData);
    // const { xData, yData } = data
    var yData2 = yData.slice(0, 4)//暂时没有预测数据，先取天气预报的前几项
    const option = {
      title: {
        top: "0",
        left: "left",
        text: `${typeConfig.title}`,
        textStyle: {
          align: "left",
          color: "#595959",
          fontSize: 12,
        },
      },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
        },
      },
      grid: {
        right: "3%",
        bottom: "10%",
        left: "1%",
        top: "60px",
        containLabel: true,
        lineStyle: {
          color: '#a1a1a1'
        }
      },
      xAxis: [
        {
          type: "category",
          data: xData,
          name: "时间",
          nameTextStyle: {
            color: "#595959",
          },

          axisLine: {
            lineStyle: {
              color: "#f6f6f6",
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: true,
            textStyle: {
              color: "#595959",
              fontSize: 12,
            },
            rotate: 40 // 倾斜40度
          },
        },
      ],
      yAxis: [
        {
          type: "value",
          name: "",
          nameTextStyle: {
            color: "#9d9d9d",
          },
          position: "left",
          axisLine: {
            lineStyle: {
              color: "#0B4CA9",
            },
          },
          max: maxDataValue + 10,
          axisLabel: {
            formatter: function (value, index) {
              // 判断是否为最大值标签
              if (value === maxDataValue + 10) {
                // 下移最大值标签显示位置（使图表与天气图片显示再最佳位置）
                return '\n' + value;
              }
              return value;
            },
            textStyle: {
              color: '#595959'
            }
          },
          splitLine: {
            lineStyle: {
              color: "#f6f6f6",
              type: 'dashed', // 设置为虚线
            },
          },
        },
        // 辅助y轴（用于图片定位）
        {
          show: true,
          position: "top",
          offset: 0,
          min: 1,
          max: 1,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { show: false },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "预测天气",
          type: "line",
          yAxisIndex: 0,
          symbolSize: 6,
          itemStyle: {
            normal: {
              color: "#ff7f2a",
            },
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [  // 渐变颜色
                {
                  offset: 0,
                  color: 'rgb(255, 181, 131, 0.7)',
                },
                {
                  offset: 1,
                  color: '#ffffff',
                },
              ],
              global: false,
            },
          },
          data: yData,

          label: {
            show: false,
          }
        },
        {
          name: "实际天气",
          type: "line",
          yAxisIndex: 0,
          symbolSize: 6,
          itemStyle: {
            normal: {
              color: "#27b527",
            },
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [  // 渐变颜色
                {
                  offset: 0,
                  color: 'rgb(136, 214, 136, 0.7)',
                },
                {
                  offset: 1,
                  color: '#ffffff',
                },
              ],
              global: false,
            },
          },
          data: yData2,
        },
        // 天气图标展示
        {
          type: 'scatter',
          yAxisIndex: 1, // 使用辅助y轴
          symbol: (value, params) => {
            console.log(`image://${weatherCondition[params.dataIndex]}`,222222);
            return `image://${weatherCondition[params.dataIndex]}` // 动态获取图片路径
          },
          symbolSize: [19, 19], // 图片尺寸
          symbolOffset: [0, 10], // 垂直偏移调整
          data: xData.map((_, index) => ({
            value: [index, 1], // x轴使用索引值，y固定为1
            name: xData[index]
          })),
          zlevel: 2
        }
      ],
    }
    return option
  },
  //一周天气预报
  tenDaysWeatherOption(data, typeConfig) {
    const weatherCondition = data.datatwo.map(item => {
      return item.weatherCondition
    }).map((item) => {
      return weatherConditionMap[item] || null
    })//天气状况
    let xData = JSON.parse(JSON.stringify(data.dataone.map((item) => {
      return item.time?.substring(6, 11)
    })))//X轴数据（预报时间）
    const yData = JSON.parse(JSON.stringify(data.dataone.map((item) => {
      return item.temp
    })))//Y轴数据（预报温度）
    const maxDataValue = Math.max(...yData);
    // const { xData, yData } = data
    var yData2 = JSON.parse(JSON.stringify(data.datatwo.map((item) => {
      return item.temp
    })))//Y轴数据（预报温度）
    const option = {
      title: {
        top: "0",
        left: "left",
        text: `${typeConfig.title}`,
        textStyle: {
          align: "left",
          color: "#595959",
          fontSize: 12,
        },
      },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
        },
      },
      grid: {
        right: "3%",
        bottom: "10%",
        left: "1%",
        top: "60px",
        containLabel: true,
        lineStyle: {
          color: '#a1a1a1'
        }
      },
      xAxis: [
        {
          type: "category",
          data: xData,
          name: "时间",
          nameTextStyle: {
            color: "#595959",
          },

          axisLine: {
            lineStyle: {
              color: "#f6f6f6",
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: true,
            textStyle: {
              color: "#595959",
              fontSize: 12,
            },
            rotate: 40 // 倾斜40度
          },
        },
      ],
      yAxis: [
        {
          type: "value",
          name: "",
          nameTextStyle: {
            color: "#9d9d9d",
          },
          position: "left",
          axisLine: {
            lineStyle: {
              color: "#0B4CA9",
            },
          },
          max: maxDataValue + 10,
          axisLabel: {
            formatter: function (value, index) {
              // 判断是否为最大值标签
              if (value === maxDataValue + 10) {
                // 下移最大值标签显示位置（使图表与天气图片显示再最佳位置）
                return '\n' + value;
              }
              return value;
            },
            textStyle: {
              color: '#595959'
            }
          },
          splitLine: {
            lineStyle: {
              color: "#f6f6f6",
              type: 'dashed', // 设置为虚线
            },
          },
        },
        // 辅助y轴（用于图片定位）
        {
          show: true,
          position: "top",
          offset: 0,
          min: 1,
          max: 1,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { show: false },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "最高温度",
          type: "line",
          yAxisIndex: 0,
          symbolSize: 6,
          itemStyle: {
            normal: {
              color: "#ff7f2a",
            },
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [  // 渐变颜色
                {
                  offset: 0,
                  color: 'rgb(255, 181, 131, 0.7)',
                },
                {
                  offset: 1,
                  color: '#ffffff',
                },
              ],
              global: false,
            },
          },
          data: yData,

          label: {
            show: false,
          }
        },
        {
          name: "最低温度",
          type: "line",
          yAxisIndex: 0,
          symbolSize: 6,
          itemStyle: {
            normal: {
              color: "#7594f9",
            },
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [  // 渐变颜色
                {
                  offset: 0,
                  color: 'rgb(117, 148, 249, 0.7)',
                },
                {
                  offset: 1,
                  color: '#ffffff',
                },
              ],
              global: false,
            },
          },
          data: yData2,
        },
        // 天气图标展示
        {
          type: 'scatter',
          yAxisIndex: 1, // 使用辅助y轴
          symbol: (value, params) => {
            return `image://${weatherCondition[params.dataIndex]}` // 动态获取图片路径
          },
          symbolSize: [19, 19], // 图片尺寸
          symbolOffset: [0, 10], // 垂直偏移调整
          data: xData.map((_, index) => ({
            value: [index, 1], // x轴使用索引值，y固定为1
            name: xData[index]
          })),
          zlevel: 2
        }
      ],
    }
    return option
  },
  //气象站图表
  weatherStation(data, typeConfig) {
    
    // let xData = ['00:00', '01:00', '02:00', '03:00', '04:00', '05:00',
    //   '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
    //    '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00']
    let xData = ['00:00',  '02:00',  '04:00','06:00','08:00', '10:00', '12:00', '14:00',
      '16:00',  '18:00', '20:00', '22:00']
    const yData = data.dataone.map((item) => {
      if(typeConfig.field){
        return item[`${typeConfig.field}`]
      }else{
        return item.airTemperature
      }

    })//Y轴数据
    const maxDataValue = Math.max(...yData);
    // const { xData, yData } = data
    var yData2 = data.datatwo.map((item) => {
      if(typeConfig.field){
        return item[`${typeConfig.field}`]
      }else{
        return item.airTemperature
      }
    
    })//Y轴数据
    const option = {
      title: {
        top: "0",
        left: "left",
        text: `${typeConfig.title}`,
        textStyle: {
          align: "left",
          color: "#595959",
          fontSize: 12,
        },
      },
      legend: {
        data: ['今天', '昨天']
    },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
        },
      },
      grid: {
        right: "3%",
        bottom: "10%",
        left: "1%",
        top: "60px",
        containLabel: true,
        lineStyle: {
          color: '#a1a1a1'
        }
      },
      xAxis: [
        {
          type: "category",
          data: xData,
          name: "时间",
          nameTextStyle: {
            color: "#595959",
          },

          axisLine: {
            lineStyle: {
              color: "#f6f6f6",
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: true,
            textStyle: {
              color: "#595959",
              fontSize: 12,
            },
            rotate: 40 // 倾斜40度
          },
        },
      ],
      yAxis: [
        {
          type: "value",
          name: "",
          nameTextStyle: {
            color: "#9d9d9d",
          },
          position: "left",
          axisLine: {
            lineStyle: {
              color: "#0B4CA9",
            },
          },
          max: maxDataValue + 10,
          axisLabel: {
            formatter: function (value, index) {
              // 判断是否为最大值标签
              if (value === maxDataValue + 10) {
                // 下移最大值标签显示位置（使图表与天气图片显示再最佳位置）
                return '\n' + value;
              }
              return value;
            },
            textStyle: {
              color: '#595959'
            }
          },
          splitLine: {
            lineStyle: {
              color: "#f6f6f6",
              type: 'dashed', // 设置为虚线
            },
          },
        }
      ],
      series: [
        {
          name: "昨日",
          type: "line",
          yAxisIndex: 0,
          symbolSize: 6,
          itemStyle: {
            normal: {
              color: "#ff7f2a",
            },
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [  // 渐变颜色
                {
                  offset: 0,
                  color: 'rgb(255, 181, 131, 0.7)',
                },
                {
                  offset: 1,
                  color: '#ffffff',
                },
              ],
              global: false,
            },
          },
          data: yData,

          label: {
            show: false,
          }
        },
        {
          name: "今日",
          type: "line",
          yAxisIndex: 0,
          symbolSize: 6,
          itemStyle: {
            normal: {
              color: "#27b527",
            },
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [  // 渐变颜色
                {
                  offset: 0,
                  color: 'rgb(136, 214, 136, 0.7)',
                },
                {
                  offset: 1,
                  color: '#ffffff',
                },
              ],
              global: false,
            },
          },
          data: yData2,
        },

      ],
    }
    return option

  }

}

