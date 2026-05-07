export const chartOption = {
    //隧道饼图
    tunnelTotalOption(data,title) {
       const color = ["#d2eaff", "#6ab2f2"];
       const total = data.reduce((sum, item) => sum + item.value, 0);
       const option = {
           color: color,
           title: {
             left: "center",
             top: "0%",
             text:title,
             textStyle: {
               fontSize: 18,
               color: "#636363",
               fontWeight: "normal",
             },
           },
           tooltip: {
             trigger: "item",
           },
           series: [
             {
               type: "pie",
               radius: ["40%", "70%"],
               center: ['40%', '55%'], // 调整饼图位置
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
   }
   
   }