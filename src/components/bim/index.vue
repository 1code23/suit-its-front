<template>
  <div class="glContainer" id="glContainer"></div>
</template>
<script lang="ts">
export default {
  name: 'BIMViewer'
}
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs, watch, onBeforeUnmount, onUnmounted } from 'vue'
import { getScenesUnionId } from '@/utils'
import useStore from '@/store';
import amis from '@/assets/img/cesium/aims.png';

const { bim, app } = useStore();

const props = defineProps({
  sceneList: {
    type: Array,
    default: () => []
  },
  rightPx: {
    type: Number,
    default: 20
  },
  disableAnimation: {
    type: Boolean,
    default: false
  },
  isLoad: {
    type: Boolean,
    default: true
  }
})

const state = reactive({
  viewer: {} as any
})

const {
  viewer,
} = toRefs(state)

  onMounted(() => {
    // destoryViewer();
  })

  // 监听改变
  watch(
    () => app.sidebarStatus,
    (newVal) => {
      const BimrunViewer = document.getElementById('BimrunViewer');
      if (BimrunViewer) {
        BimrunViewer.style.width = '100%'
        BimrunViewer.style.height = '100%'
      }
    },
    {
      deep: true,
      immediate: true
    }
  )

  const BIMRUN = (window as any).BIMRUN;
  const JY = (window as any).JY;
  const THREE = (window as any).THREE;
  const Viewer = (window as any).Viewer;

  // 监听场景数组改变
  watch(
    () => props.sceneList,
    (val: any[]) => {
      // 判断是否存在bimrun viewer,如果存在读取canvas
      setTimeout(() => {
        if(JSON.stringify(state.viewer) === '{}') {
          setTimeout(() => {
            const element = document.getElementById('glContainer');
            BIMRUN.parameter.useNativeBox = false // 兼容模型 以后可能删除
            BIMRUN.parameter.renderClipCap = false
            state.viewer = new Viewer({ 
              container: element,
              maxExtentSize: 1048576*8
            })
            // BIMRUN右上角的控制方向工具
            state.viewer.createCube(element, {
              alignH: 'right',
              top: 20,
              right: props.rightPx,
              pickedColor: 0x1b8eff,  // 修改工具栏鼠标移上去的颜色
              home: 'data:image/png;base64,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',
              cubeBlank: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAABYElEQVR4nO3SARFAABREwc9oQUlFKKkHI8e+bXA3b9mv952wtn/4cxaA6LhnVv0EXQHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwG3//OPWb0DNzAfPRQZWBZq31wAAAABJRU5ErkJggg==',
              cubeFront: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADpklEQVR4nO3cz0sUYRzH8e+EiWaIUEjSJoVBdCixU0Yg0UEI9uKh6FZBHaUfUJeO4cGDG/4FHTqIgYc8hHWIuniU6iAEEYiXwi5BdejwxDPDsi6y7jS76szz/rygQ7rMTs57vrM7uU90dMY5E6wO/w9fv6cAiEoVs330HwKdAoBTAHAKAE4BwCkAOAUApwDgFACcAoBTAHAKAE4BwCkAOAUApwDgFACcAoBTAHAKAE4BwCkAOAUApwDgFACcAoBTAHAKAE4BwCkAOAUApwDgFACcAoBTAHAKAE4BwCkAuGADeLbq4j+t+v7H7OaS2defYS6n2JGDfWgrf8AevTd7sxrFm+3tdDYxFGV+imRbyfZmy61tK4+CmwDffrv4gFVNLkb2ei3b2bvwpX5b08tRHFhIggvgzKHkTN3s1kL03yP80w8Xx7NZ5bKz/u4d2Ok9FORrAD+m74zWf+36y/Rnr3/c7Vf1B99HNToQ1vi3kF8EPjjnbGSw9vf1DbO5z82nwK+/Lr7u+8dXPRkP79pfFWwAPfsjmxpLDnjpsNmLa84mh9MdxPLJWigPLzm7cTrMg+/Fy8XnfbXw+++cza8U6yD46bM4kYMd2YZWCxcFQFeIG0EzY5HNjOVgRwKkCQCnAOCC+7+A3VZ6WntC/5Yx7VvNvNAEgCvcBGj3PYGrIy5+kUmlS0ADsx+cTb9NwijCTZ2sdAmAK/QEyDq+ywtmK2s7skuFowkApwDgFACcAoAr9ItAfz9gfiUHO1JgmgBwCgBO9wHgNAHgFACcAoBTAHC6DwCnCQCnAOB0HwBOEwBOAcDpl0Ib8L/fPzmcy11rK00AOAXQAr+aSNHhA+jryv6hkI8bKR6Uc7gA/JJxm98C9nVlO4v9KmJTy/XxlA62une7L9gXgeef1y/0VJP+oPmVRh8vNZoQW78+cCDLnu6tYCfAhWPNz2z/ka/xwcbfP9WX/vn8toq4jFywAZzt3/77fum3ubKLVxNr5EhP+uerrkhWNMFeAno7k1vFF0vJaN56djY/W0/0Nn+MD+nK8cj6u4v5CeNgA/ALO04Mtb6d9bvNHlHsj5YXLoD6BaO4n+tvF/x9ADoFAKcA4BQAnAKAUwBwCgBOAcApADgFAKcA4BQAnAKAUwBwCgBOAcApADgFAKcA4BQAnAKAUwBwCgBOAcApADgFAKcA4BQAnAKAUwBwCgBOAcApADgFAKcA4BQAnAKAUwBwCgAuXiewVKH/GKDM7B/gwK9tPHXZ1AAAAABJRU5ErkJggg==',
              cubeBack: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADlklEQVR4nO3dP0iUcRzH8e8TGpSXkxXpcRBRY2bUENnQUEPgckO01tKUVINTc0NDgk0tuTkU3OJUDSIEbh1mEEERyJFQBhJagsMTj1bno3d1Ps+j5/c+79fkv0ef557383v+ePdc0PMwDA2y2qIFr9whAEX5YbM96g+COgIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxLV5XPyR6dAeTAR/P3990+zQvmz/xkDJrDy79nFfwWy82Nh0U3Ohzf0wKx4LGvjp5nMZwG61tBLa/algNZxcMbTLhd0fAbuADD37UB01bpQCezG7+2/D3BIjwOnHzZ+HT99Du/c8vsWfOsgIIONROb6kIwNh5scl24EAMjDzLbSn5erWHh00chC4g7b7LOB/Rt/Gf+DWmWjf7yMARoCUam39Ho7+/yCAlCYq8enXtn4/CCCF6Lx/bKa6tee7zM4f8bUMBJDCm3mzynx1+ivHzTra/Qz/RgDpvF+IT36p4O/9twgghcnZ+NZ+ssvZAhBAOi/fVSePjv69Df9GAMlFl37XO9vjcjEIIKnFlfiEhU6f779JAAnNLcWn6+7wM+/rEUBCG0eAA+1+5n09/h2ckdze5s9DEowACVUW49Md3u/vDMAIAC53AYO9gQ32NnceFpbjW7yHJ3/UwgiQ0MKyz9O+jQhAHAGIIwBxBCCOAMS5OA3cyjN0d47PCz8bMQKIIwBxBCDOxTFAo6/N30l3J+MvCPGKEUAcAYgjAHEEII4AxHGTqN9KH+v/f390OqhxJbI1rgS2bABffpq9+rx5pQ6O11txrbFCt8plANGrcspf41+rvWI1V+pWuAogWvEXngSs2Ay5CuBoZ2BDF+N3Cc1S9Lvzufq/MNfu6/YvjXC3C7h2IrCxmfiNGeqJXrF7vXfzcUD9O3jpjSzuAoiefj10Llzd51/tC60/X/1ef3dQ4+nZ7C7+xeVBYLQFF28bKzcDXAgSRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxK3eJzA/rP4wiDKzX+pGkS1NHQf9AAAAAElFTkSuQmCC',
              cubeLeft: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAEJElEQVR4nO3cT0jTYRzH8c8TFpQgQRJZYyARISRhRCUZQpFCYAejPwRBCXVLqlOH8NSpg0ZdKsg6ptAOeRDtEJbRoWJQkXQIQSZCGURgHTo88f1NY5tjmDrbs8/nBcLcVrP93j7P8/vT3JZu7yG0KuwfnrqsABjFeoBV7G8COwVATgGQUwDkFAA5BUBOAZBTAOQUADkFQE4BkFMA5BQAOQVATgGQUwDkFAA5BUBOAZBTAOQUADkFQE4BkFMA5BQAOQVATgGQUwDkFAA5BUBOAZBTAOQUADkFQE4BkFMA5BQAOQVALugA3n/zmPmtjzlcimADGP/hcX7Q4dSAi27L4lSE+L69mvI43uei2ykAB3odbrV5tG91K/L6V0ayg+tuXpnXLYYgA5j6Of++zgGH0QaPq3scNq4t7uv3J7M3eHdzcV+vmIKcAuw3/UWHR0M8+37bMEcfA4nPmhIWKtg1QG2Vw6M2jwuN2fenptOjgQ3TX379r58uHEHvBVSudujaC/S2e8Sqsx+z0WDXXeDhmPYUCimL4wAtcYcnxzBvNDDXhhwO9TkMTyiCfIJbBOZuSNv4xhZ+Nhrsq/Hoeu6iqWCO3e5IuGjNcHG3//tnJMAAbENmSl3Kftw27v6THvc/AjeeZT83OQF0TCiETGV5KNjWBp07HQbPeByum/94FELCoS2R3mNgXiMEeRxgoeo3ODxoBYbrPG6/cdGGz2TfJydctIA8Xe/RVpveu2BCcTLIhvqB9vx7C5hdI9h0YUcUzw1xjQplPQLkmlsfvJxC3hHBPB2zr/QocKLBoykGNG0u/tHF/4UqAMyuD1riiL5iNws/144l9CfTt20t0Rz32L7eviufaYIugEJsI9sIkE/myJDLjjiGOkIogAy2YBxv9BiZBO68zT6WUIgdcbS1xZFtwI5qj5p1wKbKMBaUCiCHbbTaKuBsXfq086fvC4vBHr8XPafwcYpSowAKaKxxaKxJx2AXnSS/AqOp+aeDQ6ZrAhfIRgY7DZ3v4o98B5vM9dbS35XUCLAMbO0wc9Dj3XT6YpUP0w6vJ4GqNaX/syuAZWK7lzZdILpgZe7vLP2pQlMAOQVATgGQC34NsLQrfXQ9QPAB5F4gIv9GUwA5BUAu+CnAztkvVjkd0l2s4ANYyv/LmzvXz0xTADkFQE4BkFMA5BQAOQVATgGQUwDkFAA5BUBOAZBTAOSorwrO/Zg5RtQB2GcGsNMUQC64EaAUhu1ymjqCC6AUhu1ymjo0BZBTAOQUADkFQE4BkFMA5BQAOQVATgGQUwDkFAA5BUBOAZBTAOQUADkFQE4BkFMA5BQAOQVATgGQUwDkFAA5BUBOAZBTAOQUADkFQE4BkFMA5BQAOQVATgGQUwDkFAA5BUBOAZBTAOQUALnocwJjPexvAykAfwBa+eBncWBS6gAAAABJRU5ErkJggg==',
              cubeRight: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADxUlEQVR4nO3dO2gUURiG4f9ILESxiQiSJSBikUJCRJCAIl4Sq1isoJYSQRsNxsJCxEosLBKJNhYGSy+4hSm8gRIQ7FxEMJUEwlZeGkEtLEb+SSSZ3Y0bks1mZr73qdyAySTz6plz5swmdIxEkUFWm3/jlWECUFQYNVun/kNQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxLVl+dsfKCVfTxTX6kiyK9MBlGdScBAZxxAgjgDEZXoIWK6xD615f+yh7tCSr7MSkgHcfNOaEzPU3ZIvsyIMAeIIQJzkEFDt/bnl/b3dd5Ovl/t51hIBmNnWDen6PK3EECCOAMQRgDgCEEcA4ghAHAGIIwBxBCCOAMQRgLhMBPByhl9wvloyEcBgKcQ7gEufI/v5hxiaKfV3A/2km4V4B3B5JlhPp9mFPZH1d6Z/u1UWpD6At5Xkaw9hcC4ErFzqh4B9Bat7snkmoDlSH0BxR4if+BkvRg3/1ftu3y+/W3Vk+ZCZaaCP+Y1C8N2+vk3r/hQXi0uVuXWAhSEs5uqLYIcfBmYNS5DZhaBGs4DKN7OhiWCnJgLrCP+Rq5XAywdrT3Q8aygFuzQZ2fQPQqiWqwD8USzfmn2ip/ZEPyoH2z8e4usDzAsdI1FUGc7mT6RwK/m6cnH+zx+/R3ZlMqzpdHHh8aRRYTTHN4N2tc9eLI4NRFbYkoIDSqnc3w30dYSnx83O9qbgYFJI4skgf2Ln2l6zvs7IbrxbfFjw9YWd7c28RuDx8FTp3RbswUBk9z7Vf0T86y+zsSNm2zfr3GiS2xCycX2IZwuPT9ZeG/jagc8UZu9AapDdEeT/G/i1Qb0poy8gqUwXpbeE+bXByIEQzxSq+XKyLx7lfSmZPYFzM4V6Q4IvHp1/HXJ9h5EA5vwbEvq6kh9/NWV25pnlNgICWMCHhDuHopo1A582HntiubyXQABVfJbgawbXjyZPts8QbpdTcIBNRgCLON2VvDj02YJfMOZNpheCVvtmi18cbipG9nzacnnyjTeJasw3nvTneAcyQ4A4AhBHAOIIQBwBiCMAcQQgjgDEEYA4AhBHAOIIQBwBiCMAcQQgjgDEEYA4AhBHAOIIQBwBiCMAcQQgjgDEEYA4AhBHAOIIQBwBiCMAcQQgjgDEEYA4AhBHAOIIQBwBiCMAcQQgLn6fQP/tURBkZn8BTFrCmyctUh0AAAAASUVORK5CYII=',
              cubeUp: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAB0UlEQVR4nO3csU3DUBRA0R+UhgVoiNiBCbIDI9BQwyAJc1DQ0NGxANkhYg8jKBDQQBEB4dzTWYq+bOvqyZK/MzteTdMIa/5y4U+XBSBarMc40G+CrgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuLl0+ffbaZzfzt6OT0/GuDv71VP6dU0AXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsBRbwM/22zHWFzvbr3HizGODne33k9oAuAKAFcAOPoZoB1BTQBeAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4vdgUevUwjZvN7Bu//MrHNXb9Ych7+7LhtAmAKwBcAeD24hlgtZyN1fIPnMg/1ATAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAO71r2IXa/02oMYYzyDKGV4LYOPTAAAAAElFTkSuQmCC',
              cubeDown: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADD0lEQVR4nO3dL2hVURzA8d+RGUSwKIL4GIhZZBZZkGERDJaBzqDBBW0PNJjEYDC+iU3DEEwqrCzI/BPEMC0uGJZEGIIgWAQxGK783hiy3QfbnGzvvu/3kzZuuXv3yznnnnu3lcOdqgphDeUP/uW6ARC1piJ20T8EOgOAMwA4A4AzADgDgDMAOAOAMwA4A4AzADgDgDMAOAOAMwA4A4AzADgDgDMAOAOAMwA4A4AzADgDgDMAOAOAMwA4A4AzADgDgDMAOAOAMwA4A4AzADgDgDMAOAOAMwA4A4AzALgh+gfQurf6++eXqzi2v+zU6Ww7RwA4A4AzADgDgDMAOAOAMwA4A4AzADgDgDMAOAOAMwA4A4BrbAA33lTx8bv/9HSrGhnAzKcqni6UOPu4xIslI9iKxgXw+UcV7dm/L2xMzpR4tGgE/6pRAfz8XUX7Vf1tnVtzpTsl5HFtTqMC2Lu7xN2xKloH6sdySrg4W7ojhDaucVNAvq/3eqKKCyP1C72wFHFqusT8VyPYqEYuAnMk6IyVuH+u94U+/6TEnffbflqN1Oh9gPGjJd5OVjEyXD/2cD7iylw4Jayj8RtBR/aVmB2PuHm6fqFfLjolrGdgdgLbx0s8m+i9QFyZErxLqBuoreDRQ8sLxKuj9WM5JeRdgruHqw3cs4BcIN4+Gd3RYK28S8jdw9xJ1LKBfRiUo8GHa9HzdjF3EnOB+O3XjpxaXxnop4EH90T3dnF6vPcC8cSDHTmtvoJ4HHxmeHk0WLs26DVN0GDeB8jRYGVtkHcKuYmU0wQd7tfD86K/u5RfefHDN4JkAHAGAGcAcAYAZwBwjbgNzPf98pWv7ZDPCv6H3ILOXch+5wgAZwBwBgDXiDVAzqWdsT44kU1pxlazIwCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAXPcvhbam6B8DVET8AesqhXLyyWChAAAAAElFTkSuQmCC',
              selectedFront: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAEN0lEQVR4nO2cTUhUURTHzw2NrLBCUoShMGsjVJQuEheWEZJQCxdRGwmicCVIYBtpERHRIkFatYqWBUFBHyIERSQUtaiQIsw+JFERLbSiFjfOm8aZl2Mzvplk7v3/fztn3n3zZu7Pc887771jrLVWCCxF+sVjPRQAkZFOkWXoPwI6FAAcCgAOBQCHAoBDAcChAOBQAHAoADgUABwKAA4FAIcCgEMBwKEA4FAAcCgAOBQAHAoADgUAhwKAQwHAoQDgUABwKAA4FAAcCgAOBQCHAoBDAcChAOBQAHAoADgUABwKAA4FAIcCgEMBwPFWgEM7rXQ15d4CccdGkbPN/rZSLCqAY8grsTKRrgYrrdXmz26tXLhvIn/EuUYrW8uMtFSJnH9i5drz6PsqRLyLAO11qZMv0rHdyL6aaPvSCKKTr5SXiFxsNEFk8QnvBOjuMzIwGp6kS0120RJo6D/215gbQ4wATtDZb2T8e/JIVxUbOb3LBstDNuh2vXttMC7By0krHbf8mnzxVYCRSZFTD8OvVa0xcmZ3duFbt9PtEwx/sXL8tn+TLz6fBfQPilwZTE64RoR7w5nH6RrfUJn8W8cduWkCqXzEibMATcZKi6OPn/1l5dFnkW3rRbZlcUrX91GkeUN8CRiattJeF+1zNR8pdJwQYE9M5rLxKOhEtlZHG1tfaaS+MosN09DdF/mQlwxWAsFxIgK8nZagoOMeXALygo+nX4UClwBwvLsWsNSkloanfpjg9NMlKECO6PWBBFot7B90a7lyToDeg1a2rM3f/jTBRM4xnBNAJz+XmsB80p9d3G1LXgnU/+z9V1kKJh7idA6gdfo7w4uvD7RUmeD6PnFcgLFvNlK9vbbNSnkJawvCJYBQAHAoADhO5wAVK02kW7Z1HInjtACayR+t4WTmApcAcJyOAHqr17uvix+3qVRCd/wi47QAOvlRSrTxMu9/OSTn4BIADgUAhwKAwzoAOKwDgMMlABzWAcBhHQAcLgHg8LbwBQhHFn+XC0YAcCgAOBQgB07UO3voc0DmANlWArWz2LoVVh5/mN8iRif/ZK0N5Qfxx9jdwlsBrh+Ol4jfTIVfr62Q0C3hMz8X3seBzeGeg/MJv/dqwr1k0VsBVi+PP0KWqb3L0/GF3xuZyf7ztJPY5QH3BPA2B3g2lnkbbSj5rzay77MM6frsoHYScxFvI8CLifjEpGN0VuT1lGTsIaxrf2qruXQ8+GSceyQ8FWOttbGewjmgTCQSM3G0IUMhMdLpYASITzgv5OQL1gHAoQDgUABwKAA4FAAcCgAOBQCHAoBDAcChAOBQAHAoADgUABwKAA4FAIcCgEMBwKEA4FAAcCgAOBQAHAoADgUAhwKAQwHAoQDgUABwKAA4FAAcCgAOBQCHAoBDAcChAOBQAHAoADgUABwKAA4FACdoFIn+I8AiIr8BAs/o49gX3BoAAAAASUVORK5CYII=',
              selectedBack: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAD7ElEQVR4nO3dTUgUYRzH8f+EvVFIEhaCJEUSiXWoSxZkBPZy6NChjlGHOgYVdOwQEXSxq3TsFEWXIDp08pKXXqigF4TKkkRCMlHCDJ54WFd3VsnVmV3nmd/3cynD1Vn3+8wzOz4zRc45Z5BV5594820CUDR4yWyF+g9BHQGIIwBxBCCOAMQRgDgCEEcA4ghAHAGIIwBxBCCOAMQRgDgCEEcA4ghAHAGIIwBxBCCOAMQRgDgCEEcA4ghAHAGIIwBxBCCOAMQRgDgCEEcA4ghAHAGIIwBxBCCOAMQRgDgCEEcAVdC8MZxtrcvANizakzPOdm2MZh5WjRtd+psoFr0dcXb8brTAIwoudJh1tTg7da+yz19u7AFS5Ef+lb3OOpoiu3E0jDvwEkCKrh9ytm5lYeSfbYvs6uHsRxDkFFCudHe9XE7vcXZkS3y3P/o7+9MAe4CUnGuPf52+IWd3+rK/3QSQAj/6Sw9KJ6ac3ewL4yAwF1PA5d7059ruzspfwPLR/6Df7NVA6ptUFbkI4P7L9Edbd2dlnzff6O95HsboN6aA5I5tjX8JP/oHR8LZfgJI6EBT/PEPP4Qz+o0AkvFn/Yrv+236jGEoc38RASTQ3hg/+HwxHNgTIIBkWjfEH977LazdvxFAMuVH/0/fhfccCGCJyn/l+2ksnG0vRQBLtL8lPv/3jwa08SUIICVjk2Fudy7OBPoFIun7/wHd7sb4x1/HwjsAtLwEUHowtlxGJ92C0WQRU4C4IPcAhQOu2q22qeQAr3+EKaBmLj5a/h/2job4x6GdAi5iClii9auC3Ow5CEAcAYgjAHEEII4AxAXxNrA6p3qT2Vafha1ILogAsnCqN6+YAsQFsQfwiy2zxk8BpQtCQxVEAJVem19LhXsUZG6zFo0pQBwBiCMAcQQgjgDE5WJN4FJ0tZk1rJl9e1m+yNMv+Cj/nX/8rV8+Tk7lJgB/nX5R8cWsXx2/fGvuGUXOMAYVgB+1J7a7mRc1jyOy1oIK4P2w2a2DkW1aW7vv6a/5m++yr6EJs+/jpf/CotCq83fe6Hltdm3f4r/T51/Oxv8W/u5X+Rav5BmbMvtSsur32UBUdoePfO9ZgjsG8LdeO9k6e1+e4ggd/2P28Wfhc978KPzpl2rPrtZliphPkAeB5x9HtnOzTV+OzQubRJAB+F10SDdiyjJOBIkjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiCEAcAYgjAHEEII4AxBGAOAIQRwDiIudc9v5LLtSGmf0Dd1uvPNeIT3cAAAAASUVORK5CYII=',
              selectedLeft: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAEKElEQVR4nO3cTUhUURjG8eeELSpBxY9IpBAJQfygIEghoqKkRQVCQS0iXbQKwRat3NWqRUK1cpHRRhBs4SZMCiSoVRYUUgSJZosWQkotouDEe29Xx5kxdHJozjzPDwaSMMe5/zkf997Gee89hFaJ/eJ1AwqA0XwfsIX9RWCnAMgpAHIKgJwCIKcAyCkAcgqAnAIgpwDIKQByCoCcAiCnAMgpAHIKgJwCIKcAyCkAcgqAnAIgpwDIKQByCoCcAiCnAMgpAHIKgJwCIKcAyCkAcgqAnAIgpwDIKQByCoCcAiCnAMgFH0BdJXBuvz7qMFclYT7tmB384TMe9WUOrdUe/eOuEJ5WUIINwN711zuAHVvjg36pyaGxwqNvwmF+Ib8/+/Zpj73l8Z8/fAV6x8INL9gpoLV65eAn2nc5jJ0Fjjfl92fbwW+pdNEjCSFUwQZgw/3VSY/vP1fP/zXbgKFO4Ean1gXrEfQicGTK4diww5uFzINtU8KzHp/30SB0we8CbL4/+cDh/nRmBLY4tNHA5mxbMEqmojkPYFNC9zgws5gZQleDw5PzHteOalpIF9wuwN7JHXtWDuTz2ZVV/8S0PVw0/9sUkMoWjL1twJE6j6G38fQhAY4AdvBvHXbLj9QYEn8bDWzlbt/36KKnP4GEYj4VbKPBoXvx2iB9pwCFsKzorwXYaGA7hcdz2Q9yEoLtGBjXCBQXg2yN0DPqcOohsm4Z8WfH0Nvm8P6Kj3YNLNvHoK8FbNSr2XjLaEN+d3P87k9ni8WuBkSPmYMek5+B0Xcu+t5iRBVAwnYAI1Px+QHbIq7FRoX6MjupFC8oLYbJT8W1e6AMILH0Y/XXtlhMv76QSI0BKJ4IqANI13jX4XI7cLDW48Tu9R1km0Zs3fBxCXj5BZhbcphZjHchIVAAaQZfAINw0QmnC20eB2qA1qrMK4+p7O9aKhE9lnXG04ZtRQuZAliD7RxuPl05eDYyNFd77KuKp4NioQDWyUaGZO63k0fZdhDpvv0qsF8iCwXwj+y8QrK1tJtUGiuAhnIX3ZdgdwsVOgWwSaKtZco/ZWuI6tLCnyoUQJ7YGiLf9yZuBv2/AHIKgFzwU4AtvJDj5dza0k1/OsEJPoD0O39kYzQFkFMA5IKfAux8e65n3HZuj0/YMAs+gDuvc7/DN9vdw2w0BZBTAOQUADkFQE4BkFMA5BQAOQVATgGQUwDkFAA5BUBOAZCjvivYPjyif7wAnsh/pBGAnAIg57z3vm6A/WXgNN+nEYCeAiCnAMgpAHIKgJwCIKcAyCkAcgqAnAIgpwDIKQByCoCcAiCnAMgpAHIKgJwCIKcAyCkAcgqAnAIgpwDIKQByCoCcAiCnAMgpAHIKgJwCIKcAyCkAcgqAnAIgpwDIKQByCoCcAiCnAMhFnxPI/iLQAvAbD6DoJARPw+0AAAAASUVORK5CYII=',
              selectedRight: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAD6ElEQVR4nO3dT0gUYRyH8d+EBiEkIQSSFNIhkSLyEEkHySjpUIFi5CXSoKNgB+kQHaJTh4LqnNHFUBKyQ1gURFGdrCi8RIQhRIFQ0J9DwRu/HbN1d5VQ192Z5/s5RYaO7eO8f2ZmjUIIwQSrwr/xuksKgGiqz2wV/T+BTgHAKQA4BQCnAOAUAJwCgFMAcAoATgHAKQA4BQCnAOAUAJwCgFMAcAoATgHAKQA4BQCnAOAUAJwCgFMAcAoATgHAKQA4BQCnAOAUAJwCgFMAcAoATgHAKQA4BQCnAOAUAJwCgKtI8rd/91iwbTVR5s+vp4MduBGV/JiSRmcAOAUApwDgEj0HWIz+1mB76or7Nd5+MesdTcZ8BBfA2kqbnTgWT3LegF1DAJwCgMMNAbkW+7sSFt6DSM5+hM4AcAoATgHAKQA4BQCnAOAUAJwCgFMAcAoATgHAKQC4RARwvi3Yjk1lcCApVPYB+At/vDGyO+1mw0eDHWnSb7tfTmV/ObijIcxeXm2ujay51qx7a7CBNyU/tFQo+wBaNuT/nV+Hv9hi9v2XzgZLVfZDwJWXZvc+FH6hqyr1IMhSlX0AQ+OR9dyK7OBIHMJ8P/V+VrjWEayuZsUPMdESswx8MWmZEPYORnZ9onAI+zdG9qArZFYNCuH/JG4fYGra7MxYHMLnn/kf92HBVw2jnWYnm0txhMmS2I0gD+HTj/kngevXmJ3dFd+8qT2E+aVmJ/D911BwsuhzA99D8GFB8qUmgG+/4znCqUchc5t2Lh8WHvcE27Ku1EdaXlL3XICvGobG42cATzTOXSrWV0dWXz3330/1LfYr/fu8fpbJ/jxJeq+C1F4MuvAwniiOvNOpfyGpvhroE0V/SteHhUIrBoE8GubDwtNJs/7dwdo3Fz41+yTS5xHLwR8PTwrMs4F/zwZPmoKd3hlllonZqlZHdu652f2JEh/oCsPdEOJng0PDZs8+zp0beBADbbzlIvKOID8bdN6Mt5Rz+XKRdE0BfUuYbyl3j+VfVvZrCoOHGRHg7wn0Md+Xiz4JzOZ7Bn5haV9jqY+wuPAB2MyQ0HU7yttK9k2kq60hs6mUVgpghkfgW8m5G0ceQe/2KLURKIAcvlS8/Cr/xW5I6TUEBVCAbyNnR+BDg58d0ijRG0HFfGMmj8Df789/8tP64pveJWxhcQTppiEATgHAKQA4BQCnAOAUAJwCgFMAcAoATgHAKQA4BQCnAOAUAJwCgFMAcAoATgHAKQA4BQCnAOAUAJwCgFMAcAoATgHAKQA4BQCnAOAUAJwCgFMAcAoATgHAKQA4BQCnAOAUAJwCgItCCPqtSlRm9gcxZ90qDk7mCAAAAABJRU5ErkJggg==',
              selectedUp: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAABzklEQVR4nO3dsUkEQRiA0Vm5xFgwsgURLMHMwBYsQTCxDVNjCzC1DGsQjGzAcEQEURE0ODiP973sYFlulo9/F26OXeacc4S1elv4wXUBiJ4ux9jRL4KuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4lbT8q5M5Lo6Wj8/PL2Mc32z0K21cEwBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcNSvgd/t776/OWtdzu7GeHj8P+v7iyYArgBwBYCjnwHaEdQE4BUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgNuKTaH353Mc7i1/OPI3X8+x7j+GfLYtG06bALgCwBUAbiueAU5v13H/z0+aALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALAFQCuAHAFgCsAXAHgCgBXALgCwBUArgBwBYArAFwB4AoAVwC4AsAVAK4AcAWAKwBcAeAKAFcAuALALXPOqV8E1hjjFaBvHi4Z+jl6AAAAAElFTkSuQmCC',
              selectedDown: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADC0lEQVR4nO3dMWhTQRyA8f9JFyeHgiAERNwKInayi4IixUGHQsVJtIOjoIOTOIiDOljoJF0UF0XRQQepgiAOEQdFhO5KQRA6ioPDySUUtS+QasHk8n2/sVleX7/c3bv3kqaccw5hjZVfvDVvAEQr5yO20E8CnQHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZANwY/QSUb8v83YVXOR68SwM+qv/HEQDOAOAMAM4A4AwAzgDgDADOAOAMAM4A4AwAzgDgDADOAOCqDeDZqRwnJv2np5tVZQBXp3PsGU9x82CKi4eMYDOqC+DIRMTpiV8PbJzbm2LhuBH8q6oCaI1HXD/Q/PnM7tSZEsrr+jtVBbCyGnHtbY5vP5rv+DIlPJntjhDauOqmgPK83uF7KT6uNiPYvjXi9nTE2amBHFqVqlwElpHg6N0Ud5Z7z/2X90c8POm6YCOq3ge4tJTizFLE1+/N16Z2pHg9l50S+qh+I+jFcsTkrYjnn5vv+F3bklNCHyOzEzj3KMWVN9Fzgbg2JXiV0DRSW8GL7egsENtfmhGUKaFcJbh7+KeRuxdQFoiz97ujwXrlKqHsHpadRHWN7M2gMhocexw9LxfLTmJZIO7bOZBDGyojfTfw/afu5eLCh94LxKczAzmsoYK4HXzjZeqMBuvXBr2mCRrM8wBlNFhbG5QrhbKJVKYJOtzHw8sffbHN+fh3Pz4RBGcAcAYAZwBwBgBnAHAp55xb88N9EsrzfuWRr5qULeiyCznMyjekOQLAGQCcAcBVsRU87HNpb3UcsyMAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAJwBwBkAnAHAGQCcAcAZAFzn28LpJwErIn4CGpiKV/e1RvMAAAAASUVORK5CYII=',
            })
            // 操作图标
            state.viewer.updatePickSprite(
              50,
              amis
            )
            // 设置背景
            state.viewer.scene.background = new THREE.Color(0xebeef7)
            // 窗口改变事件
            window.onresize = function windowResize() {
              // 动态设置内部canvas宽高
              const BimrunViewer = document.getElementById('BimrunViewer');
              if (BimrunViewer) {
                BimrunViewer.style.width = '100%'
                BimrunViewer.style.height = '100%'
              }
            }

            const allList: (string|number)[] = []
            val.forEach((item: any) => {
              state.viewer.showScene(
                item.sceneId,
                true,
                item.version,
                props.disableAnimation
              )
              allList.push(getScenesUnionId(item.sceneId, item.version))
            })
            bim.setViewer(viewer)
            // this.$emit('getViewer', viewer)
            bim.setSceneList(allList)
            bim.setAllSceneList(allList)

            state.viewer.addEventListener(JY.THREE.Events.Picking, (e: any) => {
              if (e.intersect.model) {
                bim.setCurrentSelectModelId({
                  id: e.intersect.model.id,
                  select: e.intersect.model.selected,
                  sceneId: e.intersect.model.sceneId
                })
              }
            })
            state.viewer.addEventListener(JY.THREE.Events.SelectionChanged, (e: any) => {
              const models = state.viewer.getSelectedModels()
              if (!models.length) {
                bim.setCurrentSelectModelId(null)
              }
            })
          }, 0)
        } else {
          state.viewer.container = document.getElementById('glContainer')
          console.log("viewer: ", state.viewer)
          for (const i in state.viewer.domElements) {
            state.viewer.container.append(state.viewer.domElements[i])
          }
          state.viewer.container.append(state.viewer.canvas)
          let temp: any[] = []
          if (bim.currentSceneList.length === 1 && val.length === 1) {
            state.viewer.hideScene(bim.currentSceneList[0])
            if (
              bim.allSceneList.indexOf(
                getScenesUnionId(val[0].sceneId, val[0].version)
              ) !== -1
            ) {
              state.viewer.showScene(
                val[0].sceneId,
                true,
                val[0].version,
                props.disableAnimation
              )
            } else {
              state.viewer.showScene(
                val[0].sceneId,
                true,
                val[0].version,
                props.disableAnimation
              )
              bim.allSceneList.push(
                getScenesUnionId(val[0].sceneId, val[0].version)
              )
              bim.setAllSceneList(bim.allSceneList)
            }
            temp = [getScenesUnionId(val[0].sceneId, val[0].version)]
            bim.setSceneList(temp)
          } else {
            // document.getElementById('BimrunViewCube').style.right = this.rightPx + 'px'
            if (val.length === 0 && bim.currentSceneList.length > 0) {
              bim.currentSceneList.forEach((item: any) => {
                state.viewer.hideScene(item)
              })
            }
            bim.currentSceneList.forEach((item: any) => {
              if (val.findIndex((v: any) => v.sceneId === item) === -1) {
                state.viewer.hideScene(item)
              }
            })
            val.forEach((item: any) => {
              if (
                bim.allSceneList.indexOf(
                  getScenesUnionId(item.sceneId, item.version)
                ) !== -1
              ) {
                state.viewer.showScene(
                  item.sceneId,
                  true,
                  item.version,
                  props.disableAnimation
                )
              } else {
                state.viewer.showScene(
                  item.sceneId,
                  true,
                  item.version,
                  props.disableAnimation
                )
                bim.allSceneList.push(
                  getScenesUnionId(item.sceneId, item.version)
                )
              }
              temp.push(getScenesUnionId(item.sceneId, item.version))
            })
            bim.setViewer(viewer)
            // this.$emit('getViewer', viewer)  //暂时注释
            bim.setAllSceneList(bim.allSceneList)
            bim.setCurrentSceneList(temp)
            bim.setSceneList(temp)
          }
          !props.disableAnimation && state.viewer.adjustCameraBySceneIds(temp)
        }
      })
    },
    {
      deep: true,
      immediate: true
    }
  )

  onUnmounted(() => {
    // destoryViewer();
  })

  onBeforeUnmount(() => {
    // destoryViewer();
  })
  
  /** 销毁视图
   * @function destoryViewer
   */
  function destoryViewer() {
    state.viewer && state.viewer.clear();
    state.viewer = {};
    bim.setViewer(null);
    bim.setCurrentSelectModelId(null);
    bim.setAllSceneList(null);
    bim.setCurrentSceneList(null);
  }
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.glContainer {
  width: 100%;
  height: 100%;
}
</style>