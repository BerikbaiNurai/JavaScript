// EventBus.js
export class EventBus {

  constructor() {
    this.events = new Map();
    this.onceEvents = new Map();
  }

  subscribe(event, callback) {

    if (!this.events.has(event)) {
      this.events.set(event, []);
    }

    const subscribers = this.events.get(event);
    subscribers.push(callback);

    return () => {
      const index = subscribers.indexOf(callback);

      if (index > -1) {
        subscribers.splice(index, 1);
      }
    };
  }

  subscribeOnce(event, callback) {

    if (!this.onceEvents.has(event)) {
      this.onceEvents.set(event, []);
    }

    this.onceEvents.get(event).push(callback);
  }

  publish(event, data) {

    if (this.onceEvents.has(event)) {
      const callbacks = this.onceEvents.get(event);

      callbacks.forEach(cb => cb(data));
      this.onceEvents.delete(event);
    }

    if (this.events.has(event)) {
      this.events.get(event).forEach(cb => {
        try {
          cb(data);
        } catch (error) {
          console.error("Event error:", error);
        }
      });
    }
  }

  clear(event) {

    if (event) {
      this.events.delete(event);
      this.onceEvents.delete(event);
    } else {
      this.events.clear();
      this.onceEvents.clear();
    }
  }

  getSubscriberCount(event) {

    const regular = this.events.get(event)?.length || 0;
    const once = this.onceEvents.get(event)?.length || 0;

    return regular + once;
  }
}

const eventBus = new EventBus();
export default eventBus;