export const chartOption = {
//设备运行情况
 operationStatusOption(data){
    const {xData,yData}=data
   const option = {
      title: {
        top: "0",
        left: "left",
        text: "运行状态",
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
        right: "10%",
        bottom: "10%",
        left: "3%",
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
              color: "#ececec",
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
              color: "#ececec",
            },
          },
          splitLine: {
            lineStyle: {
              color: "#ececec",
            },
          },
          axisLabel: {
            color: "#9d9d9d",
            fontSize: 12,
          },
        },
      ],
      series: [
        {
          name: "",
          type: "line",
          yAxisIndex: 0,
          symbolSize: 6,
          itemStyle: {
            normal: {
              color: "#5681f7",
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
                  color: 'rgb(186, 203, 255, 0.7)',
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
        },
      ],
    }
  return option
   }
}