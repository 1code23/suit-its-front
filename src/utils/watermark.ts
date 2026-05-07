import { WatermarkSettings } from '@/types'
import Html2canvas from 'html2canvas'
let oTemp:any = null
export function watermark(settings?: any, container?: any) {
  if (oTemp) return
  container = container || document.body
  // 默认设置
  const defaultSettings = {
    watermark_txt: 'text',
    watermark_x: 20, // 水印起始位置x轴坐标
    watermark_y: 20, // 水印起始位置Y轴坐标
    watermark_rows: 20, // 水印行数
    watermark_cols: 20, // 水印列数
    watermark_x_space: 180, // 水印x轴间隔 100
    watermark_y_space: 120, // 水印y轴间隔 50
    watermark_color: '#aaa', // 水印字体颜色
    watermark_alpha: 0.3, // 水印透明度
    watermark_fontsize: '15px', // 水印字体大小
    watermark_font: '微软雅黑', // 水印字体
    watermark_width: 240, // 水印宽度
    watermark_height: 80, // 水印长度
    watermark_angle: 15, // 水印倾斜度数
    offsetHeight: 50 // 默认偏移高度
  } as WatermarkSettings
  Object.assign(defaultSettings, settings)
  oTemp = document.createDocumentFragment()
  // 获取页面最大宽度
  const p_width = Math.max(container.scrollWidth, container.clientWidth)
  const cutWidth = p_width * 0.015
  const page_width = p_width - cutWidth
  // 获取页面最大高度+ 450
  const page_height =
    Math.max(container.scrollHeight, container.clientHeight) -
    defaultSettings.offsetHeight
  // 如果将水印列数设置为0，或水印列数设置过大，超过页面最大宽度，则重新计算水印列数和水印x轴间隔
  if (
    defaultSettings.watermark_cols === 0 ||
    Number(
      defaultSettings.watermark_x +
        defaultSettings.watermark_width * defaultSettings.watermark_cols +
        defaultSettings.watermark_x_space * (defaultSettings.watermark_cols - 1)
    ) > page_width
  ) {
    defaultSettings.watermark_cols = Number(
      (page_width -
        defaultSettings.watermark_x +
        defaultSettings.watermark_x_space) /
        (defaultSettings.watermark_width + defaultSettings.watermark_x_space)
    )
    defaultSettings.watermark_x_space = Number(
      (page_width -
        defaultSettings.watermark_x -
        defaultSettings.watermark_width * defaultSettings.watermark_cols) /
        (defaultSettings.watermark_cols - 1)
    )
  }
  // 如果将水印行数设置为0，或水印行数设置过大，超过页面最大长度，则重新计算水印行数和水印y轴间隔
  if (
    defaultSettings.watermark_rows === 0 ||
    Number(
      defaultSettings.watermark_y +
        defaultSettings.watermark_height * defaultSettings.watermark_rows +
        defaultSettings.watermark_y_space * (defaultSettings.watermark_rows - 1)
    ) > page_height
  ) {
    defaultSettings.watermark_rows = Number(
      (defaultSettings.watermark_y_space +
        page_height -
        defaultSettings.watermark_y) /
        (defaultSettings.watermark_height + defaultSettings.watermark_y_space)
    )
    defaultSettings.watermark_y_space = Number(
      (page_height -
        defaultSettings.watermark_y -
        defaultSettings.watermark_height * defaultSettings.watermark_rows) /
        (defaultSettings.watermark_rows - 1)
    )
  }
  let x
  let y
  for (let i = 0; i < defaultSettings.watermark_rows; i++) {
    y =
      defaultSettings.watermark_y +
      (defaultSettings.watermark_y_space + defaultSettings.watermark_height) * i
    for (let j = 0; j < defaultSettings.watermark_cols; j++) {
      x =
        defaultSettings.watermark_x +
        (defaultSettings.watermark_width + defaultSettings.watermark_x_space) *
          j
      const mask_div: any = document.createElement('div')
      mask_div.id = 'mask_div' + i + j
      mask_div.className = 'mask_div'
      mask_div.appendChild(
        document.createTextNode(defaultSettings.watermark_txt)
      )
      // 设置水印div倾斜显示
      mask_div.style.webkitTransform =
        'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      mask_div.style.MozTransform =
        'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      mask_div.style.msTransform =
        'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      mask_div.style.OTransform =
        'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      mask_div.style.transform =
        'rotate(-' + defaultSettings.watermark_angle + 'deg)'
      mask_div.style.visibility = ''
      mask_div.style.position = 'absolute'
      mask_div.style.left = x + 'px'
      mask_div.style.top = y + 'px'
      mask_div.style.overflow = 'hidden'
      mask_div.style.zIndex = '9999'
      mask_div.style.opacity = defaultSettings.watermark_alpha
      mask_div.style.fontSize = defaultSettings.watermark_fontsize
      mask_div.style.fontFamily = defaultSettings.watermark_font
      mask_div.style.color = defaultSettings.watermark_color
      mask_div.style.textAlign = 'center'
      mask_div.style.width = defaultSettings.watermark_width + 'px'
      mask_div.style.height = defaultSettings.watermark_height + 'px'
      mask_div.style.display = 'block'
      oTemp.appendChild(mask_div)
    }
  }
  const wrapper: any = document.createElement('div')
  wrapper.appendChild(oTemp)
  oTemp = null
  wrapper.style = `
     position:absolute;
     left:0;
     top:0;
     width:${page_width}px;
     height:${page_height}px;
     pointer-events:none;
     z-index:9999999999999;
  `
  container.appendChild(wrapper)
  return new Promise((resolve, reject) => {
    Html2canvas(wrapper, {
      backgroundColor: 'transparent',
      allowTaint: true,
      useCORS: true
    }).then((canvas: any) => {
      const watermarkImg = document.getElementById('watermark');
      if(watermarkImg) container.removeChild(watermarkImg) 
      const imgUri = canvas.toDataURL('image/png')
      const imgEle: any = document.createElement('img')
      imgEle.src = imgUri
      imgEle.id = 'watermark'
      imgEle.style = `
       position:absolute;
       left:0;
       top:0;
       width:${page_width}px;
       height:${page_height}px;
       pointer-events:none;
       z-index:9999999999999;
     `
      container.appendChild(imgEle)
      container.removeChild(wrapper)
      const remove = () => {
        container.removeChild(imgEle)
      }
      resolve({ container, remove, imgEle })
    })
  })
}

export function removeWatermark() {
  const container = document.body;
  const watermarkImg = document.getElementById('watermark');
  if(watermarkImg) container.removeChild(watermarkImg)
}
