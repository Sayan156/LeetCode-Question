var TimeLimitedCache = function() {
    this.map = new Map();
};

TimeLimitedCache.prototype.set = function(key, value, duration) {
    const exists = this.map.has(key);

    if (exists) {
        clearTimeout(this.map.get(key).timer);
    }

    const timer = setTimeout(() => {
        this.map.delete(key);
    }, duration);

    this.map.set(key, { value, timer });

    return exists;
};

TimeLimitedCache.prototype.get = function(key) {
    if (this.map.has(key)) {
        return this.map.get(key).value;
    }

    return -1;
};

TimeLimitedCache.prototype.count = function() {
    return this.map.size;
};