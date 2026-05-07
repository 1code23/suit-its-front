<template>
    <div>
        <div class="perf-sidebar-wrapper">
            <div class="perf-sidebar-top">线路
                <div class="perf-sidebar-top-arrow" @click="isExpand=!isExpand">
                    {{ isExpand ? '收起' : '展开' }}
                    <el-icon :size="18" style="top: 4px;">
                        <CaretTop v-if="isExpand"/>
                        <CaretBottom v-else/>
                    </el-icon>
                </div>
            </div>
            <div class="perf-sidebar-content" v-if="isExpand">
                <el-input
                    v-model="filterName"
                    style="width: 100%"
                    placeholder="路线名称"
                />
                <div class="mgt10">
                    <label class="perf-search-lab">指标</label>
                    <el-select
                        v-model="pqiValue"
                        placeholder="请选择"
                        style="width: 112px"
                        >
                        <el-option
                            v-for="item in pqiList"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                        />
                    </el-select>
                </div>
                <div class="mgt10 perf-tree-wrapper">
                    <el-tree
                        ref="treeRef"
                        style="max-width: 298px"
                        class="filter-tree"
                        :data="treeData"
                        :props="defaultProps"
                        default-expand-all
                        :filter-node-method="filterNode"
                        @node-click="handleNodeClick"
                    >
                        <template #default="{ node, data }">
                            <span class="custom-tree-node">
                                <span>{{ node.label }}</span>
                                <span class="state">95</span>
                            </span>
                        </template>
                    </el-tree>
                </div>
                <div class="mgt10">
                    <ul class="flex perf-sidebar-rank">
                        <li class="perf-sidebar-rank-item top1">
                            <div class="count">70%</div>
                            <p class="name">优</p>
                        </li>
                        <li class="perf-sidebar-rank-item top2">
                            <div class="count">70%</div>
                            <p class="name">良</p>
                        </li>
                        <li class="perf-sidebar-rank-item top3">
                            <div class="count">70%</div>
                            <p class="name">中</p>
                        </li>
                        <li class="perf-sidebar-rank-item top4">
                            <div class="count">70%</div>
                            <p class="name">次</p>
                        </li>
                        <li class="perf-sidebar-rank-item top5">
                            <div class="count">70%</div>
                            <p class="name">差</p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="perf-rightpanel-wrapper" v-if="isShowPanel">
            <el-tabs v-model="currentActive" class="demo-tabs" @tab-click="handleClick">
                <el-tab-pane label="线路信息" name="1"></el-tab-pane>
                <el-tab-pane label="评分统计排行" name="2"></el-tab-pane>
            </el-tabs>
            <div v-if="currentActive == '1'">
                <div class="perf-rightpanel-content">
                    <div class="perf-baseinfo-title">前海地下道路</div>
                    <ul class="perf-baseinfo-content">
                        <li>
                            <div class="perf-baseinfo-lab">里程起点</div>
                            <div class="perf-baseinfo-name">KS1253+000</div>
                        </li>
                        <li>
                            <div class="perf-baseinfo-lab">里程终点</div>
                            <div class="perf-baseinfo-name">KS1253+000</div>
                        </li>
                        <li>
                            <div class="perf-baseinfo-lab">线路长度</div>
                            <div class="perf-baseinfo-name">1399 m</div>
                        </li>
                    </ul>
                    <div class="mgt10">
                        <div class="flex between">
                            <ul class="flex perf-sidebar-rank">
                                <li class="perf-sidebar-rank-item top1">
                                    <div class="count">95</div>
                                    <p class="name">PQI</p>
                                </li>
                            </ul>
                            <div class="perf-sidebar-rank-splitline"></div>
                            <ul class="flex perf-sidebar-rank" style="width: 325px;">
                                <li class="perf-sidebar-rank-item top1">
                                    <div class="count">70</div>
                                    <p class="name">PCI</p>
                                </li>
                                <li class="perf-sidebar-rank-item top2">
                                    <div class="count">70</div>
                                    <p class="name">RQI</p>
                                </li>
                                <li class="perf-sidebar-rank-item top3">
                                    <div class="count">70</div>
                                    <p class="name">RDI</p>
                                </li>
                                <li class="perf-sidebar-rank-item top4">
                                    <div class="count">70</div>
                                    <p class="name">PBI</p>
                                </li>
                                <li class="perf-sidebar-rank-item top5">
                                    <div class="count">70</div>
                                    <p class="name">PWI</p>
                                </li>
                                <li class="perf-sidebar-rank-item top5">
                                    <div class="count">70</div>
                                    <p class="name">SRI</p>
                                </li>
                                <li class="perf-sidebar-rank-item top5">
                                    <div class="count">70</div>
                                    <p class="name">PSSI</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <pie-chart :id="'trend'" :height="'180px'" :width="'100%'" :options="trendOptions"></pie-chart>
                    <el-tabs v-model="currentActive2" class="demo-tabs" @tab-click="handleClick2">
                        <el-tab-pane label="缺陷" name="1"></el-tab-pane>
                        <el-tab-pane label="扣分详情" name="2"></el-tab-pane>
                    </el-tabs>
                    <div v-if="currentActive2 == '1'">
                        <pie-chart :id="'defectStat'" :height="'137px'" :width="'100%'" :options="defectStatOptions"></pie-chart>
                        <div class="perf-defect-title mgt10">缺陷列表</div>
                        <el-checkbox v-model="isCheckedDefect" label="不显示已处理的缺陷" size="large" />
                        <ul class="perf-defect-list">
                            <li v-for="item in defectList">
                                <div class="flex between mgt18">
                                    <div class="defect-img"><img :src="item.picUrl"/></div>
                                    <div class="defect-info">
                                        <p class="title">{{ item.name }}</p>
                                        <p>{{ item.level }}</p>
                                        <p>{{ item.roadName }}</p>
                                    </div>
                                    <div class="date">{{ item.date }}</div>
                                </div>
                                <div class="flex between perf-defect-op">
                                    <span class="defect-status waiting" v-if="item.status == '待处理'">{{ item.status }}</span>
                                    <span class="defect-status handling" v-if="item.status == '处理中'">{{ item.status }}</span>
                                    <span class="defect-btn" @click="defectVisible=true">缺陷详情 >></span>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div v-if="currentActive2 == '2'">
                        <ul class="perf-deductPoints-list">
                            <li class="flex" v-for="item in deductPointsList">
                                <span>{{ item.name }}</span>
                                <span>权重 {{ item.count }}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div v-if="currentActive == '2'">
                <div class="perf-rightpanel-content">
                    <el-radio-group v-model="currentActiveScore" class="perf-custom-radio">
                        <el-radio-button value="1">按当前评分</el-radio-button>
                        <el-radio-button value="2">按评分时长</el-radio-button>
                    </el-radio-group>
                    <div v-if="currentActiveScore == '1'">
                        <div class="mgt18">
                            <label class="perf-search-lab">指标</label>
                            <el-select
                                v-model="pqiValue"
                                placeholder="请选择"
                                style="width: 112px"
                                >
                                <el-option
                                    v-for="item in pqiList"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value"
                                />
                            </el-select>
                        </div>
                        <table-list
                            class="score-rank-table"
                            :columns="columns" 
                            :data="scoreRankList" 
                            :loading="loading" 
                            :tooltip-effect="'light'"/>
                    </div>
                    <div v-if="currentActiveScore == '2'">
                        <div class="mgt18 flex between">
                            <div>
                                <label class="perf-search-lab">指标</label>
                                <el-select
                                    v-model="pqiValue"
                                    placeholder="请选择"
                                    style="width: 140px"
                                    >
                                    <el-option
                                        v-for="item in pqiList"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                    />
                                </el-select>
                            </div>
                            <div>
                                <label class="perf-search-lab">评分区间</label>
                                <el-select
                                    v-model="pqiValue"
                                    placeholder="请选择"
                                    style="width: 140px"
                                    >
                                    <el-option
                                        v-for="item in pqiList"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                    />
                                </el-select>
                            </div>
                        </div>
                        <table-list
                            class="score-rank-table"
                            :columns="columns2" 
                            :data="scoreRankList2" 
                            :loading="loading" 
                            :tooltip-effect="'light'"/>
                    </div>
                </div>
            </div>
        </div>
        <DefectDetail
            v-if="defectVisible"
            :defectVisible="defectVisible"
            :defectId="defectId"
            @updateVisible="defectVisible=false"/>

        <el-popover
            placement="bottom"
            title="线路名称"
            :width="200"
            trigger="hover"
        >
            <template #reference>
                <el-button style="margin-left: 400px;">点我</el-button>
            </template>
            <template #default>
                <div>
                    <div class="perf-map-info">
                        <div class="perf-map-info-row">
                            <span class="perf-map-info-lab">里程起点</span>
                            <span>KS1253+000</span>
                        </div>
                        <div class="perf-map-info-row">
                            <span class="perf-map-info-lab">里程终点</span>
                            <span>KS1253+000</span>
                        </div>
                        <div class="perf-map-info-row">
                            <span class="perf-map-info-lab">线路长度</span>
                            <span>1399 m</span>
                        </div>
                    </div>
                    <ul class="flex perf-sidebar-rank perf-map-rank">
                        <div class="perf-sidebar-rank-item top1">
                            <div class="count">95</div>
                            <p class="name">PQI</p>
                        </div>
                        <div class="perf-sidebar-rank-item top2">
                            <div class="count">95</div>
                            <p class="name">剩余缺陷</p>
                        </div>
                    </ul>
                </div>
            </template>
        </el-popover>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, toRefs, getCurrentInstance, h, ref, watch } from 'vue'
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import DefectDetail from './components/defectDetail.vue'

const { proxy }: any = getCurrentInstance();

const defaultProps = {
  children: 'children',
  label: 'label',
}

const colors = [
    '#65b7fc',
    '#2690ee',
    '#8657bf',
    '#6777e3',
    '#286499',
    '#69effe',
    '#a7eebf',
    '#bbe0fe',
    '#db986e',
    '#fecfb6',
    '#bbe0fe',
]

const state = reactive({
    isShowPanel: false,
    isExpand: false,
    defectVisible: false,
    isCheckedDefect: false,
    filterName: '',
    pqiValue: '',
    treeData: [
        {
            id: 1,
            label: '地下道路1',
            children: [
                {
                    id: 11,
                    label: '百米路段一段',
                }
            ]
        },
        {
            id: 2,
            label: '地下道路2',
            children: [
                {
                    id: 12,
                    label: '百米路段二段',
                }
            ]
        }
    ] as any,
    pqiList: [
        {
            label: 'PQI',
            value: 'PQI'
        },
        {
            label: 'PCI',
            value: 'PCI'
        },
        {
            label: 'RQI',
            value: 'RQI'
        },
        {
            label: 'RDI',
            value: 'RDI'
        },
        {
            label: 'PBI',
            value: 'PBI'
        },
        {
            label: 'PWI',
            value: 'PWI'
        },
        {
            label: 'SRI',
            value: 'SRI'
        },
        {
            label: 'PSSI',
            value: 'PSSI'
        }
    ] as any,
    rankList1: [
        {
            count: '70%',
            name: '优'
        },
        {
            count: '70%',
            name: '良'
        },
        {
            count: '70%',
            name: '中'
        },
        {
            count: '70%',
            name: '次'
        },
        {
            count: '70%',
            name: '差'
        }
    ] as any,
    currentActive: '1',
    currentActive2: '1',
    currentActiveScore: '1',
    trendOptions:{
        backgroundColor: "transparent",
        tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        }
        },
        grid: {
        top: '10%',
        left: '2%',
        right: '2%',
        bottom: '8%',
        containLabel: true
        },
        legend: {
        show: false,
        right: "50%",
        bottom: '0',
        itemWidth: 7, // 设置宽度
        itemHeight: 7, // 设置高度
        itemGap: 15, // 设置间距
        textStyle: { //图例文字的样式
            color: "#262626",
            fontSize: 12
        },
        data: [{
            name: '能耗趋势',
            icon: 'circle',
        }]
        },
        xAxis: {
        boundaryGap: true,
        data: ["2024-1", "2024-3", "2024-5", "2024-7", "2024-9", "2024-11"],
        axisLine: {
            lineStyle: {
            color: "#262626",
            type:'solid'
            }
        },
        axisTick: {
            show: true
        },
        axisLabel: {
            color: '#262626'
        }
        },
        yAxis: [{
        name: '',
        type: "value",
        inverse: false,
        splitLine: {
            show: true,
            lineStyle: {
            color: 'rgba(0, 0, 0, 0.1)',
            type: 'solid'
            }
        },
        axisLabel: {
            formatter: "{value}",
            textStyle: {
            color: '#262626',
            fontSize: 12
            }
        },
        axisTick: {
            show: false
        },
        minInterval: 1,
        }],
        series: {
        name: "能耗趋势",
        type: "line",
        symbol: 'circle', //设定为实心点
        showAllSymbol: true,
        symbolSize: 7,
        smooth: false,
        areaStyle:{
            color: '#DBE4FF'
        },
        itemStyle: {
            normal: {
            color: 'rgba(0, 134, 255, 1)',
            lineStyle: { //线的颜色
                color: 'rgba(31, 134, 255, 1)',
                width: 1
            },
            shadowColor: 'rgba(31, 134, 255, 1)',
            shadowBlur: 0,
            }
        },
        data: [2.8, 5, 3.9, 2.6, 1.1, 0.8]
        }
    },
    defectStatOptions:{
        color: colors,
        title: {
            text: '100',
            left: '14%',
            top: '42%',
            textAlign: 'center',
            textStyle: {
                color: 'rgba(38,38,38, 1)',
                fontSize: 14,
                fontWeight:'normal'
            },
            subtext: '',
            subtextStyle: {
                color: '#ff0000',
                fontSize: 14
            }
        },
        tooltip: {
            trigger: 'item'
        },
        legend: {
            show: true, // 是否显示图例
            orient: 'vertical', // 图例排列方向
            icon: 'roundRect', // 图例样式为圆形
            itemWidth: 12, // 图例图形的宽度
            itemHeight: 12, // 图例图形的高度
            itemGap: 10, // 图例项之间的间隔
            // width: '200',
            // height: '100',
            left: '35%', // 图例距离容器右侧的距离
            top: 'center'
        },
        series: [
            {
                type: 'pie',
                center: ['15%', '50%'], // 这里跟上面那组一样即可
                radius: ['40%', '80%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 2,
                    borderColor: '#fff',
                    borderWidth: 2,
                    // color: function (params: any) {
                    //     //自定义颜色
                    //     const colorList = ['#ffea65', '#ffaf68', '#ff6b6b'];
                    //     return colorList[params.dataIndex];
                    // }
                },
                label: {
                show: false,
                position: 'center'
                },
                emphasis: {
                label: {
                    show: false,
                    fontSize: 40,
                    fontWeight: 'bold'
                }
                },
                labelLine: {
                    show: false
                },
                data: [
                    { value: 80, name: '龟裂' },
                    { value: 14, name: '块状裂缝' },
                    { value: 6, name: '纵向裂缝' },
                    { value: 6, name: '横向裂缝' },
                    { value: 6, name: '沉陷' },
                    { value: 6, name: '车辙' },
                    { value: 5, name: '波浪鼓包' },
                    { value: 14, name: '坑槽' },
                    { value: 6, name: '松散' },
                    { value: 6, name: '泛油' },
                    { value: 6, name: '修补' }
                ]
            },
            {
                name: '内边框',
                type: 'pie',
                tooltip: {
                    show: false
                },
                clockWise: false, // 顺时加载
                hoverAnimation: false, // 鼠标移入变大
                center: ['15%', '50%'], // 这里跟上面那组一样即可
                radius: ['46%', '46%'], // 这里根据自己的需要自行调整，但是两个值要一样大哦，如果小于上方设置的最小内圆30%则为内阴影，大于外圆60%则为外阴影
                // right: '15%',
                label: {
                normal: {
                    show: false // 重点：此处主要是为了不展示data中的value和name
                }
                },
                data: [
                {
                    value: 1, // 此处的值无所谓是多少
                    name: '', // 因为不展示label，可不填
                    itemStyle: {
                    // 边框样式，此处我们设置的浅蓝色，颜色可自行修改
                    normal: {
                        borderWidth: 8, // 边框宽度
                        borderColor: '#c7e5fe' // 边框颜色
                    }
                    }
                }
                ]
            }
        ]
    },
    deductPointsList: [
        {
            name: 'PCI',
            count: '0.35'
        },
        {
            name: 'RQI',
            count: '0.35'
        },
        {
            name: 'RDI',
            count: '0.35'
        }
    ] as any,
    defectList: [
        {
            picUrl: '',
            name: '路面铺装',
            level: '二级',
            roadName: '前湾环路 K0+100',
            status: '待处理',
            date: '2024-11-08'
        },
        {
            picUrl: '',
            name: '路面铺装2',
            level: '三级',
            roadName: '前湾环路 K0+100',
            status: '处理中',
            date: '2024-11-08'
        }
    ] as any,
    defectId: 1,
    loading: false,
    scoreRankList: [
        {
            name: '路线名称1',
            score: '95',
            count: '10'
        },
        {
            name: '路线名称2',
            score: '95',
            count: '12'
        },
        {
            name: '路线名称3',
            score: '95',
            count: '13'
        }
    ] as any,
    columns: [
        {
            label: '序号',
            width: 60,
            render(scope: any) {
                return h('span', {}, scope.$index+1)
            }
        },
        {
            label: '名称',
            prop: 'name'
        },
        {
            label: '评分',
            prop: 'score',
            render(scope: any) {
                return h('span', {
                    style: {display: 'inline-block', color: '#fff', width: '39px', lineHeight: '20px', textAlign: 'center', backgroundColor: '#63A103', borderRadius: '4px'}
                }, scope.row.score)
            }
        },
        {
            label: '当前剩余缺陷',
            prop: 'count'
        }
    ] as TableColumnCtx,
    scoreRankList2: [
        {
            name: '路线名称1',
            score: '95',
            count: '10'
        },
        {
            name: '路线名称2',
            score: '9个月',
            count: '12'
        },
        {
            name: '路线名称3',
            score: '95',
            count: '13'
        }
    ] as any,
    columns2: [
        {
            label: '序号',
            width: 60,
            render(scope: any) {
                return h('span', {}, scope.$index+1)
            }
        },
        {
            label: '名称',
            prop: 'name'
        },
        {
            label: '评分持续月数',
            prop: 'score'
        },
        {
            label: '历史缺陷统计',
            prop: 'count'
        }
    ] as TableColumnCtx,
})

const {
    isShowPanel,
    isExpand,
    defectVisible,
    isCheckedDefect,
    filterName,
    pqiValue,
    treeData,
    pqiList,
    rankList1,
    currentActive,
    currentActive2,
    currentActiveScore,
    trendOptions,
    defectStatOptions,
    deductPointsList,
    defectList,
    defectId,
    loading,
    scoreRankList,
    columns,
    scoreRankList2,
    columns2,
} = toRefs(state);

watch(filterName, (val) => {
    proxy.$refs.treeRef?.filter(val)
})

const filterNode = (value, data) => {
  if (!value) return true
  return data.label.includes(value)
}

function handleNodeClick(data) {
    state.isShowPanel = true;
}

</script>

<style scoped lang="scss">
ul,li {
    list-style: none;
    margin: 0;
    padding: 0;
}
.mgt10 {
    margin-top: 10px;
}
.mgt18 {
    margin-top: 18px;
}
.between {
  justify-content: space-between;
}
::v-deep .perf-custom-radio {
    .el-radio-button.is-active .el-radio-button__inner {
        background-color: transparent;
        color: var(--el-color-primary);
    }
}
::v-deep .score-rank-table {
    .el-table--border .el-table__inner-wrapper tr:first-child th:first-child .cell {
        padding: 0 12px !important;
    }
    .el-table--border .el-table__inner-wrapper tr td:first-child .cell {
        padding: 0 12px !important;
    }
    .el-table--border .el-table__inner-wrapper tr td:last-child {
        color: var(--el-text-color-regular);
    }
}
.perf-sidebar-wrapper {
    position: absolute;
    left: 20px;
    top: 30px;
    width: 298px;
    // height: 516px;
    background-color: #fff;
    border-radius: 4px;
    box-shadow: 0px 3px 6px 0px rgba(0,0,0,0.16); 
    .perf-sidebar-top {
        height: 40px;
        line-height: 40px;
        background: #4f7aff;
        border-radius: 4px 4px 0px 0px;
        text-align: center;
        font-size: 14px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        color: #fff;
    }
    .perf-sidebar-top-arrow {
        position: absolute;
        right: 10px;
        top: 0;
        cursor: pointer;
    }
    .perf-sidebar-content {
        padding: 15px 10px;
        ::v-deep .el-tree-node__content {
            height: auto;
        }
        .perf-tree-wrapper {
            height: 300px;
            overflow-y: auto;
        }
        .custom-tree-node {
            width: 100%;
            display: flex;
            justify-content: space-between;
            .state {
                width: 38px;
                height: 16px;
                line-height: 16px;
                background: #63a103;
                border-radius: 4px;
                text-align: center;
                font-size: 12px;
                font-family: Microsoft YaHei, Microsoft YaHei-Regular;
                color: #fff;
            }
        }
    }
}
.perf-search-lab {
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    color: #262626;
    margin-right: 6px;
}
.perf-sidebar-rank {
    justify-content: space-between;
    .perf-sidebar-rank-item {
        width: 43px;
        border-radius: 4px;
        color: #fff;
        text-align: center;
        .count {
            height: 38px;
            line-height: 38px;
        }
        .name {
            line-height: 18px;
            border-radius: 4px;
        }
    }
    .top1 {
        background: #a0c469;
        .name {
            background-color: #63a103;
        }
    }
    .top2 {
        background: #3C8EDF;
        .name {
            background-color: #489CEE;
        }
    }
    .top3 {
        background: #C7B260;
        .name {
            background-color: #C9A801;
        }
    }
    .top4 {
        background: #F8C27B;
        .name {
            background-color: #E6962D;
        }
    }
    .top5 {
        background: #FB9D9D;
        .name {
            background-color: #CC3447;
        }
    }
}
.perf-sidebar-rank.perf-map-rank {
    .perf-sidebar-rank-item {
        width: 66px;
        .count {
            height: 26px;
            line-height: 26px;
        }
    }
}
.perf-sidebar-rank-splitline {
    width: 1px;
    height: 56px;
    background-color: #bfbfbf;
}
.perf-rightpanel-wrapper {
    position: absolute;
    right: 0px;
    top: 0px;
    width: 445px;
    height: 100%;
    overflow-y: auto;
    background-color: #fff;
    border-radius: 4px;
    box-shadow: 0px 3px 6px 0px rgba(0,0,0,0.16);
    .perf-rightpanel-content {
        padding: 0 20px;
    }
    .perf-baseinfo-title {
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Bold;
        font-weight: 700;
        color: #262626;
        line-height: 24px;
    }
    .perf-baseinfo-content {
        width: 100%;
        overflow: hidden;
        padding: 10px 0;
        border-bottom: 1px solid #bfbfbf;
        li {
            float: left;
            width: 50%;
            display: flex;
            font-size: 12px;
            font-family: Microsoft YaHei, Microsoft YaHei-Regular;
            color: #262626;
            line-height: 24px;
            .perf-baseinfo-lab {
                color: #8c8c8c;
                padding-right: 30px;
            }
        }
    } 
}
.perf-deductPoints-list {
    li {
        height: 50px;
        line-height: 50px;
        background: #f5f9fc;
        border-radius: 6px;
        box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.07);
        margin-bottom: 13px;
        padding: 0 30px;
        justify-content: space-between; 
    }
}
.perf-defect-title {
    height: 31px;
    line-height: 31px;
    background: #f3f3f3;
    border-radius: 6px;
    text-align: center;
    font-size: 12px;
    color: #262626;
    font-weight: bold;
}
.perf-defect-list {
    padding-bottom: 20px;
    li {
        color: var(--el-text-color-secondary);
        .defect-img {
            img {
                width: 100px;
                height: 100px;
            }
        }
        .defect-info {
            margin-left: 20px;
            line-height: 34px;
            .title {
                color: var(--el-text-color-regular);
            }
        }
        .date {
            color: var(--el-text-color-placeholder);
            line-height: 34px;
        }
        .perf-defect-op {
            height: 30px;
            line-height: 30px;
            background-color: #f5f9fc;
            padding: 0 20px;
            border-radius: 5px;
            box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.07);
            .defect-btn {
                cursor: pointer;
                color: var(--el-color-primary);
            }
            .defect-status {
                width: 60px;
                height: 20px;
                line-height: 20px;
                font-size: 12px;
                text-align: center;
                border-radius: 4px;
                margin-top: 5px;
            }
            .waiting {
                color: #ff0000;
                background-color: #ffe9ea;
            }
            .handling {
                color: var(--el-color-primary);
                background-color: #dce5fe;
            }
        }
    }
}
.perf-map-info-row {
    line-height: 24px;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #262626;
    margin-bottom: 10px;
    .perf-map-info-lab {
        color: #8c8c8c;
        padding-right: 15px;
    }
}
</style>
