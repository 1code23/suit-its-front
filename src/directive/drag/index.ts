import type { Directive } from "vue";
interface ElType extends HTMLElement {
    parentNode: any;
}
export const drag: Directive = {
  mounted: function (el: ElType) {
    el.style.cursor = "move";
    el.style.position = "absolute";
    el.onmousedown = function (e) {
      const disX = e.clientX - el.offsetLeft;
      const disY = e.clientY - el.offsetTop;
      e.preventDefault()
      document.onmousemove = function (e) {
        const x = e.clientX - disX;
        const y = e.clientY - disY;
        el.style.left = x + "px";
        el.style.top = y + "px";
      };
      document.onmouseup = function () {
        document.onmousemove = document.onmouseup = null;
        e.preventDefault()
      };
    };
  }
};