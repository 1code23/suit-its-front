/*
 * @Description
 * @Autor lhg
 * @Date 2025/2/1 11:33
 * @LastEditors lhg
 * @LastEditTime 2025/2/1 11:33
*/

import useStore from "@/store";
import {Layer} from "@/types";
import {LayerDeptEnum, LayerEnum} from "@/views/project/visualizedOperationScreen/components/layerEnum";

// 获取字典数据
const { app } = useStore();

const createLayers = (code: string, depth = 0) => {
  const data = app.dictMap[code] ? app.dictMap[code] : []
  let isPage = true
  if(code === LayerEnum.LAYER_FOCUS || depth === LayerDeptEnum.GROUP) isPage = false // 分组和重点区域不需要页面展示
  return data.map((item: any) => ({
    code: item.code,
    name: item.name,
    isPage,
    depth,
    children: createLayers(item.code, depth + 1),
  }));
}

export const layers: Layer[] = createLayers(LayerEnum.GROUP_LAYER)
