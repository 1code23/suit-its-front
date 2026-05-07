/*
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-06-18 16:34:50
 * @Description: 
 * @FilePath: \suit-its-front-yangxin\src\views\project\visualizedOperationScreen\businessModules\operationAlarm\DetailDialog\useDetailDialog.ts
 * @LastEditTime: 2025-06-19 13:54:31
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
 */
import { ElIcon, ElButton, ElMessageBox,ElMessage } from 'element-plus';

import {getCurrentInstance,defineEmits} from 'vue'

export const useDetailDialog = ({dialogInfo,dialogVisible})=>{
  const emit = defineEmits(['closeDialog','videoBtn']);
  const { proxy }:any = getCurrentInstance();
  const notifyVisualizedScreen:any = inject('notifyVisualizedScreen');
  const notifyVisualizedScreenWrap:any = inject('notifyVisualizedScreenWrap');
  const handleClick = (type: number) => {
    const obj = {
      // id: props.dialogInfo.itemParams.id,
      id: dialogInfo.id,
      alertStatus: type != 1, // 1误报关闭  2无需处理
      // dealStatus: type === 1 ? 'processed' : 'unprocessed', // 处置类型 1误报关闭  2无需处理
      dealStatus: type === 1 ? 'processed' : 'processed', // 处置类型 1误报关闭  2无需处理
      dealType: type === 1 ? 'false_positives' : 'unneeded' // 处置方式 1误报关闭  2无需处理
    };
    const handleText = type === 1 ? '误报关闭' : '无需处理';
    ElMessageBox.confirm(`是否确定${handleText}？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      handleSubmit(obj);
    });
  }
  const handleSubmit = async (obj) => {
    const api = await proxy.$api();
    const res = await api.api.opAlertRest.deal.request(obj);
    if (res && res.success) {
      ElMessage.success('操作成功!');
      closeDialog(true);
      // todo误报关闭和无需处理情况下调用接口后需更新列表数据
    } else {
      ElMessage.success(res.messages[0].body);
    }
  }
  const closeDialog = (isRefresh = false) => {
    dialogVisible.value = false;
    emit('closeDialog', {type:'close',isRefresh:isRefresh});
  };

  const handleActionButton = (item: string) => {
    if(item === '上报缺陷'){
      notifyVisualizedScreenWrap('FacilityDiseases', Object.assign( dialogInfo,{ type: 'device_disease',diseaseLevel: 'non_urgent_disease',dialogTitle:'上报缺陷'}))
    }
    if(item === '上报事件'){
      // 创建dialogInfo的副本并删除id字段
      const { id, ...dialogInfoWithoutId } = dialogInfo;
      notifyVisualizedScreenWrap('emitEditEvents', Object.assign(
        dialogInfoWithoutId, 
        { editFlag: false, dialogTitle: '上报事件',sourceType: 'op_alert',sourceId: id,comeinType:'realTimeAlarmDetails' }
      ));
      // notifyVisualizedScreenWrap('emitEditEvents', Object.assign(dialogInfo,{ editFlag:false,dialogTitle:'上报事件' }));
    }
 }
  return {
    handleClick,
    handleActionButton
  }
}