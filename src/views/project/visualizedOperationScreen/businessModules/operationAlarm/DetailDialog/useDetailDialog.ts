/*
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-06-18 16:34:50
 * @Description: 
 * @FilePath: \suit-its-front-yangxin\src\views\project\visualizedOperationScreen\businessModules\operationAlarm\DetailDialog\useDetailDialog.ts
 * @LastEditTime: 2025-07-16 15:00:00
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
 */
import { ElMessageBox, ElMessage } from 'element-plus';
import { getCurrentInstance, inject } from 'vue';

// 定义事件类型（可选，增强类型提示）
type Emit = (event: 'closeDialog' | 'videoBtn', ...args: any[]) => void;

export const useDetailDialog = ({
  dialogInfo,
  dialogVisible,
  emit // 接收组件传递的emit函数
}: {
  dialogInfo: any;
  dialogVisible: any;
  emit: Emit; // 显式声明emit类型
}) => {
  const { proxy }: any = getCurrentInstance();
  const notifyVisualizedScreenWrap: any = inject('notifyVisualizedScreenWrap');

  const handleClick = (type: number) => {
    const obj = {
      id: dialogInfo.id,
      alertStatus: type !== 1, // 1误报关闭  2无需处理
      dealStatus: 'processed', // 统一为已处理
      dealType: type === 1 ? 'false_positives' : 'unneeded'
    };
    const handleText = type === 1 ? '误报关闭' : '无需处理';
    
    ElMessageBox.confirm(`是否确定${handleText}？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      handleSubmit(obj);
    });
  };

  const handleSubmit = async (obj: any) => {
    try {
      const api = await proxy.$api();
      const res = await api.api.opAlertRest.deal.request(obj);
      
      if (res && res.success) {
        ElMessage.success('操作成功!');
        closeDialog(true); // 触发关闭
      } else {
        ElMessage.error(res?.messages?.[0]?.body || '操作失败');
      }
    } catch (error) {
      // ElMessage.error('请求出错，请稍后重试');
    }
  };

  const closeDialog = (isRefresh = false) => {
    dialogVisible.value = false;
    emit('closeDialog', { type: 'close', isRefresh: isRefresh });
  };

  const handleActionButton = (item: string) => {
    if (item === '上报缺陷') {
      notifyVisualizedScreenWrap('FacilityDiseases', Object.assign(dialogInfo, {
        type: 'device_disease',
        diseaseLevel: 'non_urgent_disease',
        dialogTitle: '上报缺陷',
        sourceType: 'op_alert',
        sourceStructureId: dialogInfo.structureId,
        assetTypeId: 1003
      }));
    }
    if (item === '上报事件') {
      const { id, ...dialogInfoWithoutId } = dialogInfo;
      notifyVisualizedScreenWrap('emitEditEvents', Object.assign(
        {
          editFlag: false,
          dialogTitle: '上报事件',
          eventFlag: 'add',
          sourceType: 'op_alert',
          sourceId: id,
          sourceStructureId: dialogInfo.structureId,
          comeinType: 'realTimeAlarmDetails'
        }
      ));
    }
  };

  return {
    handleClick,
    handleActionButton,
    closeDialog
  };
};
