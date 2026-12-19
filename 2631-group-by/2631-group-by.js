Array.prototype.groupBy = function(fn) {
    const result = {};

    for (let item of this) {
        const key = fn(item);

        if (!Object.hasOwn(result, key)) {
            result[key] = [];
        }

        result[key].push(item);
    }

    return result;
};