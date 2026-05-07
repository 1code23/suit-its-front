export const chartOption = {
    //拥堵预警折线图
    congestionWarningOption(xAxisData, yAxisData) {
        const option = {
          title: {
            top: "0",
            left: "left",
            text: `预测拥堵趋势`,
            textStyle: {
              align: "left",
              color: "#262626",
              fontSize: 12,
              fontFamily: 'Microsoft YaHei, Microsoft YaHei-Regular',
            },
          },
            tooltip: {},
            xAxis: {
                data: xAxisData,
                axisLabel: {
                    rotate: 45
                }
            },
            yAxis: {},
            series: [
                {
                    name: "预测时间点",
                    type: "line",
                    data: yAxisData,
                },
            ],
        }
        return option
    },
    //风险预警详情折线图
    riskLineChart(xAxisData,predictData,realList){
     const  options={
      title: {
        top: "0",
        left: "left",
        text: `风险趋势`,
        textStyle: {
          align: "left",
          color: "#262626",
          fontSize: 12,
          fontFamily: 'Microsoft YaHei, Microsoft YaHei-Regular',
        },
      },
        tooltip: {
          trigger: 'axis', // 或者 'item'，根据你的需求设置
          show: true,
        },
        xAxis: {
          data: xAxisData,
          axisLabel: {
              rotate: 45
          }
        },
        yAxis: {},
        series: [
          {
            name: '预测值',
            type: 'line',
            data: predictData
          },
          {
            name: '实际值',
            type: 'line',
            data: realList
          },
        ],
      }
      return options
    },
    //风险预警雷达图
    riskRadarOption() {
        const option = {
            grid: {
                left: '10%',
                right: '10%',
                top: '0%',
                bottom: '15%'
            },
            radar: {
                radius: ['20%', '60%'],
                center: ['50%', '45%'],
                indicator: [
                    { name: '道路', max: 60 },
                    { name: '车辆', max: 30 },
                    { name: '运行环境', max: 30 },
                    { name: '驾驶员', max: 50 },
                    { name: '气象环境', max: 50 }
                ]
            },
            series: [
                {
                    name: 'Budget vs spending',
                    type: 'radar',
                    data: [
                        {
                            value: [43, 20, 20, 30, 40],
                            name: 'Allocated Budget',
                            areaStyle: {
                                // 阴影的颜色
                                color: '#e1f3ff'
                            }
                        },
                        {
                            value: [40, 10, 20, 10, 20],
                            name: 'Actual Spending',
                            areaStyle: {
                                // 阴影的颜色
                                color: '#e2fef6'
                            }
                        }
                    ],

                }
            ]
        };
        return option
    },
    //气象预警图
    weatherOption() {
        // 配置项
       const option = {
            title: {
              top: "0",
              left: "left",
              text: `预警详情`,
              textStyle: {
                align: "left",
                color: "#262626",
                fontSize: 12,
                fontFamily: 'Microsoft YaHei, Microsoft YaHei-Regular',
              },
            },
            tooltip: {
              trigger: 'axis',
              axisPointer: {
                type: 'shadow'
              },
              formatter: function (params) {
                var tar = params[1];
                return tar.name + '<br/>' + tar.seriesName + ' : ' + tar.value;
              }
            },
            grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
            },
            xAxis: {
              type: 'category',
              splitLine: { show: false },
              data: ['雷电预警', '台风预警', '霜冻预警', '大雾', '暴雪', '沙尘暴']
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: 'Placeholder',
                type: 'bar',
                stack: 'Total',
                itemStyle: {
                  borderColor: 'transparent',
                  color: 'transparent'
                },
                emphasis: {
                  itemStyle: {
                    borderColor: 'transparent',
                    color: 'transparent'
                  }
                },
                data: [0, 1700, 1400, 1200, 300, 0]
              },
              {
                name: 'Life Cost',
                type: 'bar',
                stack: 'Total',
                label: {
                  show: true,
                  position: 'inside'
                },
                data: [2900, 1200, 300, 200, 900, 300]
              }
            ]
          }
        return option
    }
}
