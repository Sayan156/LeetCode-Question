var compactObject = function(obj) {
    if (Array.isArray(obj)) {
        const result = [];

        for (let item of obj) {
            if (item) {
                result.push(compactObject(item));
            }
        }

        return result;
    }

    if (obj !== null && typeof obj === "object") {
        const result = {};

        for (let key of Object.keys(obj)) {
            if (obj[key]) {
                result[key] = compactObject(obj[key]);
            }
        }

        return result;
    }

    return obj;
};