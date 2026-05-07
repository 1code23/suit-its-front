/*
 * @Description 可视化操作屏的导航栏
 * @Autor lhg
 * @Date 2025/2/2 19:29
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2025-04-27 16:42:06
*/

import mapLayerIcon from '@/assets/images/project/operationScreen/mapLayer.png';
import mapLayerActiveIcon from '@/assets/images/project/operationScreen/mapLayerActive.png';
import holoTunnelIcon from '@/assets/images/project/operationScreen/holoTunnel.png';
import holoTunnelActiveIcon from '@/assets/images/project/operationScreen/holoTunnelActive.png';
import specialManageIcon from '@/assets/images/project/operationScreen/specialManage.png';
import specialManageActiveIcon from '@/assets/images/project/operationScreen/specialManageActive.png';
import toolBoxIcon from '@/assets/images/project/operationScreen/toolBox.png';
import toolBoxActiveIcon from '@/assets/images/project/operationScreen/toolBoxActive.png';
import reportEventIcon from '@/assets/images/project/operationScreen/reportEvent.png';
import reportEventActiveIcon from '@/assets/images/project/operationScreen/reportEventActive.png';
import releaseBoardIcon from '@/assets/images/project/operationScreen/releaseBoard.png';
import releaseBoardActiveIcon from '@/assets/images/project/operationScreen/releaseBoardActive.png';
import equipmentCtrlIcon from '@/assets/images/project/operationScreen/equipmentCtrl.png';
import equipmentCtrlActiveIcon from '@/assets/images/project/operationScreen/equipmentCtrlActive.png';



export enum NavButtonCodes {
  MAP_HOME = 'mapHome',
  MAP_LAYER = 'mapLayer',
  HOLO_TUNNEL = 'holoTunnel',
  SPECIAL_MANAGE = 'specialManage',
  TOOL_BOX = 'toolBox',
  REPORT_EVENT = 'reportEvent',
  RELEASE_BOARD = 'releaseBoard',
  EQUIPMENT_CTRL = 'equipmentCtrl',
  NXSN = 'nxsn',
  // ZHSD = 'zhsd',
  TSLD = 'tsld',
  BPAQ = 'bpaq',
  DLYX = 'dlyx',
}

export enum NavButtonNames {
  MAP_HOME = '地图首页',
  MAP_LAYER = '地图图层',
  HOLO_TUNNEL = '全息隧道',
  SPECIAL_MANAGE = '专项管理',
  TOOL_BOX = '工具箱',
  REPORT_EVENT = '上报事件',
  RELEASE_BOARD = '情报板发布',
  EQUIPMENT_CTRL = '机电管控',
  NXSN = '南星枢纽',
  // ZHSD = '智慧隧道',
  TSLD = '特殊路段',
  BPAQ = '边坡安全',
  DLYX = '电力运行',
}

export enum SpecialManageRoutes {
  NXSN = '/specialManagement/nanxingHub',
  // ZHSD = '/specialManagement/intelligentTunnel',
  TSLD = '/specialManagement/specialSection',
  BPAQ = '/specialManagement/slopeSafety',
  DLYX = '/specialManagement/powerMonitoring',
}

export const navButtonsData = [
  // {code: NavButtonCodes.MAP_HOME, name: NavButtonNames.MAP_HOME, icon: mapLayerIcon, activeIcon: mapLayerActiveIcon, route: '/operationScreen2/visualizedOperationScreen2'},
  {code: NavButtonCodes.MAP_HOME, name: NavButtonNames.MAP_HOME, icon: mapLayerIcon, activeIcon: mapLayerActiveIcon, route: '/operationScreen/visualizedOperationScreen'},//特殊路段页面顶部导航回到地图模式页面
  {code: NavButtonCodes.MAP_LAYER, name: NavButtonNames.MAP_LAYER, icon: mapLayerIcon, activeIcon: mapLayerActiveIcon},
  {code: NavButtonCodes.HOLO_TUNNEL, name: NavButtonNames.HOLO_TUNNEL, icon: holoTunnelIcon, activeIcon: holoTunnelActiveIcon,route:'/bigPage'},
  {code: NavButtonCodes.SPECIAL_MANAGE, name: NavButtonNames.SPECIAL_MANAGE, icon: specialManageIcon, activeIcon: specialManageActiveIcon},
  {code: NavButtonCodes.TOOL_BOX, name: NavButtonNames.TOOL_BOX, icon: toolBoxIcon, activeIcon: toolBoxActiveIcon},
  {code: NavButtonCodes.REPORT_EVENT, name: NavButtonNames.REPORT_EVENT, icon: reportEventIcon, activeIcon: reportEventActiveIcon},
  {code: NavButtonCodes.RELEASE_BOARD, name: NavButtonNames.RELEASE_BOARD, icon: releaseBoardIcon, activeIcon: releaseBoardActiveIcon, route: '/operationControl/intelligenceBoardPublish'},
  {code: NavButtonCodes.EQUIPMENT_CTRL, name: NavButtonNames.EQUIPMENT_CTRL, icon: equipmentCtrlIcon, activeIcon: equipmentCtrlActiveIcon, route: '/emergencyResponse/realtimeMonitorControl'},
]

export const specialManageData = [
  {code: NavButtonCodes.NXSN, name: NavButtonNames.NXSN, route: SpecialManageRoutes.NXSN},
  // {code: NavButtonCodes.ZHSD, name: NavButtonNames.ZHSD, route: SpecialManageRoutes.ZHSD},
  {code: NavButtonCodes.TSLD, name: NavButtonNames.TSLD, route: SpecialManageRoutes.TSLD},
  {code: NavButtonCodes.BPAQ, name: NavButtonNames.BPAQ, route: SpecialManageRoutes.BPAQ},
  {code: NavButtonCodes.DLYX, name: NavButtonNames.DLYX, route: SpecialManageRoutes.DLYX},
]
