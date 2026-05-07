import { ElMessage, ElMessageBox,ElTable,FormRules } from 'element-plus';
import { re } from 'mathjs';
// export function validateList(configList) {
//     const timeRegex = /^\d{2}:\d{2}:00$/;
//     for (let i = 0; i < configList.length; i++) {
//         const currentItem = configList[i];
//         const { controlStartTime, controlEndTime } = currentItem;
//         // 校验时间格式是否为 00:00:00
//         if (!timeRegex.test(controlStartTime) ||!timeRegex.test(controlEndTime)) {
//             ElMessage.warning('时间数据填写不完整')
//             return false;
//         }
//         // 校验当前元素的 controlEndTime 是否大于 controlStartTime
//         if (controlEndTime <= controlStartTime) {
//             ElMessage.warning('结束时间不可小于等于开始时间')
//             return false;
//         }
//         // 校验下一个元素的 controlStartTime 是否小于上一个元素的 controlEndTime
//         if (i > 0) {
//             const previousItem = configList[i - 1];
//             if (controlStartTime >= previousItem.controlEndTime) {
//                 ElMessage.warning('时间不可冲突')
//                 return false;
//             }
//         }
//     }
//     return true;
// }
// 辅助函数：将时间字符串转换为分钟数
function timeToMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}

export function validateList(configList) {
    const timeRegex = /^\d{2}:\d{2}:00$/;

    // 检查列表是否为空
    if (configList.length === 0) {
        return true;
    }

    // 检查第一个元素的 controlStartTime 是否为 '00:00:00'
    // if (configList[0].controlStartTime!== '00:00:00') {
    //     ElMessage.warning('第一个元素的开始时间必须为 0时0分');
    //     return false;
    // }

    // // 检查最后一个元素的 controlEndTime 是否为 '23:59:00'
    // if (configList[configList.length - 1].controlEndTime!== '23:59:00') {
    //     ElMessage.warning('最后一个元素的结束时间必须为 23时59分');
    //     return false;
    // }

    for (let i = 0; i < configList.length; i++) {
        const currentItem = configList[i];
        const { controlStartTime, controlEndTime } = currentItem;

        // 校验时间格式是否为 00:00:00
        if (!timeRegex.test(controlStartTime) ||!timeRegex.test(controlEndTime)) {
            ElMessage.warning('时间数据填写不完整');
            return false;
        }

        // 校验当前元素的 controlEndTime 是否大于 controlStartTime
        if (timeToMinutes(controlEndTime) <= timeToMinutes(controlStartTime)) {
            ElMessage.warning('结束时间不可小于等于开始时间');
            return false;
        }

        // 校验下一个元素的 controlStartTime 是否大于上一个元素的 controlEndTime 一分钟
        if (i > 0) {
            const previousItem = configList[i - 1];
            // if (timeToMinutes(controlStartTime) - timeToMinutes(previousItem.controlEndTime) != 1) {
            //     ElMessage.warning('时间不可冲突，下一个时间段应在上一个时间段结束后至少一分钟开始');
            //     return false;
            // }
            if (timeToMinutes(controlStartTime) - timeToMinutes(previousItem.controlEndTime) <= 0) {
                ElMessage.warning('时间不可冲突，下一个时间段应在上一个时间段结束后');
                return false;
            }
        }
    }
    return true;
}
export function valitelemetryList(configList) {
    for (let i = 0; i < configList.length; i++) {
        const currentItem = configList[i];
        const { minValue, maxValue } = currentItem;
        // 检查 minValue 和 maxValue 是否为空
        if (minValue === undefined || maxValue === undefined) {
            ElMessage.warning(`第 ${i + 1} 个元素的 最小值 或 最大值 为空，请检查。`)
            return false;

        }
        // 检查当前元素的 minValue 是否小于 maxValue
        if (minValue >= maxValue) {
            ElMessage.warning( `第 ${i + 1} 个元素的 最小值 应小于 最大值。`);
            return false;
        }
        // 检查下一个元素的 minValue 是否大于上一个元素的 maxValue
        if (i > 0) {
            const previousItem = configList[i - 1];
            if (minValue <= previousItem.maxValue) {
                 ElMessage.warning( `第 ${i + 1} 个元素的 最小值 应大于上一个元素的 最大值。`);
                 return false
            }
        }
    }

    return true;
}
// 1970-01-01 03:04:00.000转为03;04
export function extractHoursAndMinutes(dateStr) {
    if(!dateStr) return''
    const parts = dateStr.split(' ')[1].split(':');
    return `${parts[0]}:${parts[1]}`;
}
// 情报板定时类型校验测控参数和命令值必填
export function validIntelligenceBoard(configList,isIntelligenceBoard:boolean=false) {
    for (let i = 0; i < configList.length; i++) {
        const currentItem = configList[i];
        if(isIntelligenceBoard){
            if(!currentItem.controlChannelId){
            ElMessage.warning('测控参数不可为空')
            return false
            }
            if(!currentItem.controlValue){
                ElMessage.warning('命令值不可为空')
                return false
            }
        }
    }
    return true;
}