export const chartOption = {
     //拥堵预警折线图
    congestionWarningOption(xAxisData,yAxisData) {
       const option = {
        title: {
            top: "0",
            left: "left",
            text: `预测拥堵趋势`,
            textStyle: {
              align: "left",
              color: "#595959",
              fontSize: 12,
            },
          },
        tooltip: {},
        xAxis: {
            data:xAxisData ,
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
  }
 
}
   