<template>
    <div class="imgShow-container" v-show="img.value">
        <div class="imgpos">
            <div class="vicp-close" @click="off">
                <i class="vicp-icon4"></i>
            </div>
            <img :src="img.imgUrl" alt="" style="max-width: 1400px;max-height: 692px;">
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
    const props = defineProps({
        imgUrl: {
            required: true,
            type: String,
            default: ''
        },
        value: {
            type: Boolean,
            default: true
        }
    })
    
    const img = computed(() => {
        return {
            imgUrl: props.imgUrl,
            value: props.value
        }
    })
    //
    const emit = defineEmits(['close'])
    function off() {
        emit('close')
    }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
    .imgShow-container {
        position: fixed;
        display: block;
        -webkit-box-sizing: border-box;
        box-sizing: border-box;
        z-index: 10000;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.65);
        -webkit-tap-highlight-color: transparent;
        -moz-tap-highlight-color: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        .imgpos {
           position: relative;
            .vicp-close {
                position: absolute;
                right: -30px;
                top: -30px;
                .vicp-icon4 {
                    position: relative;
                    display: block;
                    width: 30px;
                    height: 30px;
                    cursor: pointer;
                    -webkit-transition: -webkit-transform 0.18s;
                    transition: -webkit-transform 0.18s;
                    transition: transform 0.18s;
                    transition: transform 0.18s, -webkit-transform 0.18s;
                    -webkit-transform: rotate(0);
                    -ms-transform: rotate(0);
                    transform: rotate(0);
                }
                .vicp-icon4::after, .vicp-icon4::before {
                    -webkit-box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
                    box-shadow: 0 1px 3px 0 var(--box-shadow-primary);
                    content: '';
                    position: absolute;
                    top: 12px;
                    left: 4px;
                    width: 20px;
                    height: 3px;
                    -webkit-transform: rotate(45deg);
                    -ms-transform: rotate(45deg);
                    transform: rotate(45deg);
                    background-color: var(--el-bg-color);
                }          
                .vicp-icon4::after {
                    -webkit-transform: rotate(-45deg);
                    -ms-transform: rotate(-45deg);
                    transform: rotate(-45deg);
                }
                .vicp-icon4:hover {
                    -webkit-transform: rotate(90deg);
                    -ms-transform: rotate(90deg);
                    transform: rotate(90deg);
                }
            }
            img {
                max-width: 1500px;
                // width: 1368px;
                // height: 708px;
            }
        }
    }
</style>