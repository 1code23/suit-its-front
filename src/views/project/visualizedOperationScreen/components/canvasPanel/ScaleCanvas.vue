<script setup lang="ts">
import {watch, onMounted, defineProps, reactive, toRefs, toRef, nextTick} from 'vue'
// import arrowImg from './img/arrow.png'
const props = defineProps(['reset', 'mileageList', 'minScale', 'active', 'histogramData', 'isShowHistogram','markerDatas'])
const emit = defineEmits(['getContext', 'drawComplete'])
// active: 可能表示当前激活的里程，用于标识在画布上哪个里程数据是被特别关注或高亮显示的。
// isShowHistogram: 一个布尔值，用于控制是否在画布上显示柱状图。
// histogramData: 提供给直方图的数据集，当 isShowHistogram 为 true 时，这些数据会被用来绘制状态图。
// minScale: 设置画布的最小缩放比例，可能用于限制用户缩放画布的最小程度 每个大段之间分割多少个小段
// reset: 用于重置画布的参数，这里可能是通过 props.middleStyle 传递的样式或状态信息，用于控制画布的重置行为。
// mileageList: 包含里程的数据列表，可能用于在画布上绘制多个里程相关的图形或信息。
// console.log(props.reset,props,'canvas参数');
const DIRECTION = {
    "N": ["NW", "N", "L","K"],
    "S": ["S", "Y", "R", "Z"]
}
type Type = {
    context: any
}
let data = reactive<Type>({
    context: {}
})
const context = toRef(data.context)
let copyCanvasContext:any = {}
let mountResolve, mountPromise = new Promise(resolve => mountResolve = resolve)
onMounted(() => {
    if(props.mileageList.length){
        init()
    }
})
watch(() => props.reset, async (v) => {
    await mountPromise
    setTimeout(() => {
        resetCanvasWidth(v)
        if(props.histogramData.length){
            _drawHistogram()
        }
         markerLine() // 确保在显示或隐藏柱状图后绘制小线段
    }, 0)
})
watch(context, () => emit('getContext', context.value))
watch(() => props.mileageList, () => init())
watch(() => props.isShowHistogram, (v) => {
    if(v){
        _drawHistogram()
    }else{
        const {canvas} = copyCanvasContext
        const {ctx} = context
        // 恢复擦除的区域
        ctx.reset()
        ctx.drawImage(canvas, 0, 0)
         markerLine() // 确保在显示或隐藏柱状图后绘制小线段
    }
})
watch(() => props.markerDatas, (newVal) => {
    if (newVal && newVal.交通指示) {
        const { ctx } = context.value
        markerLine(ctx)
    }
    if(!props.markerDatas.交通指示){
        // console.log('没有交通指示数据');
        clearCanvas()
    }
})
const renderCanvasCopy = function () {
    const {ctx, canvas} = context.value
    const tempCanvas = document.createElement('canvas')
    const tempCtx = tempCanvas.getContext('2d')
    tempCanvas.width = canvas.width; tempCanvas.height = canvas.height
    _drawLine(tempCtx)
    _drawArrow(tempCtx)
    _drawText(tempCtx)
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(tempCanvas, 0, 0)
    copyCanvasContext = {
        ctx: tempCtx,
        canvas: tempCanvas
    }
}
const resetCanvasWidth = function (reset) {
    const pageDom = document.querySelector('.page')
    context.value.canvas.style.width = reset
    // 设置柱状图必须在这个延迟后
    setTimeout(async () => {
        init()
        await nextTick()
        emit('drawComplete')
    }, 400)
}
const getRandom = function (n: number, m: number): number {
    return Math.floor(Math.random() * (m - n + 1) + n)
}
const init = function () {
    const dom:any = document.querySelector('.bh-middle')
    const canvas:any = document.getElementById('mileageCanvas')
    canvas.style.width = `${dom.clientWidth}px`
    canvas.style.height = `${dom.clientHeight}px`
    canvas.width = dom.clientWidth
    canvas.height = dom.clientHeight

    const ctx = canvas.getContext("2d");
    // 前和后偏移
    const startOffset = 20
    context.value = {
        ctx, canvas,
        lineWidth: canvas.width - startOffset * 2,
        offset: startOffset,
        canvasWidth: canvas.width,
        mileagePointsY: [50, 98],
        minScale: props.minScale
    }
    context.value.mileagePoints = _drawLine()
    _drawArrow()
    _drawText()
    markerLine() // 在初始化时调用 markerLine 函数
    renderCanvasCopy()
    mountResolve()
}
const _drawHistogram = function () {
    const {ctx, mileagePoints, mileagePointsY} = context.value
    const [topMileageP, bottomMileageP] = mileagePoints
    const d = Math.ceil((topMileageP[1] - topMileageP[0]) / (props.minScale - 1))
    const histogramInfo = {
        width: d - 6,
        maxHeight: 40, // 40
        distance: d,
        list: [[], []] as any[]
    }
    const histogramData = props.histogramData
    let count = 0
    for (let i = 1; i < topMileageP.length; i++) {
        const pre_b = bottomMileageP[i - 1]
        const pre = topMileageP[i - 1]
        for (let j = 0; j < props.minScale - 1; j++) {
            // console.error(count)
            const height_num = histogramData[0][count] || 0
            const x = pre + 3 + j * d, y = mileagePointsY[0] - height_num
            const gradient = ctx.createLinearGradient(x + histogramInfo.width / 2, y, x + histogramInfo.width / 2, y + height_num);
            gradient.addColorStop(0, '#56BEFF');
            gradient.addColorStop(1, 'rgba(86,190,255,0)');
            ctx.fillStyle = gradient
            ctx.fillRect(x, y, histogramInfo.width, height_num)

            histogramInfo.list[0].push([x, y, histogramInfo.width, height_num])

            const height_num_b = histogramData[1][count] || 0

            const x_b = pre_b + 4 + j * d, y_b = mileagePointsY[1] + 4
            const gradient_b = ctx.createLinearGradient(x_b + histogramInfo.width / 2, y_b + height_num_b, x_b + histogramInfo.width / 2, y_b);
            gradient_b.addColorStop(0, '#56BEFF');
            gradient_b.addColorStop(1, 'rgba(86,190,255,0)');
            ctx.fillStyle = gradient_b
            ctx.fillRect(x_b - 2, y_b, histogramInfo.width - 2, height_num_b)

            histogramInfo.list[1].push([x_b - 2, y_b, histogramInfo.width - 2, height_num_b])

            count++
        }
    }
    context.value.histogramInfo = histogramInfo
}
const _drawText = function (ctx:any = false) {
    const {ctx: canvasContext, mileagePoints: points} = context.value
    if(!ctx){
        ctx = canvasContext
    }
    ctx.textAlign = "center";
    for (let i = 1; i < points[0].length - 1; i++) {
        let curr = points[0][i]
        if(props.mileageList[i - 1] === props.active){
            ctx.fillStyle = "#fff";
            ctx.font = "normal 20px canvasFontBold";
        }else{
            ctx.fillStyle = "#3D3D3D"; // 相应的里程文本标签颜色#82C0F9
            ctx.font = "normal 16px canvasFont";
        }
        ctx.fillText(props.mileageList[i - 1], curr, 84)
    }
}
const _drawLine = function (ctx:any =null){

    const {offset:startOffset, canvas, ctx: canvasContext, mileagePointsY} = context.value
    if(!ctx){
        ctx = canvasContext
    }
// 对于每一条主线条（point 和 pointBottom），该方法会计算出小段的宽度 d，公式为 (curr - pre) / (props.minScale - 1)，其中 curr 和 pre 分别是当前点和前一个点的X坐标。
// 然后，该方法会在每一段之间绘制更细小的垂直线条，这些线条的宽度为 1.5 和 2.5，长度为 6。
// 这些垂直线条的绘制目的是为了将每一段进一步划分成更小的子段，增加线条的细节。
    
    const point = drawLine({ctx, canvas, offset: startOffset, len: props.mileageList.length + 1, y: 30, lineLength: 12 })
    const pointBottom = drawLine({ctx, canvas, offset: startOffset, len: props.mileageList.length + 1, y: 134, lineLength: 12 })
    // const pointMinScale = []
    ctx.beginPath();  //开始一个新的路径。
    ctx.strokeStyle = "#454e55";//设置绘制路径的线条颜色为#4a7ebe
    ctx.lineWidth = 13;//设置线条的宽度为1像素。
    ctx.moveTo(startOffset, 54); // Move the pen to (30, 50) //绘图的起点移动到(startOffset, 54)的位置，startOffset是一个偏移量，用于在画布的左侧留出一些空白。
    ctx.lineTo(canvas.width - startOffset+3, 54); // Draw a line to (150, 100) //从当前起点(startOffset, 54)到(canvas.width - startOffset, 54)绘制一条直线。这条直线的宽度为1像素，从画布的左侧偏移量位置开始，直到画布右侧的对应偏移量位置结束。

    ctx.moveTo(startOffset, 100); // Move the pen to (30, 50) //将绘图的起点移动到(startOffset, 100)的位置。
    ctx.lineTo(canvas.width - startOffset+3, 100); // Draw a line to (150, 100) //从(startOffset, 100)到(canvas.width - startOffset, 100)绘制一条直线。这条直线的宽度也是1像素，从画布的左侧偏移量位置开始，直到画布右侧的对应偏移量位置结束。
    ctx.stroke()//绘制路径，即在画布上画出上述定义的两条直线。

    ctx.beginPath();
    ctx.strokeStyle = "#4a7ebe";//小刻度线
    ctx.lineWidth = 1.5;
     // 绘制上方小段刻度线和文本
    for (let i = 1; i < point.length; i++) {
        let pre = point[i - 1]
        let curr = point[i]
        const d = Math.ceil((curr - pre) / (props.minScale - 1)) // 小段宽度
        for (let j = 1; j < props.minScale; j++) {
            let x = pre + d * j
            if(x > curr){
                break
            }
            // 绘制小段刻度线
            ctx.moveTo(x + 0.5, 54);
            ctx.lineTo(x + 0.5, 54 - 6);

             // 绘制小段文本标签
            
            ctx.font = "normal 12px canvasFont"; // 设置字体样式
            ctx.fillStyle = "#82C0F9"; // 设置文本颜色
            ctx.textAlign = "center"; // 设置文本对齐方式
            // ctx.fillText(`${getRandom(0, 100)}`, x, 66); // 填充文本
          
          
        }
    }
    for (let i = 1; i < pointBottom.length; i++) {
        let pre = pointBottom[i - 1]
        let curr = pointBottom[i]
        const d = Math.ceil((curr - pre) / (props.minScale - 1)) // 小段宽度
        for (let j = 1; j < props.minScale; j++) {
            let x = pre + d * j
            if(x > curr){
                break
            }
            ctx.moveTo(x + 0.5, 106);
            ctx.lineTo(x + 0.5, 106 - 6);
        }
    }
    // ctx.stroke();

// // y可以改变线距离顶部的距离，lineLength可以改变线的高度。lineWidth可以改变线的宽度。 props.mileageList.length,'一共分多少个大度'
// // 上方线的中间大刻度标记线
//     ctx.beginPath(); // Start a new path
//     ctx.strokeStyle = "black";//#aadafc
//     ctx.lineWidth = 1.2;
//     drawLine({ctx, canvas, offset: startOffset, len: props.mileageList.length + 1, y: 56, lineLength: 12 })
//     ctx.stroke();
// // 上方线的开始和结束标记线
//     ctx.beginPath(); // Start a new path
//     ctx.strokeStyle = "#5EB3FF";
//     ctx.lineWidth = 2.5;
//     drawLine({ctx, canvas, offset: startOffset, len: 2, y: 60, lineLength: 20 })
//     ctx.stroke();
// // console.log(props.mileageList.length,'一共分多少个大段');
// //下方线的中间大刻度标记线
//     ctx.beginPath(); // Start a new path
//     ctx.strokeStyle = "black";//#aadafc
//     ctx.lineWidth = 1.2;
//     drawLine({ctx, canvas, offset: startOffset, len: props.mileageList.length + 1, y: 111, lineLength: 12 })
//     ctx.stroke();
// // 下方线的开始和结束标记线
//     ctx.beginPath(); // Start a new path
//     ctx.strokeStyle = "#5EB3FF";
//     ctx.lineWidth = 2.5;
//     drawLine({ctx, canvas, offset: startOffset, len: 2, y: 112, lineLength: 20 })
//     ctx.stroke();
    return [ point, pointBottom ]
}
let arrowImage;
const _drawArrow = function (ctx:any = false){
    const {offset, canvas, ctx: canvasContext, lineWidth} = context.value
    if(!ctx){
        ctx = canvasContext
    }
    // const imgUrl = arrowImg
    const imgUrl = ''
    const img = new Image(28, 16)
    img.src = imgUrl
    img.onload = () => {
        arrowImage = img
        // 上
        ctx.drawImage(arrowImage, offset + 4, 8);
        ctx.drawImage(arrowImage, lineWidth - offset + 6, 8);
        // 下
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2)
        ctx.rotate(180 * Math.PI / 180)
        ctx.translate(-(canvas.width / 2), -(canvas.height / 2))
        ctx.drawImage(arrowImage, offset + 4, 8);
        ctx.drawImage(arrowImage, lineWidth - offset + 6, 8);
        ctx.restore()
    }
}
const drawLine = function({ canvas, ctx, len, y = 50, lineLength = 10, offset = 0 }) {
    const d = (canvas.width - offset * 2) / (len - 1)
    const result:any[] = []
    for (let i = 0; i < len; i++) {
        let d_i = Math.ceil(Number(((i) * d).toFixed(2)))
        ctx.moveTo(d_i + offset, y);
        ctx.lineTo(d_i + offset, y - lineLength);
        result.push(d_i + offset)
    }
    // console.log( canvas, ctx, len, y, lineLength, offset,'坐标',props.markerDatas.交通指示);
    return result
}
const markerLine = function (ctx: any = null) {
   setTimeout(() => {
     const { offset: startOffset, canvas, ctx: canvasContext } = context.value
    // 为props.markerDatas.交通指示中的每个坐标绘制小线段
    // console.log(props.markerDatas,'选择数据变化了');
    canvasContext.clearRect(0, 0, canvas.width, canvas.height);
    _drawLine()
    _drawText()
    if (props.markerDatas && props.markerDatas.交通指示) {
        props.markerDatas.交通指示.forEach((marker) => {
            // 检查 marker.leftOffset 是否存在且是字符串
            if (marker.leftOffset && typeof marker.leftOffset === 'string') {
                const x = parseFloat(marker.leftOffset.replace('px', '')) + startOffset; // 假设marker.x和marker.y是相对于画布左上角的坐标
                // 修复方向判断：只检查K前面的方向前缀
                const directionPrefix = marker.mileage.match(/^([A-Z]+)(?=K)/)?.[0] || '';
                const isNorth = !directionPrefix || DIRECTION.N.includes(directionPrefix);
                const y = isNorth ? 40 : 105;
                ctx.beginPath();
                ctx.strokeStyle = "#454e55"; // 设置小线段的颜色为红色
                ctx.lineWidth = 4; // 设置小线段的宽度为2像素
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + 10); // 假设小线段长度为10像素
                ctx.stroke();
            } else {
                console.error('marker.leftOffset is undefined or not a string:', marker);
            }
        });
    }
   }, 100);
}
const clearCanvas= function () {
    const {ctx, canvas} = context.value
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    _drawLine()
    _drawText()
}

</script>

<template>
    <canvas id="mileageCanvas"></canvas>
</template>

<style scoped lang="scss">
#mileageCanvas{
    position: absolute;
    left: 0;
    top: 0;
    transition: all .3s;
    z-index: 10;
}
</style>