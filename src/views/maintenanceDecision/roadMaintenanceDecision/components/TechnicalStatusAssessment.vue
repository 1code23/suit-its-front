<template>
    <search-bar v-model="queryParams.params" :list="searchConfig" @search="getEvaluationList" @reset="resetSearch" class="roadEvaluationSearch">
        <template #right>
            <div>
                <el-button>下载模板</el-button>
                <el-button style="color: initial !important;">导出</el-button>
                <el-button type="primary">新增</el-button>
            </div>
        </template>
    </search-bar>
    <table-list  highlight-current-row :columns="columns" :data="tableList" :loading="loading" :tooltip-effect="'light'" stripe/>
    <Pagination :total="queryParams.total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
</template>

<script lang="ts">
import {defineComponent, h, reactive, ref, toRefs} from 'vue';
import {FormConfig, paginationObject} from "@/types";
import {useRouter} from "vue-router";

export default defineComponent({
	setup() {
        const router = useRouter()
        const loading = ref<boolean>(false)
		const state = reactive({
            searchConfig: [
                {
                    labelWidth: 65,
                    label: '检测时间',
                    tag: 'el-date-picker',
                    prop: 'dateRange',
                    placeholder: '请选择时间范围',
                    valueFormat: 'yyyy-MM-dd',
                    type: 'datetimerange',
                    rangeSeparator: '至',
                    startPlaceholder: '开始时间',
                    endPlaceholder: '结束时间',
                    size: '3em',
                }
            ] as FormConfig,
            queryParams: {
                currPage: 1,
                pageSize: 10,
                total: 10,
                params: {
                    commentName: null,
                    commentTime: null
                },
                sortRule: ''
            } as any,
            columns: [
                {
                    type: 'selection',
                    seletable: 'selectable',
                    width: 80
                },
                {
                    label: '序号',
                    width:60,
                    render(scope: any) {
                        return h('span', {}, scope.$index+1)
                    }
                },
                {
                    label: '检测类型',
                    prop: 'column1'
                },
                {
                    label: '检测时间',
                    prop: 'column2',
                },
                {
                    label: '最新录入人员',
                    prop: 'column3'
                },
                {
                    label: '最新录入时间',
                    prop: 'column4'
                },
                {
                    label: '类型',
                    prop: 'column5'
                },
                {
                    label: '操作',
                    render(scope) {
                        const operations = [
                            h('span', { onClick: () => {}, style: 'color: #4F7AFF;cursor: pointer;'}, '导入'),
                            h('span', {}, ' | '),
                            h('span', { onClick: () => checkDetails(scope), style: 'color: #4F7AFF;cursor: pointer;'}, '查看')
                        ];
                        return h('div', {}, operations);
                    }
                }
            ],
            tableList: [
                {
                    "id": 1,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                },
                {
                    "id": 2,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                },
                {
                    "id": 3,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                },
                {
                    "id": 4,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                },
                {
                    "id": 5,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                },
                {
                    "id": 6,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                },
                {
                    "id": 7,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                },
                {
                    "id": 8,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                },
                {
                    "id": 9,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                },
                {
                    "id": 10,
                    "column1": "路面类型",
                    "column2": '检测时间',
                    "column3": "张三",
                    "column4":"2024-06-24 08:20:00",
                    "column5": '系统'
                }
            ],
            pageSizes: [10, 15, 50, 100],
        });

        function currentChange(val: paginationObject) {
            state.queryParams.currPage = val.page;
            state.queryParams.pageSize = val.limit;
        }

        const checkDetails = row => {
            router.push('/maintenanceDecision/roadMaintenanceDecisionTechnicalDetail')
        }

        const search = () => {}

        const reset = () => {}

		return {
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

</style>
