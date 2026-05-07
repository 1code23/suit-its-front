// export  function processDataToCoordinates(result,iconSrc) {
//     return Object.entries(result).flatMap(([id, items]) => {
//       // 确保items不为空且包含path数据
//       if (items && items.length > 0 && items[0].path && items[0].path.length > 0) {
//         // 提取第一个path点的坐标
//         const firstPoint = items[0].path[0];
//         return {
//           id: parseInt(id), // 转换id为数字
//           lat: firstPoint.latitude,
//           lng: firstPoint.longitude,
//           iconSrc: iconSrc,
//           name:1213,
//           eventTypeList: ['click', 'mouseover', 'mouseout']
//         };
//       }
//       return null; // 跳过没有有效数据的条目
//     }).filter(Boolean); // 过滤掉null值
//   }
export function processDataToCoordinates(result, structures, iconSrc) {
    // 将结构数据转换为以structureId为键的映射表，
    const structureMap = structures.reduce((map, struct) => {
      map[struct.structureId] = struct.structureName;
      return map;
    }, {});
  
    // 处理坐标数据并关联名称
    return Object.entries(result).flatMap(([id, items]) => {
      // 确保数据有效
      if (items && items.length > 0 && items[0].path && items[0].path.length > 0) {
        const firstPoint = items[0].path[0];
        // 从映射表中获取结构名称
        const structureName = structureMap[firstPoint.structureId] || '';
        return {
          id: parseInt(id),
          lat: firstPoint.latitude,
          lng: firstPoint.longitude,
          iconSrc: iconSrc,
          eventTypeList: ['click', 'mouseover', 'mouseout'],
          name: structureName 
        };
      }
      return null;
    }).filter(Boolean);
  }