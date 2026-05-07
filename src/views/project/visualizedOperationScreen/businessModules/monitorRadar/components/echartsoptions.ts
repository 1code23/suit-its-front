export const chartOption = {
 //设备总数饼图
 deviceOption(data,title) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
    var color = ["#ff6d63", "#6db5f4"];
    const option = {
        color: color,
        title: {
          left: "center",
          top: "0%",
          text:title,
          textStyle: {
            fontSize: 16,
            color: "#636363",
            fontWeight: "normal",
          },
        },
        tooltip: {
          trigger: "item",
        },
        // legend: {
        //   orient: "vertical",
        //   right:90,
        //   top: 5,
        //   formatter: function(name) {
        //     let item = data.find(item => item.name === name);
        //     return `${name} ${item.value}}`;
        // },
       
        // },
        series: [
          {
            type: "pie",
            roseType: "radius",
            radius: ["40%", "70%"],
            center: ['50%', '55%'], // 调整饼图位置
            data:data,
            label: {
              // 使用 formatter 自定义标签内容
              formatter: function () {
                  return `${total}`;
              },
              position: 'center', // 将标签位置设置为中心
              fontSize: 16, // 设置字体大小
              fontWeight: 'bold' // 设置字体加粗
          },
            labelLine: {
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
}