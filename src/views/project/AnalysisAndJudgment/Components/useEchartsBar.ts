import {reactive,ref} from 'vue'
export const useEcharts = ()=>{
  function getOptionsBar({xData,color,name,data,barWidth,type,seriesOptions,gridOptions,coverOptions,rotate}:{xData:any[],color?:string,name?:string,data?:any[],barWidth?:number,type?:string,seriesOptions?:any,gridOptions?:any,coverOptions?:any,rotate?:number}){
    const aa = reactive(
      {
        tooltip:{
          trigger:'axis'
        },
        grid: {
          left: '4%',
          right: '2%',
          bottom: '3%',
          top: '15%',
          containLabel: true,
          ...gridOptions
        },
        xAxis: {
          type: 'category',
          data: xData,
          axisLabel: {
            color: '#333',
            fontSize: 14,
            rotate:rotate||0
          }
        },
        yAxis: {
          type: 'value',
          name: name||'拥堵时长(h)',
          nameTextStyle: {
            fontSize: 14,
            color: '#333'
          },
          axisLabel: {
            color: '#333',
            fontSize: 14
          }
        },
        series: [
          {
            data:data||[100, 90, 80, 70, 65, 60, 50, 45, 40, 35, 25, 20, 10, 5, 5],
            type: type||'bar',
            barWidth:barWidth||15,
            
            itemStyle: {
              color: color||'#FFD600',
              borderRadius: 8 // 顶部圆角
            },
            ...seriesOptions
          }
        ],
        ...coverOptions,
        dataZoom: [
          {
            type: 'slider',      // 滑动条型
            // show: true,
            xAxisIndex: 0,       // 针对第0个x轴
            // start: 0,            // 默认起始百分比
            // end: 30              // 默认结束百分比（显示前30%）
            endValue:6
          }
        ]
      }
    )
    return aa
  }
  // 堆叠柱状图
  function getStackingBar({xData,name,dataList,barWidth,gridOptions}:{xData:any[],name?:string,dataList:any[],barWidth?:number,gridOptions?:any}){
    const seriesList = dataList.map((item:any)=>{
      return {
        name:item.name,
        type: 'bar',
        stack: 'total',
        barWidth: barWidth||'60%',
        itemStyle: {
          // color: item.color||'#FFD600', //不支持动态颜色
        },
        data:item?.data||[]
      }
    })
    return reactive({
      tooltip:{
      },
      legend:{},
      grid: {
        left: '2%',
        right: '2%',
        bottom: '3%',
        top: '15%',
        containLabel: true,
        ...gridOptions
      },
      xAxis: {
        type: 'category',
        data: xData,
        axisLabel: {
          color: '#333',
          fontSize: 14
        }
      },
      yAxis: {
        type: 'value',
        name: name||'拥堵时长(h)',
        nameTextStyle: {
          fontSize: 14,
          color: '#333'
        },
        axisLabel: {
          color: '#333',
          fontSize: 14
        }
      },
      series:seriesList
    })
  }
  return {
    getOptionsBar,
    getStackingBar
  }
}