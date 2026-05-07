<template>
    <div class="app-container road-evaluation-new">
        <MyCard class="card-content">
            <AMap ref="bMapRef" class="b-map" is-add-click-event @handleClick="handleClickBMap" />
<!--            <AMap ref="bMapRef" class="b-map" is-add-click-event @handleClick="handleClickBMap" />-->

            <img @click="router.back()" class="back-img" src="./images/icon-back.png" alt="..." />

            <div class="float-tree">
                <div class="header">
                    <div>线路</div>
                    <div @click="isCollect = !isCollect" :class="[isCollect ? 'active' : '']" class="float-btn">
                        <span>{{ isCollect ? '收齐' : '展开' }}</span>
                        <img src="./images/icon-top.png" alt="..." />
                    </div>
                </div>
                <template v-if="isCollect">
                    <el-input class="search-input" v-model="searchValue" placeholder="路线名称" :suffix-icon="Search" />
                    <div class="search-select">
                        <span>指标</span>
                        <el-select v-model="indicator">
                            <el-option v-for="item in ['POI']" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                    </div>
                    <div class="tree-list">
                        <div v-for="(item, index) in treeList" :key="index" class="tree-list-item">
                            <div class="item-top">
                                <div @click="item.isActive = !item.isActive" class="item-left">
                                    <img :class="[item.isActive ? 'active' : '']" src="./images/icon-bottom.png" alt="..." />
                                    <div class="title">{{ item.label }}</div>
                                </div>
                                <div :class="[item.color]" class="item-right">{{ item.schedule }}</div>
                            </div>
                            <div v-if="item.isActive" class="item-children">
                                <div v-for="(item1, index1) in item.children" :key="index1" class="tree-list-item">
                                    <div class="item-top">
                                        <div @click="item1.isActive = !item1.isActive" class="item-left">
                                            <img :class="[item1.isActive ? 'active' : '']" src="./images/icon-bottom.png" alt="..." />
                                            <div class="title">{{ item1.label }}</div>
                                        </div>
                                        <div :class="[item1.color]" class="item-right">{{ item1.schedule }}</div>
                                    </div>
                                    <div v-if="item1.isActive" class="item-children">
                                        <div v-for="(item2, index2) in item1.children" :key="index2" class="tree-list-item">
                                            <div class="item-top">
                                                <div @click="item2.isActive = !item2.isActive" class="item-left">
                                                    <img :class="[item2.isActive ? 'active' : '']" src="./images/icon-bottom.png" alt="..." />
                                                    <div class="title">{{ item2.label }}</div>
                                                </div>
                                                <div :class="[item2.color]" class="item-right">{{ item2.schedule }}</div>
                                            </div>
                                            <div v-if="item2.isActive" class="item-children">
                                                <div v-for="(item3, index3) in item2.children" :key="index3" class="tree-list-item">
                                                    <div class="item-top">
                                                        <div @click="item3.isActive = !item3.isActive" class="item-left">
                                                            <img :class="[item3.isActive ? 'active' : '']" src="./images/icon-bottom.png" alt="..." />
                                                            <div class="title">{{ item3.label }}</div>
                                                        </div>
                                                        <div :class="[item3.color]" class="item-right">{{ item3.schedule }}</div>
                                                    </div>
                                                    <div v-if="item3.isActive" class="item-children">
                                                        <div v-for="(item4, index4) in item3.children" :key="index4" class="tree-list-item">
                                                            <div class="item-top">
                                                                <div class="item-left">
                                                                    <div class="title" style="padding-left: 26px">{{ item4.label }}</div>
                                                                </div>
                                                                <div :class="[item4.color]" class="item-right">{{ item4.schedule }}</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div style="text-align: center;">
                        <img style="height: 56px; margin: 22px 0 20px;" src="./images/bg-1.png" alt="..." />
                    </div>
                </template>
            </div>

            <div class="float-right">
                <div class="tabs">
                    <div class="active">线路信息</div>
                    <div>评分统计排行</div>
                </div>
                <div class="float-right-info">
                    <div class="title">前海地下道路</div>
                    <div class="desc">
                        <div class="desc-item">
                            <span>里程起点</span>
                            <span>KS1253+000</span>
                        </div>
                        <div class="desc-item">
                            <span>里程终点</span>
                            <span>KS1253+000</span>
                        </div>
                        <div class="desc-item">
                            <span>线路长度</span>
                            <span>1399m</span>
                        </div>
                    </div>
                </div>
                <div style="margin: 15px 20px 0; text-align: center">
                    <img src="./images/bg-2.png" alt="..." />
                </div>

                <div class="nav-title" style="border: none;">
                    <div class="active">缺陷</div>
                    <div>扣分详情</div>
                </div>
                <div style="margin: 0 20px; text-align: center">
                    <img src="./images/bg-3.png" alt="..." />
                </div>

                <div class="defect-list">
                    <div class="defect-header">
                        <div class="title">缺陷列表</div>
                        <el-button type="primary" size="small">缺陷管理</el-button>
                    </div>
                    <el-checkbox :value="true" label="不显示已处理的缺陷" size="large" />
                    <div style="margin-left: -9px;">
                        <img src="./images/bg-4.png" alt="..." />
                        <img src="./images/bg-5.png" alt="..." />
                    </div>
                </div>
            </div>
        </MyCard>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router';
import { Search } from '@element-plus/icons-vue'
import BMap from "@/components/positionSelect/BMap.vue";

const router = useRouter();
const isCollect = ref<boolean>(true)
const searchValue = ref<string>("")
const indicator = ref<string>("PQI")
const bMapRef = ref<any>(null)
const treeList = ref<Array<any>>([
    {
        label: '前海地下道路',
        schedule: 95,
        color: 'green',
        isActive: true,
        children: [
            {
                label: '前湾环路',
                schedule: 95,
                color: 'green',
                isActive: true,
                children: [
                    {
                        label: '上行',
                        schedule: 95,
                        color: 'red',
                        isActive: true,
                        children: [
                            {
                                label: '百米路段 KO~KO+100',
                                schedule: 95,
                                color: 'green',
                                isActive: true,
                                children: [
                                    { label: '1#车道', schedule: 95, color: 'green' },
                                    { label: '2#车道', schedule: 95, color: 'green' }
                                ]
                            }
                        ]
                    },
                    {
                        label: '下行',
                        schedule: 95,
                        color: 'blue',
                        isActive: false,
                        children: [
                            {
                                label: '百米路段 KO~KO+100',
                                schedule: 95,
                                color: 'green',
                                isActive: false,
                                children: [
                                    { label: '1#车道', schedule: 95, color: 'green' },
                                    { label: '2#车道', schedule: 95, color: 'green' }
                                ]
                            }
                        ]
                    }
                ]
            },
            {
                label: '滨海隧道',
                schedule: 95,
                color: 'yellow',
                isActive: true,
                children: [
                    {
                        label: '上行',
                        schedule: 95,
                        color: 'orange',
                        isActive: false,
                        children: [
                            {
                                label: '百米路段 KO~KO+100',
                                schedule: 95,
                                color: 'green',
                                isActive: false,
                                children: [
                                    { label: '1#车道', schedule: 95, color: 'green' },
                                    { label: '2#车道', schedule: 95, color: 'green' }
                                ]
                            }
                        ]
                    },
                    {
                        label: '下行',
                        schedule: 95,
                        color: 'blue',
                        isActive: false,
                        children: [
                            {
                                label: '百米路段 KO~KO+100',
                                schedule: 95,
                                color: 'green',
                                isActive: false,
                                children: [
                                    { label: '1#车道', schedule: 95, color: 'green' },
                                    { label: '2#车道', schedule: 95, color: 'green' }
                                ]
                            }
                        ]
                    }
                ]
            },
            {
                label: '临海隧道',
                schedule: 95,
                color: 'green',
                isActive: false,
                children: [
                    {
                        label: '上行',
                        schedule: 95,
                        color: 'red',
                        isActive: false,
                        children: [
                            {
                                label: '百米路段 KO~KO+100',
                                schedule: 95,
                                color: 'green',
                                isActive: false,
                                children: [
                                    { label: '1#车道', schedule: 95, color: 'green' },
                                    { label: '2#车道', schedule: 95, color: 'green' }
                                ]
                            }
                        ]
                    },
                    {
                        label: '下行',
                        schedule: 95,
                        color: 'blue',
                        isActive: false,
                        children: [
                            {
                                label: '百米路段 KO~KO+100',
                                schedule: 95,
                                color: 'green',
                                isActive: false,
                                children: [
                                    { label: '1#车道', schedule: 95, color: 'green' },
                                    { label: '2#车道', schedule: 95, color: 'green' }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    }
])


const handleClickBMap = event => {
    const { lng, lat } = event.lnglat
    if (bMapRef.value) {
        bMapRef.value.clearAllMarker()
        bMapRef.value.addMarkerByImage(new URL('../../../assets/img/bmap-marker-test.png', import.meta.url).href, lng, lat, 218, 236, -114, -236)
    }
}
</script>

<style scoped lang="scss">
.road-evaluation-new {
    .card-content {
        position: relative;
        :deep(.el-card__body) {
            background: #f2f2f2;
        }
        .b-map {
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;
            z-index: 0;
        }
        .back-img {
            width: 75px;
            height: 30px;
            position: absolute;
            cursor: pointer;
            top: 20px;
            left: 30px;
            z-index: 1;
        }
        .float-tree {
            position: absolute;
            z-index: 1;
            width: 298px;
            top: 67px;
            background: #ffffff;
            max-height: calc(100% - 100px);
            height: auto !important;
            .header {
                background: #4f7aff;
                border-radius: 4px 4px 0 0;
                line-height: 40px;
                color: #fff;
                font-size: 14px;
                text-align: center;
                position: relative;
                .float-btn {
                    position: absolute;
                    right: 10px;
                    display: flex;
                    align-items: center;
                    cursor: pointer;
                    top: 0;
                    span {
                        margin-right: 4px;
                    }
                    img {
                        width: 15px;
                        height: 9px;
                        margin-bottom: 4px;
                        transform: rotate(180deg);
                    }
                    &.active img {
                        transform: rotate(0deg);
                    }
                }
            }
            .search-input {
                width: calc(100% - 20px);
                margin: 13px 10px 0;
                height: 30px;
            }
            .search-select {
                display: flex;
                align-items: center;
                line-height: 30px;
                margin: 9px 10px 17px;
                span {
                    font-size: 12px;
                    margin-right: 12px;
                    color: #262626;
                }
                :deep(.el-select) {
                    width: 112px;
                }
            }
            .tree-list {
                padding: 0 10px;
                max-height: calc(100vh - 460px);
                overflow-y: auto;
                text-align: center;
                &::-webkit-scrollbar {
                    display: none;
                }
                .tree-list-item {
                    margin-bottom: 10px;
                    .item-top {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        margin-bottom: 10px;
                    }
                    .tree-list-item {
                        margin-left: 15px;
                    }
                    .item-left {
                        cursor: pointer;
                        line-height: 16px;
                        font-size: 12px;
                        color: #262626;
                        display: flex;
                        align-items: center;
                        > img {
                            width: 15px;
                            height: 9px;
                            transform: rotate(-90deg);
                            &.active {
                                transform: rotate(0);
                            }
                        }
                        .title {
                            padding-left: 8px;
                        }
                    }
                    .item-right {
                        line-height: 16px;
                        color: #fff;
                        font-size: 12px;
                        width: 42px;
                        text-align: center;
                        border-radius: 4px;
                        height: 16px;
                        position: relative;
                        overflow: hidden;
                        &::before {
                            content: "";
                            width: 10px;
                            height: 100%;
                            position: absolute;
                            top: 0;
                            left: 0;
                        }
                        &.green {
                            background: #9fc564;
                            &::before {
                                background: #63a103;
                            }
                        }
                        &.blue {
                            background: #b5d5f3;
                            &::before {
                                background: #489cee;
                            }
                        }
                        &.red {
                            background: #fcc3c3;
                            &::before {
                                background: #cc3447;
                            }
                        }
                        &.yellow {
                            background: #eae2c3;
                            &::before {
                                background: #c9a801;
                            }
                        }
                        &.orange {
                            background: #fbd9ae;
                            &::before {
                                background: #e6962d;
                            }
                        }
                    }
                }
            }
        }
        .float-right {
            z-index: 1;
            width: 444px;
            padding-bottom: 12px;
            height: 100% !important;
            background: #ffffff;
            box-shadow: 0 3px 6px 0 rgba(0,0,0,0.16);
            position: absolute;
            top: 0;
            right: 0;
            overflow-y: auto;
            &::-webkit-scrollbar {
                display: none;
            }
            .tabs {
                display: flex;
                align-items: center;
                border-bottom: 1px solid #bfbfbf;
                height: 42px;
                div {
                    padding: 13px 20px 7px;
                    font-size: 16px;
                    color: #262626;
                    cursor: pointer;
                    &.active {
                        cursor: initial;
                        color: #4f7aff;
                        position: relative;
                        &::before {
                            content: "";
                            position: absolute;
                            background: #4f7aff;
                            width: calc(100% - 40px);
                            height: 4px;
                            bottom: 1px;
                            left: 20px;
                        }
                    }
                }
            }
            .float-right-info {
                padding: 15px 20px 0;
                .title {
                    font-weight: 700;
                    color: #262626;
                    line-height: 16px;
                    font-size: 12px;
                }
                .desc {
                    display: flex;
                    flex-wrap: wrap;
                    .desc-item {
                        width: 50%;
                        margin-top: 20px;
                        line-height: 16px;
                        font-size: 12px;
                        display: flex;
                        align-items: center;
                        span:nth-of-type(1) {
                            display: block;
                            width: 83px;
                            flex-shrink: 0;
                            color: #8c8c8c;
                        }
                        span:nth-of-type(2) {
                            display: block;
                            flex: 1;
                            color: #262626;
                        }
                    }
                }
            }
            .nav-title {
                display: flex;
                align-items: center;
                height: 42px;
                margin: 8px 20px 18px;
                div {
                    margin-right: 50px;
                    font-size: 16px;
                    color: #262626;
                    cursor: pointer;
                    &.active {
                        cursor: initial;
                        color: #4f7aff;
                        position: relative;
                        &::after {
                            content: "";
                            position: absolute;
                            background: #4f7aff;
                            height: 4px;
                            width: 100%;
                            bottom: -4px;
                            left: 0;
                        }
                    }
                }
            }
            .defect-list {
                margin: 10px 20px 0;
                .defect-header {
                    text-align: center;
                    background: #f3f3f3;
                    height: 40px;
                    font-weight: 700;
                    color: #262626;
                    position: relative;
                    .title {
                        line-height: 40px;
                    }
                    .el-button {
                        position: absolute;
                        right: 12px;
                        top: 50%;
                        transform: translateY(-50%);
                    }
                }
            }
        }
    }
}
</style>
