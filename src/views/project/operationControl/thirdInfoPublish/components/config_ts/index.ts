import { FormConfig } from '@/types';
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types';
import { getNameByCode, parseTime } from '@/utils';
import useStore from '@/store';
import moment from 'moment';

const { app } = useStore();

/**
 * 搜索配置项
 */
export const searchConfig: FormConfig = [
  {
    tag: 'el-date-picker',
    prop: 'startAndEndTime',
    clearable: true,
    startPlaceholder: '事件开始时间',
    endPlaceholder: '事件结束时间',
    valueFormat: 'YYYY-MM-DD HH:mm:ss',
    format: 'YYYY-MM-DD',
    type: 'daterange'
  },
  {
    tag: 's-select',
    prop: 'roadId',
    clearable: true,
    placeholder: '请选择路段',
    options: []
  },
  {
    tag: 'el-cascader',
    prop: 'eventCategoryIds',
    clearable: true,
    placeholder: '请选择事件类型',
    options: []
  },
  // {
  //   tag: 's-select',
  //   prop: 'levelCode',
  //   clearable: true,
  //   placeholder: '请选择事件等级',
  //   options: app.dictMap['emergency_level'].map((i: any) => ({ label: i.name, value: i.code }))
  // },
  // {
  //   tag: 's-select',
  //   prop: 'casualties',
  //   clearable: true,
  //   placeholder: '请选择伤亡情况',
  //   options: [
  //     {
  //       label: '有',
  //       value: true
  //     },
  //     {
  //       label: '无',
  //       value: false
  //     }
  //   ]
  // }
];

/**
 * 表格配置项
 */
export const tableConfig: TableColumnsCtx = [
  {
    label: '序号',
    type: 'index',
    width: 120
  },
  {
    label: '事件类型',
    prop: 'eventCategoryName'
  },
  {
    label: '事件发生时间',
    prop: 'occurTime',
    width: 150,
    filter: parseTime
  },
  {
    label: '路段名称',
    prop: 'roadName'
  },
  {
    label: '线路方向',
    prop: 'roadDirection'
  },
  {
    label: '桩号位置',
    prop: 'mileage'
  },
  {
    label: '发生车道',
    prop: 'laneName'
  },
  {
    label: '处置用时',
    prop: 'dealTime',
    render: ({ row }: any) => {
      if (row.status === 'event_end') {
        const duration = moment.duration(moment(row.emergencyEndTime).diff(moment(row.emergencyStartTime)));

        const days = duration.days();
        const hours = duration.hours();
        const minutes = duration.minutes();
        const seconds = duration.seconds();

        if (days) {
          return `${days}天${hours.toString().padStart(2, '0')}小时${minutes.toString().padStart(2, '0')}分钟${seconds
            .toString()
            .padStart(2, '0')}秒`;
        }
        if (hours) {
          return `${hours.toString().padStart(2, '0')}小时${minutes.toString().padStart(2, '0')}分钟${seconds
            .toString()
            .padStart(2, '0')}秒`;
        }
        return `${minutes.toString().padStart(2, '0')}分钟${seconds.toString().padStart(2, '0')}秒`;
      } else {
        return '--';
      }
    }
  },
  {
    label: '事件来源',
    prop: 'sourceType',
    filter: getNameByCode,
    filterParams: ['order_source_type']
  },
  {
    label: '事件等级',
    prop: 'levelCode',
    filter: getNameByCode,
    filterParams: ['emergency_level']
  },
  {
    label: '受伤人数',
    prop: 'injuriesToll',
    render: ({ row }: any) => {
      return row.injuriesToll ? `${row.injuriesToll}人` : '无';
    }
  },
  {
    label: '死亡人数',
    prop: 'deathToll',
    render: ({ row }: any) => {
      return row.deathToll ? `${row.deathToll}人` : '无';
    }
  },
  {
    label: '上报人',
    prop: 'reporterName'
  },
  {
    label: '上报时间',
    prop: 'recordCreateDate',
    width: 150,
    filter: parseTime
  }
];
