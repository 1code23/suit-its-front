/*
 * @Description
 * @Autor lhg
 * @Date 2025/2/1 19:08
 * @LastEditors lhg
 * @LastEditTime 2025/2/1 19:08
 */
import { defineStore } from 'pinia';
import { Layer, LayerPage, VisualScreenState } from '@/types';
import { LayerDeptEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';

const useVisualScreenState = defineStore({
  id: import.meta.env.VITE_APP_TITLE + '-' + 'visualScreen',
  state: (): VisualScreenState => ({
    dynamicLayersLimit: 5, // 单侧图层量的限值
    layers: [], // 图层常量
    leftLayers: [], // 左侧展示图层动态变量
    rightLayers: [], // 右侧展示图层动态变量
    leftActiveLayer: '', // 左侧激活图层动态变量
    rightActiveLayer: '', // 右侧激活图层动态变量
    stageLeftLayers: [], // 左侧展示图层暂存数据
    stageRightLayers: [], // 右侧展示图层暂存数据

    // 下面是业务数据的交互,图层和子图层数据传输
    layerInteractionData: {}
  }),
  actions: {
    // 清空所有图层数据
    clearLayers() {
      this.leftLayers = [];
      this.rightLayers = [];
      this.stageLeftLayers = [];
      this.stageRightLayers = [];
      this.leftActiveLayer = '';
      this.rightActiveLayer = '';
    },

    // 初始化图层数据
    setLayers(layers: Layer[]) {
      console.log('this.layers', this.layers)
      this.layers = layers;
    },

    // 把图层添加到动态变量
    addLayer(layer: LayerPage, layersContainer: LayerPage[]) {
      // 添加图层到数组头部，并置为激活状态
      const layerPage: LayerPage = { ...layer };
      layersContainer.unshift(layerPage);
      this.activeLayer(layerPage, layersContainer);

      // 图层数量大于限值，去掉最后的图层,并且把面板中的图层checked置为false
      if (layersContainer.length > this.dynamicLayersLimit) {
        return layersContainer.pop();
      }
    },

    // 从动态变量中移除图层
    removeLayer(layer: LayerPage, layersContainer?: LayerPage[]) {
      if (!layersContainer)
        layersContainer = this.selectContainerByPosition(layer.position);
      const index = layersContainer.findIndex(item => item.code === layer.code);
      layersContainer.splice(index, 1);
      if (layersContainer.length && layer.active) {
        this.activeLayer(layersContainer[0], layersContainer);
      }
    },

    addLayerInteract(layer: LayerPage, layersContainer: LayerPage[]) {
      const layerPage = this.addLayer(layer, layersContainer);
      // 超出限值被关闭的图层在图层面板中需要联动置为未选中状态
      if (layerPage) {
        const deCheckedLayer = this.findLayer(layerPage.code);
        deCheckedLayer && (deCheckedLayer.checked = false);
      }
    },

    removeLayerInteract(layer: LayerPage, layersContainer?: LayerPage[]) {
      this.removeLayer(layer, layersContainer);
      // 在左右两侧关闭图层时联动图层面板中的图层
      const deCheckedLayer = this.findLayer(layer.code);
      console.log('deCheckedLayer', deCheckedLayer);
      deCheckedLayer &&
        deCheckedLayer.checked &&
        (deCheckedLayer.checked = false);
        console.log('layer', this.layers);
        console.log('leftLayers', this.leftLayers);
        console.log('rightLayers', this.rightLayers);
    },

    // 判断图层添加到哪个位置
    selectLayerPosition() {
      //操作类型：'add或remove'
      const leftLength = this.leftLayers.length;
      const rightLength = this.rightLayers.length;
      if (leftLength !== this.dynamicLayersLimit) return 'left';
      if (rightLength !== this.dynamicLayersLimit) return 'right';
      return 'left';
    },

    // 判断从哪个动态变量移除图层
    selectContainerForRemove(code: string): LayerPage[] {
      const index = this.leftLayers.findIndex(item => item.code === code);
      return index !== -1 ? this.leftLayers : this.rightLayers;
    },

    // 根据position获取动态变量
    selectContainerByPosition(position: string): LayerPage[] {
      return position === 'left' ? this.leftLayers : this.rightLayers;
    },

    // 左移
    moveLeft(layer: LayerPage) {
      layer.position = 'left';
      this.addLayer(layer, this.leftLayers);
      this.removeLayer(layer, this.rightLayers);
    },

    // 右移
    moveRight(layer: LayerPage) {
      layer.position = 'right';
      this.addLayer(layer, this.rightLayers);
      this.removeLayer(layer, this.leftLayers);
    },

    // 激活动态变量中的某个图层
    activeLayer(layer: LayerPage, layersContainer?: LayerPage[]) {
      //先复位动态量中的图层
      if (!layersContainer)
        layersContainer = this.selectContainerByPosition(layer.position);
      layersContainer.forEach(layer => {
        layer.active = false;
      });
      layer.active = true;
      if (layer.position === 'left') this.leftActiveLayer = layer.code;
      else this.rightActiveLayer = layer.code;
    },

    // 复位动态量中的图层
    resetDynamicLayers() {
      this.leftLayers.length = 0;
      this.rightLayers.length = 0;
    },
    // 暂存第一级图层的数据
    stageLayers() {
      this.stageLeftLayers = [... this.leftLayers];
      this.stageRightLayers = [... this.rightLayers];
    },
    // 恢复第一级图层的数据
    restoreLayers() {
      this.addLayersByPosition(this.stageLeftLayers, 'left')
      this.addLayersByPosition(this.stageRightLayers, 'right')
    },

    // 根据position在某个动态变量中批量加入图层
    addLayersByPosition(layers: string[] | Layer[], position: string) {
      const layersContainer = this.selectContainerByPosition(position);
      if (layers && layers.length) {
        if (typeof layers[0] === 'string') {
          const addLayers: Layer[] = [];
          layers.forEach((item: any) => {
            const layer: any = this.findLayer(item);
            layer.checked = true;
            layer && addLayers.push(layer);
          });
          layers = addLayers;
        } else {
          layers.forEach((layer: any) => {
            layer.checked = true;
          });
        }

        layers.reverse().forEach((item: any) => {
          const layer: LayerPage = { ...item, position, active: true };
          this.addLayerInteract(layer, layersContainer);
        });
      }
    },

    // 选中图层面板中图层，同时把图层添加到动态变量
    checkLayer(layer: Layer) {
      layer.checked = true;
      let position = '';
      // 判断添加到哪个动态量
      if (layer.isPage) {
        position = this.selectLayerPosition();
        const layersContainer = this.selectContainerByPosition(position);
        const dynamicLayer = { ...layer, active: true, position };
        this.addLayerInteract(dynamicLayer, layersContainer);
      }
      return position;
    },

    // 取消选中图层面板中图层，同时把图层从动态变量中移除
    deCheckLayer(layer: Layer) {
      layer.checked = false;
      let position: any = '';
      // 判断哪个动态变量中有该图层,从该动态变量中移除
      if (layer.isPage) {
        // 需要展示页面的layer才和左右两边互动
        const layersContainer = this.selectContainerForRemove(layer.code);
        const dynamicLayer: LayerPage | undefined = layersContainer.find(
          item => item.code === layer.code
        );
        position = dynamicLayer?.position;
        dynamicLayer && this.removeLayer(dynamicLayer, layersContainer);
      }
      return position;
    },

    // 取消选中常量图层中的所有图层
    deCheckAllLayers(layers: Layer[]) {
      function dfsWithStack(nodeList: Layer[]) {
        const stack = [...nodeList];
        while (stack.length > 0) {
          const node = stack.pop();
          if (node) {
            if (node.depth === LayerDeptEnum.LAYER) node.checked = false;
            if (node.children && node.depth === LayerDeptEnum.GROUP) {
              // 将子节点逆序推入栈中（确保左子节点先遍历）
              stack.push(...node.children);
            }
          }
        }
      }
      dfsWithStack(layers);
      // 复位动态量中的图层
      this.resetDynamicLayers();
    },

    // 通过编码查找图层
    findLayer(layerCode: string) {
      const stack = [...this.layers];
      while (stack.length > 0) {
        const layer = stack.pop();
        if (layer) {
          if (layer.code === layerCode) return layer;
          if (layer.children && layer.depth === LayerDeptEnum.GROUP) {
            // 将子节点逆序推入栈中（确保左子节点先遍历）
            stack.push(...layer.children);
          }
        }
      }
    },

    // 设置图层向子图层传递的数据
    setLayerInteractionData(data: any) {
      this.layerInteractionData = data;
    },
    // 清除图层向子图层传递的数据
    clearLayerInteractionData() {
      this.layerInteractionData = {};
    }
  }
});

export default useVisualScreenState;
