import useStore from '@/store';
const { app } = useStore();
export const useSetLine = ({spaceMapRef}:{spaceMapRef:any})=>{
  const { proxy }:any = getCurrentInstance();

  // 多个id 获取所有线路 params
  async function getRoadData(list, matchStructureId, key) {
    try {
      const api = await proxy.$api();
      const res = await api.api.trafficStructureRest.getProjectMileagePath.request({ projectId: app.projectId });
      removeLine(key);
      
      if (res.success && res.result && res.result.length > 0) {
        const colorRanges = [
          { min: 0, max: 20, color: '#63A103' },
          { min: 20, max: 40, color: '#ABCC78' },
          { min: 40, max: 60, color: '#FFFF00' },
          { min: 60, max: 80, color: '#F59A23' },
          { min: 80, max: 90, color: '#FF0000' },
          { min: 90, max: Infinity, color: '#D9001B' }
        ];

        // 遍历res.result中的每个元素，绘制对应线路
        res.result.forEach((resultItem, index) => {
          const roadList = resultItem.path || [];
          if (roadList.length === 0) return; // 跳过空线路

          const latLngArray: any = [];
          const colorList: any = [];

          roadList.forEach((item: any) => {
            latLngArray.push([item.longitude, item.latitude]);
            
            // 查找当前structureId在list中匹配的项
            const matchedItem = list.find(
              (listItem) => listItem[matchStructureId] === item.structureId
            );
            
            if (matchedItem) {
              const { count } = matchedItem;
              const matchedRange = colorRanges.find(range => count >= range.min && count < range.max);
              colorList.push(matchedRange ? matchedRange.color : colorRanges[0].color);
            } else {
              colorList.push('#63A103');
            }
          });

          // 绘制线路：使用动态key（原key + 数组下标）
          const dynamicKey = `${key}-${index}`;
          spaceMapRef.value.DrawLine(
            [{
              geometry: {
                type: 'LineString',
                coordinates: latLngArray
              }
            }],
            dynamicKey, // 动态生成的唯一标识
            {
              width: '12',
              color: colorList
            }
          );
        });
      }
    } catch (error) {
      console.log(error);
    }
  }

  // 移除渐变线路
  const removeLine = (key: string) => {
    // 注意：如果需要精确移除对应动态线路，可能需要修改remove方法
    // 这里简单处理为清除所有，也可根据实际情况改为移除所有以key开头的线路
    spaceMapRef.value?.removeAllGradientLines();
  }

  const getColor = (num: any) => {
    if (num < 10) {
      return '#63A103';
    }
    if (num >= 10 && num < 20) {
      return '#ABCC78';
    }
    if (num >= 20 && num < 50) {
      return '#FFFF00';
    }
    if (num >= 50 && num < 100) {
      return '#F59A23';
    }
    if (num >= 100 && num < 150) {
      return '#D9001B';
    }
    if (num >= 150) {
      return '#910012';
    }
    return '#63A103'; // 默认颜色
  }

  return {
    getRoadData
  }
}
// import useStore from '@/store';
// const { app } = useStore();
// export const useSetLine = ({spaceMapRef}:{spaceMapRef:any})=>{
//   const { proxy }:any = getCurrentInstance();

//   // 多个id 获取所有线路 params
//   async function getRoadData(list,matchStructureId,key){
//   try {
//     const api = await proxy.$api();
//       // const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(ids,{signal});
//       const res = await api.api.trafficStructureRest.getProjectMileagePath.request({projectId: app.projectId});
//       removeLine(key)
//       if(res.success&&res.result){
//         const latLngArray:any = []
//         const roadList= res.result[0].path||[]//阳信高速线路所有经纬度数据
//         const colorList:any =[]//颜色数组
//         const colorRanges = [
//           { min: 0, max: 20, color: '#63A103' },
//           { min: 20, max: 40, color: '#ABCC78' },
//           { min: 40, max: 60, color: '#FFFF00' },
//           { min: 60, max: 80, color: '#F59A23' },
//           { min: 80, max: 90, color: '#FF0000' },
//           { min: 90, max: Infinity, color: '#D9001B' } // 最大区间用Infinity表示
//         ];
//         roadList.forEach((item:any)=>{
//           latLngArray.push([item.longitude,item.latitude])
//           // colorList.push('#63A103')
//           // 查找当前structureId在list中匹配的项
//           const matchedItem = list.find(
//             (listItem) => listItem[matchStructureId] === item.structureId
//           );
//           if (matchedItem) {
//             // 存在匹配项，根据count值判断颜色
//             const { count } = matchedItem;
//             // 遍历配置表查找匹配的区间
//             const matchedRange = colorRanges.find(range => count >= range.min && count < range.max);
//             // 找到则用对应颜色，未找到默认用第一个
//             colorList.push(matchedRange ? matchedRange.color : colorRanges[0].color);
//           } else {
//             // 无匹配项，默认添加#63A103
//             colorList.push('#63A103');
//           }

//         })
//         spaceMapRef.value.DrawLine(
//           [{
//             geometry: {
//                 type: 'LineString',
//                 coordinates: latLngArray
//                 // coordinates: [
//                 //     [106.46511017225053, 29.57895992140978],
//                 //     [106.47775831382684, 29.588508247138453],
//                 //     [106.47933933152389, 29.5964226147607],
//                 //     [106.48825052217992, 29.609109418994105],
//                 //     [106.51239697428015, 29.617650121451547],
//                 //     [106.52030206276535, 29.61802690031047],
//                 //     [106.5351061375649, 29.621920198526308],
//                 //     [106.53970546177446, 29.620915490952946],
//                 //     [106.54487970151023, 29.62392958331314],
//                 //     [106.55839021637583, 29.626064510293723]
//                 // ]
//             }
//           }],
//           key,
//         {
//           width:'12',
//           // color:['#63A103','#ABCC78','#FFFF00','#F59A23','#FF0000','#D9001B'],
//           color:colorList,
//         }
//         )
//       }
//     } catch (error) {
//       console.log(error)
//     }
//   }
//   //移除渐变线路
// const removeLine = (key:string) => {
//   spaceMapRef.value?.removeLine(key)
// }
//   const getColor = (num:any)=>{
//     if(num<10){
//         return '#63A103'
//       }
//       if(num>=10&&num<20){
//         return '#ABCC78'
//       }
//       if(num>=20&&num<50){
//         return '#FFFF00'
//       }
//       if(num>=50&&num<100){
//         return '#F59A23'
//       }
//       if(num>=100&&num<150){
//         return '#D9001B'
//       }
//       if(num>=150){
//         return '#910012'
//       }
//   }

//   return {
//     getRoadData
//   }
// }