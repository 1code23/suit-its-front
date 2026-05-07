import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';

export const deviceSetPoint = (name:string) => {
  const notifyHoverBDMap: any = inject('notifyHoverBDMap');
  const notifyBDMap: any = inject('notifyBDMap');
  // 上次显示详情弹窗的 markerId
  let preMarkerClickId: any = null;
  // 当前悬停窗的 Id
  let markerHoverId: any = null;
  // #region 撒点弹框
// 清空地图撒点数据
const clearMapMarkers = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: name,
  });
};
// 目标选中/清除
const setActiveIcon = (isActive:boolean,item:any=null)=>{
  console.log('isActive',isActive);
  if(isActive){
    notifyBDMap({
      operationType:MapOperationTypeEnum.ADD_AIM,
      data:item,
      key: '雷达瞄准',
      handleEvent: handleMarkerEvent
    });
  }else{
    notifyBDMap({
      operationType:MapOperationTypeEnum.REMOVE_AIM,
      key: '雷达瞄准'
    });
  }
}
// 显示弹框详情
function handleShowDialog(item:any){
  // removeAimBtn()
  setActiveIcon(false)
  notifyBDMap({
    source: 'MonitorCameraDetail',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth:600,
    data: { ...item,lng: item?.longitude||111.023808, lat: item?.latitude||22.214962 ,curDetailType:'camera'}
  });
  if(item?.longitude&&item?.latitude){
    setActiveIcon(true,item)
  }
}
// 隐藏弹窗详情
const handleHideDialog = () => {
  // removeAimBtn()
  setActiveIcon(false)
  notifyBDMap({
    source:'MonitorCameraDetail',
    data:{},
    operationType:MapOperationTypeEnum.REMOVE_DIALOG,
    isDialog: false
  });
};
// 撒点事件点击
function handleMarkerEvent(item: any,eventType: 'click' | 'mouseover' | 'mouseout'){
  switch (eventType) {
    case 'click':
      if (preMarkerClickId) {
        if (preMarkerClickId == item.id) {
          // 如果当前点击的标记和上一个相同，隐藏当前标记的弹窗
          handleHideDialog();
          preMarkerClickId = null;
        } else {
          // 隐藏上一个标记的弹窗，显示当前点击的标记的弹窗
          handleHideDialog();
          handleShowDialog(item);
          preMarkerClickId = item.id;
        }
      } else {
        handleShowDialog(item);
        preMarkerClickId = item.id;
      }
      break;
    case 'mouseover':
      markerHoverId = item.id;
      handleShowTip(item)
      break;
    case 'mouseout':
      markerHoverId = null;
      handleHideTip()
      break;
  }
}
// 显示悬停提示框
const handleShowTip = async (item: any) => {
  notifyHoverBDMap({
    visible: true,
    info:{
      lat:item.lat,
      lng:item.lng,
      name:item.name
    },
    style:{
      width: 200
    }
  });
};
// 隐藏 显示悬停提示框
const handleHideTip = () => {
  notifyHoverBDMap({
    visible: false,
  });
};
// #endregion 撒点弹框
  return {
    clearMapMarkers,  setActiveIcon, handleShowDialog, handleHideDialog, handleMarkerEvent,  handleShowTip, handleHideTip
  }
}