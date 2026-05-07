/* eslint-disable @typescript-eslint/ban-ts-comment */
import html2canvas from 'html2canvas';
import JsPDF from 'jspdf';

export class PdfFromHtmlService {

  constructor() { }
    // @ts-ignore
  async getPdfFromHtml({ele, name}) {
    const eleW = ele.offsetWidth; // 获取容器的宽
    const eleH = ele.scrollHeight; // 获取容器的高
    const eleOffsetTop = ele.offsetTop; // 获取该容器到文档顶部的距离
    const eleOffsetLeft = ele.offsetLeft; // 获得该容器到文档最左的距离
    const canvas = document.createElement('canvas');
    let abs = 0;
    const win_in = document.documentElement.clientWidth || document.body.clientWidth; // 获取当前可视串口的宽度（不包含滚动条）
    const win_out = window.innerWidth; // 获取当前窗口的宽度（包含滚动条）
    if (win_out > win_in) {
      abs = (win_out - win_in) / 2; // 获得滚动条宽度的一半
    }
    canvas.width = eleW * 2; // 将画布宽&&高放大两倍
    canvas.height = eleH * 2;
    const context = canvas.getContext('2d');
        // @ts-ignore
    context.scale(2, 2); // 增加图片清晰度
        // @ts-ignore
    context.translate(-eleOffsetLeft - abs, -eleOffsetTop);
    const options = {
      dpi: 300,
      useCORS: true,
    };

    html2canvas(ele, options).then(canvasEl => {
      this.pagedExport(name, canvasEl);
    });
  }

    // @ts-ignore
  nonePagedExport(name, canvas) {
    const contentWidth = canvas.width / 2;
    const contentHeight = canvas.height / 2;
    const imgWidth = 595.28;
    const imgHeight = (595.28 / contentWidth) * contentHeight;
    const pageData = canvas.toDataURL('image/jpeg', 1.0);
        // @ts-ignore
    const pdf = new JsPDF('', 'pt', [imgWidth, imgHeight]);
    pdf.addImage(pageData, 'JPEG', 5, 0, imgWidth, imgHeight);
    pdf.save(name + '.pdf');
  }
    // @ts-ignore
  pagedExport(name, canvas) {
    const contentWidth = canvas.width;
    const contentHeight = canvas.height;
    // 一页pdf显示html页面生成的canvas高度
    const pageHeight = (contentWidth / 592.28) * 841.89; // 这样写的目的在于保持宽高比例一直
    let leftHeight = contentHeight;
    let position = 0;
    // a4纸的尺寸[595.28,841.89]，单位像素，html页面生成的canvas在pdf中的图片的宽高
    const imgWidth = 595.28;
    const imgHeight = (595.28 / contentWidth) * contentHeight;
    const pageData = canvas.toDataURL('image/jpeg', 1.0);
    const pdf = new JsPDF('p', 'pt', 'a4');
    // 有两个高度需要区分，一个是html页面的实际高度，和生成pdf的页面高度(841.89)
    // 当内容未超过pdf一页显示的范围，无需分页
    if (leftHeight < pageHeight) {
      // 在pdf.addImage(pageData,'JPEG'，左，上，宽度，高度)设置在pdf中显示；
      pdf.addImage(pageData, 'JPEG', 0, 0, imgWidth, imgHeight);
    } else {
      // 分页
      while (leftHeight > 0) {
        pdf.addImage(pageData, 'JPEG', 5, position, imgWidth, imgHeight);
        leftHeight -= pageHeight;
        position -= 841.89;
        if (leftHeight > 0) {
          pdf.addPage();
        }
      }
    }
    pdf.save(name + '.pdf');
  }

    // @ts-ignore
  getBase64(url) {
    return new Promise((resolve, reject) => {
      if (this.isBase64(url)) {
        resolve(url);
      } else {
        const Img = new Image();
        let dataURL = '';
        Img.setAttribute('crossOrigin', 'Anonymous');
        Img.src = url + '?v=' + Math.random();
        Img.onload = function() {
          // 要先确保图片完整获取到，这是个异步事件
          const canvas = document.createElement('canvas'); // 创建canvas元素
          const width = Img.width; // 确保canvas的尺寸和图片一样
          const height = Img.height;
          canvas.width = width;
          canvas.height = height;
              // @ts-ignore
          canvas.getContext('2d').drawImage(Img, 0, 0, width, height); // 将图片绘制到canvas中
          dataURL = canvas.toDataURL('image/jpeg'); // 转换图片为dataURL
          resolve(dataURL);
        };
      }
    });
  }
    // @ts-ignore
  isBase64(str) {
    if (str.indexOf('data:image/jpeg;base64,') !== -1) {
      return true;
    } else {
      return false;
    }
  }
}
