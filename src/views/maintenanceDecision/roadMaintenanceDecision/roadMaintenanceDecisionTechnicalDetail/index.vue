<template>
    <MyCard class="app-container technical-status-assessment-info" title="">
        <div class="card-header">
            <div @click="router.back()" class="left-content">
                <img width="20" height="20" src="@/assets/icons/icon-back.svg" alt="" />
                <span>技术状况评定查看</span>
            </div>
            <div class="right-content">
                <div :class="[true ? 'active' : '']">按路线</div>
                <div :class="[false ? 'active' : '']">按里程号</div>
            </div>
        </div>

        <div class="card-content">
            <search-bar v-model="searchForm" :list="searchConfig" @search="search" @reset="reset" class="roadEvaluationSearch">
                <template #right>
                    <div>
                        <el-button style="width: auto !important;">历史记录查询</el-button>
                    </div>
                </template>
            </search-bar>

            <table-list highlight-current-row :columns="columns" :data="tableList" :loading="loading" :tooltip-effect="'light'" stripe />

            <Pagination :total="paging.total" :limit="paging.pageSize" :page="paging.currPage" :pageSizes="[10, 15, 50, 100]" @pagination="currentChange"></Pagination>
        </div>
    </MyCard>
</template>

<script lang="ts">
import {defineComponent, h, reactive, ref, toRefs, onMounted} from 'vue';
import {FormConfig, paginationObject} from "@/types";
import {useRouter} from "vue-router";

export default defineComponent({
	setup() {
        const router = useRouter()
        const loading = ref<boolean>(false)
		const state = reactive({
            searchForm: {} as any,
            paging: {
                currPage: 1,
                pageSize: 10,
                total: 10
            },
            searchConfig: [
                {
                    labelWidth: 0,
                    label: '',
                    tag: 'el-date-picker',
                    prop: 'dateRange',
                    placeholder: '请选择时间范围',
                    valueFormat: 'yyyy-MM-dd',
                    type: 'datetimerange',
                    rangeSeparator: '至',
                    startPlaceholder: '开始时间',
                    endPlaceholder: '结束时间',
                    size: '3em',

                },
                {
                    label: '',
                    labelWidth: 0,
                    tag: 's-select',
                    prop: 'road',
                    placeholder: '请选择路线',
                    width:'200px',
                    maxlength: '255',
                    clearable: true,
                    options: [
                        { label: '路线1', value: '路线1' },
                        { label: '路线2', value: '路线2' }
                    ]
                },
                {
                    label: '',
                    labelWidth: 0,
                    tag: 's-select',
                    prop: 'road',
                    placeholder: '请选择车道信息',
                    width:'200px',
                    maxlength: '255',
                    clearable: true,
                    options: [
                        { label: '车道信息1', value: '车道信息1' },
                        { label: '车道信息2', value: '车道信息2' }
                    ]
                }
            ] as FormConfig,
            columns: [
                {
                    label: '序号',
                    width:60,
                    render(scope: any) {
                        return h('span', {}, scope.$index+1)
                    }
                },
                {
                    label: '线路',
                    prop: 'column1'
                },
                {
                    label: '车道',
                    prop: 'column2',
                },
                {
                    label: '测点',
                    prop: 'column3'
                },
                {
                    label: '起始里程',
                    prop: 'column4'
                },
                {
                    label: '终止里程',
                    prop: 'column5'
                },
                {
                    label: '检测时间',
                    prop: 'column6'
                },
                {
                    label: 'IRI',
                    prop: 'column7'
                },
                {
                    label: 'RQI',
                    prop: 'column8'
                },
                {
                    label: '平整度\n评价等级',
                    prop: 'column9'
                },
                {
                    label: 'SFC',
                    prop: 'column10'
                },
                {
                    label: 'BPN',
                    prop: 'column11'
                },
                {
                    label: 'TD',
                    prop: 'column12'
                },
                {
                    label: '抗滑评价\n等级',
                    prop: 'column13'
                },
                {
                    label: 'RD',
                    prop: 'column14'
                },
                {
                    label: 'RDI',
                    prop: 'column15'
                },
                {
                    label: '车辙评价\n等级',
                    prop: 'column16'
                },
                {
                    label: 'PCI',
                    prop: 'column17'
                },
                {
                    label: '路面完好率',
                    prop: 'column18'
                },
                {
                    label: 'PCI等级',
                    prop: 'column19'
                }
            ],
            tableList: [] as Array<any>
        });

        onMounted(() => {
            getTableList()
        })

        const search = () => {}

        const reset = () => {}

        const getTableList = () => {
            const tempArray = [] as Array<any>
            for (let i = 0; i < 10; i++) {
                tempArray.push({
                    id: i + 1,
                    column1: '前湾环路',
                    column2: '1号车道',
                    column3: 'SHSDLL-EK-LMJC-022',
                    column4: 'EK0+400',
                    column5: 'EK0+380',
                    column6: '2022-12-31',
                    column7: '3.22',
                    column8: '3.88',
                    column9: 'A',
                    column10: '48.6',
                    column11: '/',
                    column12: '/',
                    column13: 'A',
                    column14: '/',
                    column15: '/',
                    column16: '/',
                    column17: '100',
                    column18: '100',
                    column19: 'A'
                })
            }
            state.tableList = tempArray
        }

        function currentChange(val: paginationObject) {
            state.paging.currPage = val.page;
            state.paging.pageSize = val.limit;
        }

		return {
            router,
            loading,
			...toRefs(state),
            search,
            reset,
            currentChange,
		}
	}
});
</script>

<style scoped lang="scss">
.technical-status-assessment-info {
    :deep(.el-card__body) {
        padding: 0 !important;
    }
    :deep(.el-table__header thead th) {
        text-align: center;
    }
    .card-header {
        height: 49px;
        border-bottom: 1px solid #dfdfdf;
        padding: 0 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .left-content {
            line-height: 49px;
            display: flex;
            align-items: center;
            cursor: pointer;
            span {
                padding-left: 8px;
                color: #262626;
                font-size: 14px;
                font-weight: 700;
            }
        }
        .right-content {
            display: flex;
            align-items: center;
            div {
                width: 83px;
                height: 30px;
                line-height: 30px;
                text-align: center;
                border: 1px solid #d9d9d9;
                box-sizing: border-box;
                color: #262626;
                font-size: 12px;
                cursor: pointer;
                &.active {
                    border-color: #658aff;
                    color: #658aff;
                }
            }
        }
    }
    .card-content {
        padding: 20px;
    }
}
</style>
