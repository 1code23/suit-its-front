export const chartOption = {
    //运营人员/车辆饼图
    deviceOption(data,title) {
       var color = [ "#6db5f4","#ff6d63"];
       const option = {
           color: color,
           title: {
             top: "3%",
             left:"45%",
             text:title,
             textStyle: {
               fontSize: 16,
               color: "#595959",
               fontWeight: "normal",
             },
           },
           tooltip: {
             trigger: "item",
           },
           series: [
             {
               type: "pie",
              //  roseType: "radius",
               radius: ["30%", "70%"],
               center: ['60%', '55%'], // 调整饼图位置
               data:data,
               label: {
                show:false,  
               },
               labelLine: {
                 show:false,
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