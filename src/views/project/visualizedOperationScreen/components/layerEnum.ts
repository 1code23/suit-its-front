/*
 * @Description
 * @Autor lhg
 * @Date 2025/2/3 16:03
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2025-06-09 10:37:16
 */
/**
 *
 * */
export enum LayerDeptEnum {
  GROUP = 0,
  LAYER = 1,
  CHILD_LAYER = 2
}

export enum LayerEnum {
  GROUP_LAYER = 'group_layer', //图层分组
  LAYER_OPERATION = 'layer_operation', // 运营业务
  LAYER_MONITOR = 'layer_monitor', // 态势监测
  LAYER_FOCUS = 'layer_focus', // 重点区域
  LAYER_STRUCTURE = 'layer_structure', // 项目空间
  LAYER_EQUIPMENT = 'layer_equipment', // 设备总览
  LAYER_RESOURCE = 'layer_resource', // 运营资源
  LAYER_ANALYSIS = 'layer_analysis', // 分析研判
  OPERATION_EVENT = 'operation_event', // 实时事件
  OPERATION_ALARM = 'operation_alarm', // 实时报警
  OPERATION_ALERT = 'operation_alert', // 未来预警
  EVENT_HANDLE = 'event_handle', // 事件处置
  EVENT_RESOURCE_EQUIPMENT = 'event_resourceEquipment', // 事件处置
  FOCUS_NANXING = 'focus_nanxing', // 南星枢纽
  FOCUS_TUNNEL = 'focus_tunnel', // 智慧隧道
  FOCUS_SECTION = 'focus_section', // 特殊路段
  EQUIPMENT_GANTRY = 'equipment_gantry' // 门架
}

export enum LayerPageInteractEnum {
  MOVE_LEFT = 'move_left',
  MOVE_RIGHT = 'move_right',
  CLOSE_LEFT = 'close_left',
  CLOSE_RIGHT = 'close_right'
}

export enum MapOperationTypeEnum {
  ADD_POLYLINES = 'addPolylines',
  REMOVE_POLYLINES = 'removePolylines',
  ADD_MARKERS = 'addMarkers',
  REMOVE_MARKERS = 'removeMarkers',
  ADD_WAVES = 'addWaves',
  REMOVE_WAVES = 'removeWaves',
  ADD_CIRCLES = 'addCircles',
  REMOVE_CIRCLES = 'removeCircles',
  ADD_DIALOG = 'addDialog',
  REMOVE_DIALOG = 'removeDialog',
  ADD_AIM = 'addAim',
  REMOVE_AIM = 'removeAim',
  ADD_HIGHLIGHT_AND_DIALOG = 'addHighlightAndDialog',
  REMOVE_HIGHLIGHT_AND_DIALOG = 'removeHighlightAndDialog',
  ADD_WAVE_AND_DIALOG = 'addWaveAndDialog',
  REMOVE_WAVE_AND_DIALOG = 'removeWaveAndDialog',
  ADD_WAVE_AND_CIRCLE = 'addWaveAndCircle',
  REMOVE_WAVE_AND_CIRCLE = 'removeWaveAndCircle',
  ADD_LINE_LAYER = 'addLineLayer',
  REMOVE_LINE_LAYER = 'removerLineLayer',
  REMOVE_ALLLINE_LAYERS = 'removeAllLineLayers',
  ADD_LINE_LAYER_GRADIENT='addLineLayerGradient',
  ADD_LINE_LAYER_MAPVGL='addLineLayerMapvgl',
  FLY_TO='flyTo',
  RECENTER_MAP='recenterMap',
}
export enum MapTypeEnum {
  LINE = 'line',
  POINT = 'point',
  CIRCLE = 'circle'
}

export enum BdMapOverlayKeyEnum {
  OPERATION_EVENT = 'operation_event',
  EVENT_HANDLE = 'event_handle',
  OPERATION_ALERT = 'operation_alert'
}
