function deepEqual(obj1, obj2) {
    // 如果是同一个对象
    if (obj1 === obj2) return true

    // 如果其中一个是null或者不是对象
    if (obj1 === null || obj2 === null ||
        typeof obj1 !== 'object' || typeof obj2 !== 'object') {
        return obj1 === obj2
    }

    // 如果是数组
    if (Array.isArray(obj1) && Array.isArray(obj2)) {
        if (obj1.length !== obj2.length) return false
        return obj1.every((item, index) => deepEqual(item, obj2[index]))
    }

    // 如果是日期对象
    if (obj1 instanceof Date && obj2 instanceof Date) {
        return obj1.getTime() === obj2.getTime()
    }

    // 获取对象的键
    const keys1 = Object.keys(obj1)
    const keys2 = Object.keys(obj2)

    // 键数量不同
    if (keys1.length !== keys2.length) return false

    // 检查所有键和值
    return keys1.every(key => {
        return keys2.includes(key) && deepEqual(obj1[key], obj2[key])
    })
}

export default deepEqual