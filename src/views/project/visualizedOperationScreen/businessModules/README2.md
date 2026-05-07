businessModules/
  ├── operationEvent/          # 实时事件
  ├── operationAlarm/          # 实时报警
  ├── operationAlert/          # 实时预警
  ├── operationOrder/         # 工单中心
   态势监测图层
  ├── monitorVehicle/        # 车辆运行
  ├── monitorTraffic/        # 交通运行
  ├── monitorMeteorology/      # 气象环境
  ├── monitorEquipment/      # 设备运行
   项目空间图层
  ├── structureRoad/         # 一般道路
  ├── structureTunnel/         # 隧道
  ├── structureBridge/        # 桥梁
  ├── structureSlope/          # 边坡
   运营资源图层
  └── resourceVehicle/       # 运营车辆
  └── resourceStaff/       # 运营人员
  └── components/        # 通用组件
   重点区域图层
  ├── focusNanxing/             # 南星枢纽
  ├── focusTunnel/              # 智慧隧道
  ├── focusSection/             # 特殊路段
  设备总览图层
  ├── equipmentCamera/              # 摄像头
  ├── equipmentRadar/               # 雷达
  ├── equipmentGantry/              # 门架
  ├── equipmentMessageSign/         # 可变情报板
  ├── equipmentMeteorologyMonitor/  # 气象监测仪
  ├── equipmentLight/               # 照明
  ├── equipmentFan/                 # 风机
  ├── equipmentOverheightMonitor/   # 车道指示器

  分析研判图层
  ├── analysisEventHeatmap/         # 事件热力图
  ├── analysisCongestionHeatmap/    # 拥堵热力图
  ├── analysisDefect/               # 路面病害
  ├── analysisFailure/              # 设备故障

  图层分组
  ├── layerOperation/          # 运营业务
  ├── layerMonitor/            # 态势监测
  ├── layerFocus/              # 重点区域
  ├── layerStructure/          # 设施总览
  ├── layerEquipment/          # 设备总览
  ├── layerResource/           # 运营资源
  ├── layerAnalysis/           # 分析研判

  实时事件子图层
  ├── eventHandle/                 # 事件处置
  ├── eventResourceVehicle/        # 运营车辆
  ├── eventResourceStaff/          # 运营人员
  ├── eventResourceCamera/         # 摄像头
  ├── eventResourceEquipment/      # 机电设备
  ├── eventResourceOrder/          # 事件工单

  HamburgerButton   折叠按钮组件
  workOrderCenter   工单中心

  specialManagement/
  ├── intelligentTunnel/          # 智慧隧道
  ├── nanxingHub/                 # 南星枢纽
  ├── powerMonitoring/            # 电力运行
  ├── slopeSafety/                # 边坡安全
  ├── specialSection/             # 特殊路段


  待定 暂未用到
  DevelopmentingPage.vue
  index.vue
  IndexPanel.vue
  TransitionPanel.vue
  appFunctionHover
  earlyWarning      实时预警
  hoverMenu         两侧悬浮菜单
  mapLayer          地图图层
  realTimeEvents    实时事件
          ......

  每个模块文件夹建议包含：
  operationEvent/              # 以实时事件为例
      ├── components/           # 组件
      ├── index.vue            # 主页面
      └── types.ts             # 类型定义
