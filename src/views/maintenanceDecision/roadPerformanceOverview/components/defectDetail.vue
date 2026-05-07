<template>
    <div class="defect-rightpanel-wrapper">
        <div class="defect-detail-title">缺陷详情
            <div class="close">关闭</div>
        </div>
        <div class="defect-detail-wrapper">
            <ul class="defect-detail-list">
                <li>
                    <span class="defect-detail-lab">缺陷对象</span>
                    <span class="defect-detail-name">对象名称</span>
                </li>
                <li>
                    <span class="defect-detail-lab">缺陷来源</span>
                    <span class="defect-detail-name"></span>
                </li>
                <li>
                    <span class="defect-detail-lab">发现人</span>
                    <span class="defect-detail-name"></span>
                </li>
                <li>
                    <span class="defect-detail-lab">管理单元</span>
                    <span class="defect-detail-name"></span>
                </li>
                <li>
                    <span class="defect-detail-lab">位置</span>
                    <span class="defect-detail-name"></span>
                </li>
            </ul>
            <ul class="defect-detail-list">
                <li>
                    <span class="defect-detail-lab">专业类型</span>
                    <span class="defect-detail-name"></span>
                </li>
                <li>
                    <span class="defect-detail-lab">结构属性</span>
                    <span class="defect-detail-name"></span>
                </li>
                <li>
                    <span class="defect-detail-lab">结构类别</span>
                    <span class="defect-detail-name"></span>
                </li>
                <li>
                    <span class="defect-detail-lab">构建类型</span>
                    <span class="defect-detail-name"></span>
                </li>
            </ul>
            <div class="defect-detail-status-wrapper">
                <div class="defect-detail-status top1">
                    <div class="count">轻</div>
                    <p class="name">缺陷等级</p>
                </div>
                <ul class="defect-detail-list">
                    <li>
                        <span class="defect-detail-lab">发现时间</span>
                        <span class="defect-detail-name"></span>
                    </li>
                    <li>
                        <span class="defect-detail-lab">恢复时间</span>
                        <span class="defect-detail-name"></span>
                    </li>
                    <li>
                        <span class="defect-detail-lab">缺陷类型</span>
                        <span class="defect-detail-name"></span>
                    </li>
                    <li>
                        <span class="defect-detail-lab">缺陷参数</span>
                        <span class="defect-detail-name"></span>
                    </li>
                    <li>
                        <span class="defect-detail-lab">其它描述</span>
                        <span class="defect-detail-name"></span>
                    </li>
                    <li>
                        <span class="defect-detail-lab">缺陷图片</span>
                        <img src="">
                        <img src="">
                        <img src="">
                    </li>
                </ul>
            </div>
        </div>
        <div class="defect-detail-footer">
            <el-button type="primary" @click="handleClose">关闭</el-button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, toRefs, getCurrentInstance, ref, watch } from 'vue'

const { proxy }: any = getCurrentInstance();
const props = defineProps({
    defectVisible: {
    type: Boolean,
    default: false
  },
  defectId: {
    type: Number,
    default: 0
  }
});

const state = reactive({
    filterName: '',
})

const {
    filterName,
} = toRefs(state);

const emits = defineEmits(['updateVisible'])

function handleClose() {
    emits('updateVisible')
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
.between {
  justify-content: space-between;
}
.defect-rightpanel-wrapper {
    position: absolute;
    right: 0px;
    top: 0px;
    width: 445px;
    height: 100%;
    overflow-y: auto;
    background-color: #fff;
    border-radius: 4px;
    box-shadow: 0px 3px 6px 0px rgba(0,0,0,0.16);
    z-index: 10;
}
.defect-detail-title {
    height: 40px;
    line-height: 40px;
    background: #4f7aff;
    border-radius: 4px 4px 0px 0px;
    text-align: center;
    font-size: 14px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #fff;
}
.defect-detail-wrapper {
    padding: 0 30px;
}
.defect-detail-status-wrapper {
    position: relative;
}
.defect-detail-list {
    padding: 10px 0;
    border-bottom: 1px solid #bfbfbf;
    li {
        display: flex;
        line-height: 24px;
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        color: #262626;
        margin-bottom: 10px;
        .defect-detail-lab {
            color: #8c8c8c;
            width: 83px;
        }
        img {
            width: 71px;
            height: 53px;
            margin-right: 10px;
        }
    }
}
.defect-detail-list:last-child {
    border: none;
}
.defect-detail-status {
    position: absolute;
    right: 0;
    top: 16px;
    width: 66px;
    border-radius: 4px;
    color: #fff;
    text-align: center;
    .count {
        height: 26px;
        line-height: 26px;
    }
    .name {
        line-height: 18px;
        border-radius: 4px;
        font-size: 12px;
    }
}
.top1 {
    background: #a0c469;
    .name {
        background-color: #63a103;
    }
}
.defect-detail-footer {
    text-align: center;
    padding-bottom: 20px;
}
</style>
