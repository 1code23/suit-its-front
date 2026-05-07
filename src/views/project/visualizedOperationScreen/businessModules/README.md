businessModules/
  ├── realTimeEvents/          # 实时事件
  ├── realTimeAlarms/          # 实时报警
  ├── earlyWarning/            # 实时预警
  ├── workOrderCenter/         # 工单中心
  ├── vehicleOperation/        # 车辆运行
  ├── trafficOperation/        # 交通运行
  ├── weatherEnvironment/      # 气象环境
  ├── equipmentOperation/      # 设备运行
  ├── spaceManagement/         # 管理空间
  ├── deviceManagement/        # 设备管理
  ├── operationStaff/          # 运营人员
  └── operationVehicles/       # 运营车辆
  └── commonComponents/        # 通用组件
  └── hoverMenu/               # 悬浮菜单
  └── HamburgerButton/         # 折叠按钮
  └── mainMap/                 # 主地图
  └── appFunctionHover/        # 主页面悬浮菜单
  └── mapLayer/                # 地图图层
  每个模块文件夹建议包含：
    realTimeEvents/              # 以实时事件为例
      ├── components/           # 组件
      ├── index.vue            # 主页面
      └── types.ts             # 类型定义
