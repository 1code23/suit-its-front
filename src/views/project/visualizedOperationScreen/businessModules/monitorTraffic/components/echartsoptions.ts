
export const chartOption = {
  //交通饼图
  monitorTrafficOption(data) {
    const color = ["#b9ed9b", "#9cf1ee", "#bfe2ff", "#ffcf92", "#ff7d81", "#c895f5"];
    const option = {
      color: color,
      title: {
        left: "center",
        top: "30%",
        textStyle: {
          fontSize: 22,
          color: "#fff",
          fontWeight: "normal",
        },
      },
      tooltip: {
        trigger: "item",
      },
      legend: {
        orient: "vertical",
        right:90,
        top: 5,
        formatter: function(name) {
          const sum = data.reduce((acc, cur) => acc + cur.value*1, 0);
          const item = data.find(item => item.name === name);
          const percentage = ` ${(item.value / sum * 100).toFixed(2)}% `;
          return `${name} ${item.value}km${percentage}`;
          
      }
    },
      series: [
        {
          type: "pie",
          roseType: "radius",
          radius: ["30%", "90%"],
          center: ['20%', '45%'], // 调整饼图位置
          data: data,
          label: {
            show:false,
            // normal: {
            //   formatter: "{font|{c}}\n{hr|}\n{font|{d}%}",
            //   rich: {
            //     font: {
            //       fontSize: 20,
            //       padding: [5, 0],
            //       color: "#fff",
            //     },
            //     hr: {
            //       height: 0,
            //       borderWidth: 1,
            //       width: "100%",
            //       borderColor: "#fff",
            //     },
            //   },
            // },
          },
          labelLine: {
            show:false,
            lineStyle: {
              color: "#fff",
            },
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: "rgba(0,0,0,0.5)",
            },
          },
        },
      ],
    }
    return option
  },
  changeOption(yData1,yData2) {
    const xData = ['00:00', '01:00','02:00','03:00', '04:00','05:00', '06:00', '07:00','08:00','09:00', '10:00','11:00', '12:00','13:00', '14:00','15:00', '16:00','17:00', '18:00','19:00', '20:00', '21:00','22:00','23:00']
    const option = {
      title: {
        top: "0",
        left: "left",
        text: "变化趋势",
        textStyle: {
          align: "left",
          color: "#595959",
          fontSize: 12,
        },
      },
      grid: {
        left: "2%",
        right: "4%",
        bottom: "14%",
        top: "16%",
        containLabel: true,
      },
      legend: {
        x: "center",
        textStyle: {
          color: "#595959",
          fontSize: 13,
        },
        icon: "circle",
        bottom: 8,
        data: ["today", "yeserday"],
      },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
        },
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: xData,
        axisLabel: {
          show: true,
          textStyle: {
            color: "#595959",
            fontSize: 12,
          },
          rotate: 40 // 倾斜40度
        },
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: 'today',
          type: 'line',
          // stack: '总量',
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
                  color: 'rgba(128, 200, 255, 0.3)',
                },
                {
                  offset: 1,
                  color: '#ffffff',
                },
              ],
              global: false,
            },
          },
          data: yData1,
        },
        {
          name: 'yeserday',
          type: 'line',
          // stack: '总量',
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
                  color: 'rgba(128, 255, 128, 0.3)',
                },
                {
                  offset: 1,
                  color: '#ffffff',
                },
              ],
              global: false,
            },
          },
          data: yData2
        }
      ]
    };
    return option
  },
  changeOption2() {
    const option = {
      backgroundColor: "#ffffff",
      title: {
        top: "0",
        left: "left",
        text: "空间对比",
        textStyle: {
          align: "left",
          color: "#595959",
          fontSize: 12,
        },
      },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          // 坐标轴指示器，坐标轴触发有效
          type: "shadow", // 默认为直线，可选为：'line' | 'shadow'
        },
      },
      grid: {
        left: "2%",
        right: "4%",
        bottom: "14%",
        top: "16%",
        containLabel: true,
      },
      legend: {
        data: ["today", "yestoday"],
        x: 'center',
        y: 'bottom',
        textStyle: {
          color: "#9d9d9d",
        },
        itemWidth: 12,
        itemHeight: 10,
        // itemGap: 35
      },
      xAxis: {
        type: "category",
        data: ["K12+300", "K13+300", "K14+300", "K15+300"],
        axisLine: {
          lineStyle: {
            color: "#9d9d9d",
          },
        },
        axisLabel: {
          // interval: 0,
          // rotate: 40,
          textStyle: {
            fontFamily: "Microsoft YaHei",
          },
        },
      },

      yAxis: {
        type: "value",
        max: "16",
        axisLine: {
          show: false,
          lineStyle: {
            color: "#9d9d9d",
          },
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: "rgba(255,255,255,0.3)",
          },
        },
        axisLabel: {},
      },

      series: [
        {
          name: "today",
          type: "bar",
          barWidth: "15%",
          itemStyle: {
            normal: {
              barBorderRadius: 5
            }
          },
          // data: [14, 8, 12, 10],
          data:[]
        },
        {
          name: "yestoday",
          type: "bar",
          barWidth: "15%",
          itemStyle: {
            normal: {
              barBorderRadius: 5,
            },
          },
          // data: [13, 15, 10, 13],
          data:[]
        },

      ],
    };
    return option
  }

}
