import { ElMessage } from 'element-plus';
import { coordTransform } from './coordtransform';
const { wgs84tobd09 } = coordTransform();
// 假设 MapOperationTypeEnum 已经定义
import { MapOperationTypeEnum,} from '@/views/project/visualizedOperationScreen/components/layerEnum';

// 定义数据结构接口
interface LineItem {
    structureName?: any;
    alertLevel?: any;
    alertValue?: any;
    path: Array<{latitude: number; longitude: number}>;
    [key: string]: any;
}

export const handleBDLineData = (
    data: any,//接口返回的数据对象
    key: string,
    addLineType?: string,//用于判断是否需要返回addLineType字段（重点区域位置画线用到,单独存起来 清除所有的时候不会被清掉 需要单独清除线段）
    lineStyle?: any,//用于判断是否需要返回lineStyle字段(线的样式)
) => {
    const arr: Array<any> = [];
    let resultArr: LineItem[] = [];
    if(!Array.isArray(data)){
        if (Object.keys(data).length === 0) {
            ElMessage.error('路段暂无经纬度数据');
            return null;
        }
        for (const keyIndex in data) {
            resultArr.push(...(data[keyIndex] as LineItem[]));
        }
    }
    if(Array.isArray(data)){
        resultArr = data as LineItem[];
    }
    // 临时加的测试数据
    // resultArr.push({
    //     path:[
    //         {latitude:22.277351, longitude:111.803395},
    //         {latitude:22.277401, longitude:111.803195},
    //         {latitude:22.277451, longitude:111.802995},
    //         {latitude:22.277501, longitude:111.802795},
    //         {latitude:22.277551, longitude:111.802595},
    //         {latitude:22.277601, longitude:111.802395},
    //         {latitude:22.277651, longitude:111.802195},
    //         {latitude:22.277701, longitude:111.801995},
    //         {latitude:22.277751, longitude:111.801795},
    //         {latitude:22.277801, longitude:111.801595},
    //         {latitude:22.277851, longitude:111.801395},
    //         {latitude:22.277901, longitude:111.801195},
    //         {latitude:22.277951, longitude:111.800995},
    //         {latitude:22.278001, longitude:111.800795},
    //         {latitude:22.278051, longitude:111.800595},
            
    //     ]
    // })
    console.log(resultArr,'resultArr');
    // 临时加的测试数据
    resultArr.forEach((item, index)=>{
        // item.colorArray = item.alertLevel>=10000?['#ff0000','#67C23A','#000000']:['#E6A23C','#409EFF','#CDD0D6'];
        // item.colorArray =index % 2 === 0?['#E6A23C','#409EFF','#CDD0D6']:['#ff0000','#E6A23C','#00ff00'];
        item.colorArray =index % 2 === 0?['#00ff00','#ff0000']:['#ff0000','#00ff00'];
        item.linearTexture =index % 2 === 0?[[0, '#ff0000'], [0.5, '#ffd654'], [1, '#00ff00']]:[[1, '#00ff00'], [0.5, '#ffd654'], [0, '#ff0000']];
    })
    for (let i = 0; i < resultArr.length; i++) {
        arr.push({
            type: 'Feature',
            colorArray:resultArr[i].colorArray,
            linearTexture:resultArr[i].linearTexture,
            properties: {
                // name: resultArr[i].structureName || 3,
                // alertLevel: resultArr[i].alertLevel || 3,//目前根据该字段区分线段颜色
                name: resultArr[i].trafficIndex?.level || '拥堵等级名称',
                alertLevel: resultArr[i].trafficIndex?.levelNo,//目前根据该字段区分线段颜色
                alertValue: resultArr[i].alertValue,
                style: {
                    borderColor: 'blue'
                }
            },
            geometry: {
                type: 'LineString',
                coordinates: resultArr[i].path.map(item => {
                    const { latitude, longitude } = item;
                    // return [longitude, latitude];
                    // return wgs84tobd09(longitude, latitude);
                    return wgs84tobd09(longitude, latitude);
                })
            }
        });
    }

    const geojsonData = { type: 'FeatureCollection', features: arr };

    const defaultLineStyle = {
        selectedColor: 'yellow',
        style: {
            strokeWeight: 10,
            // 线路上的图片
            strokeTextureUrl: 'https://mapopen-pub-jsapigl.bj.bcebos.com/svgmodel/Icon_road_green_arrow.png',
            strokeTextureWidth: 24,
            strokeTextureHeight: 48
            // borderColor: 'red',
            // borderWeight: 0,
            // strokeStyle: 'solid',
            // strokeWeight: 8,
            // strokeColor: [
            //     'case',
            //     ['boolean', ['feature-state', 'picked'], false],
            //     '#6704ff',
            //     ['match', ['get', 'alertLevel'],
            //         1, '#b71414',//red
            //         2, '#f4c383',//orange
            //         3, '#e9e320',//yellow
            //         4, '#4f7aff',//blue
            //         'green'
            //     ]
            // ]
        }
    };

    const options: any = {
        operationType: MapOperationTypeEnum.ADD_LINE_LAYER,
        key: key,
        data: geojsonData,
        lineStyle: lineStyle || defaultLineStyle
    };

    if (addLineType) {
        options.addLineType = addLineType;
    }

    return options;
};
