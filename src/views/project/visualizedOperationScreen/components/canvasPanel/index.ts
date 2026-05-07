const MILEAGE_VERIFICATION = function (){
    // return new RegExp(/^([A-Z]+)K[0-9]+\+\d{3}(\.\d+)?/g) //要求里程桩格式必须以大写字母A-Z开头
    // return new RegExp(/^([A-Z]+)?K[0-9]+\+\d{3}(\.\d+)?/g) //要求里程桩格式可以没有大写字母A-Z开头 里程桩格式必须是3位数字
    return new RegExp(/^([A-Z,0-9]+)?K[0-9]+\+\d{1,3}(\.\d+)?/g) //要求里程桩格式可以没有大写字母A-Z开头，并且里程桩格式可以有1-3位数字
}

const DIRECTION = {
    "N": ["NW", "N", "L","K"],
    "S": ["S", "Y", "R","Z"]
}
/**
 * 里程桩转米数
 * @param mileage
 */
const mileageToNumber = function (mileage: string): number{
    if (!mileage.includes('+000') && mileage.length <= 3) {
        mileage += '+000'
    }
    if (!MILEAGE_VERIFICATION().test(mileage)) {
        console.error(mileage, '里程桩格式不正确')
        return 0
    }

    // return mileage.charAt(2) * 1000 + (Number.parseInt(mileage.split('+')[1]))
    return Number(mileage.match(/K\d+/g)?.join('').match(/\d/g)?.join('')) * 1000 + (Number.parseInt(mileage.split('+')[1]))
}
/**
 * 米数转里程桩
 * @param convert
 * @param direction
 */
const metreToString = function (convert: number, direction: string) {
    return `${direction}${Math.trunc(convert / 1000)}+${(convert % 1000).toString().padStart(3, '0')}`
}
/**
 * 里程桩方向是否北向 1在线的下发 0在线的上方（北向） 里程号中是否在["NW", "N", "K", "L"]中 在的话0 否则返回1
 * @param mileage
 */
const directionIsNorth = function (mileage){
    if (!MILEAGE_VERIFICATION().test(mileage)) {
        return console.error(mileage, '里程桩格式不正确')
    }
    // 提取K前面的方向前缀（如 "ZK1+100" 中的 "Z"）
    const directionPrefix = mileage.match(/^([A-Z]+)(?=K)/)?.[0] || '';
    
    // 如果没有方向前缀（如直接 "K1+100"），默认为北向
    if (!directionPrefix) {
        return 0; // K开头默认为北向（上方）
    }
    
    // 精确匹配方向前缀是否在北向数组中
    const isNorth = DIRECTION.N.includes(directionPrefix);
    return Number(!isNorth); // 北向返回0（上方），南向返回1（下方）
}
// 数组深拷贝

const deepCloneArray = function (arr: Array<any>) {
    const arrStr = JSON.stringify({
        arr
    });
    arr = JSON.parse(arrStr).arr;
    return arr;
}
export {
    mileageToNumber, metreToString, directionIsNorth,deepCloneArray
}
