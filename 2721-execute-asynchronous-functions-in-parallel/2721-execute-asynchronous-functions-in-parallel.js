var promiseAll = function(functions) {
    return new Promise((resolve, reject) => {
        const result = new Array(functions.length);
        let count = 0;

        functions.forEach((fn, i) => {
            fn()
                .then(value => {
                    result[i] = value;
                    count++;

                    if (count === functions.length) {
                        resolve(result);
                    }
                })
                .catch(reject);
        });
    });
};