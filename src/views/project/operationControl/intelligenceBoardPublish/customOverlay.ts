/*
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-07-17 11:28:20
 * @Description: 
 * @FilePath: \suit-its-front-yangxin\src\views\project\operationControl\intelligenceBoardPublish\customOverlay.ts
 * @LastEditTime: 2025-07-26 10:29:35
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
 */
// import BMap from 'BMap'
// import BMap from 'BMapGL'

declare const BMapGL: any;
import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
const { wgs84tobd09 } = coordTransform();
export interface BoardData {
  id: string | number;
  longitude: number;
  latitude: number;
  length: number;
  width: number;
  rotation?: number;
  [key: string]: any;
}

export class CustomOverlay extends BMapGL.Overlay {
  private _center: any;
  private _width: number;
  private _height: number;
  private _divId: string;
  private _data: BoardData;
  private _originalRotation: number;
  private _zoomProportion: number;
  private _rotation = 0;
  private _div!: HTMLDivElement;
  private _map: any;

  constructor(boardData: BoardData) {
    super();
    const arr = wgs84tobd09(Number(boardData.longitude), Number(boardData.latitude))
    this._center = new BMapGL.Point(arr[0], arr[1]);
    // this._center = new BMapGL.Point(boardData.longitude, boardData.latitude);

    this._width = boardData.length;
    this._height = boardData.width;
    this._divId = `board${boardData.id}`;
    this._data = boardData;
    this._originalRotation = boardData.rotation || 0;
    this._zoomProportion = 1;
  }

  // 继承API的BMap.Overlay
  initialize(map: any): HTMLDivElement | undefined {
    this._map = map;
    const newDiv = document.getElementById(this._divId) as HTMLDivElement | null;
    if (!newDiv) return;
    map.getPanes().markerPane.appendChild(newDiv);
    this._div = newDiv;
    return newDiv;
  }

  draw(): void {
    // 根据地理坐标转换为像素坐标，并设置给容器
    // console.log('drawing', '--------------------------------')
    const position = this._map.pointToOverlayPixel(this._center);
    this._div.style.left = position.x + 'px';
    this._div.style.top = position.y - this._height + 'px';
    this._div.style.transformOrigin = `-100% 100%`;
    // this.rotation(this._data[4])
  }

  zoom(zoomProportion: number): void {
    this._zoomProportion = zoomProportion;
    this._div.style.transformOrigin = `0 100%`;
    this._div.style.transform = `scale(${this._zoomProportion}) rotate(${this._rotation}deg)`;
    // console.log(this._divId, this._div.style, this._zoomProportion, this._rotation)
    // this.draw()
    // this.rotation(this._rotation)
  }

  rotation(r: number): void {
    this._rotation = r + this._originalRotation;
    // console.log('旋转角度', r, this._rotation, this._originalRotation)
    this._div.style.transformOrigin = `0 0`;
    // this._div.style.transform = `scale(${this._zoomProportion}) rotate(${this._rotation}deg)`
    this._div.style.transform = `scale(0.3) rotate(${this._rotation}deg)`;
  }

  // 实现显示方法
  show(): void {
    if (this._div) {
      this._div.style.display = '';
    }
  }

  // 实现隐藏方法
  hide(): void {
    if (this._div) {
      this._div.style.display = 'none';
    }
  }
}