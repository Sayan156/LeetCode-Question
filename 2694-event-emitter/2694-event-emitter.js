class EventEmitter {
    constructor() {
        this.events = new Map();
    }

    subscribe(eventName, callback) {
        if (!this.events.has(eventName)) {
            this.events.set(eventName, new Set());
        }

        const callbacks = this.events.get(eventName);
        callbacks.add(callback);

        return {
            unsubscribe: () => {
                callbacks.delete(callback);
            }
        };
    }

    emit(eventName, args = []) {
        if (!this.events.has(eventName)) {
            return [];
        }

        const result = [];

        for (let callback of this.events.get(eventName)) {
            result.push(callback(...args));
        }

        return result;
    }
}