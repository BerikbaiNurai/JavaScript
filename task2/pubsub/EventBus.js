export class EventBus {

  constructor() {
    this.events = new Map();
  }

  subscribe(event, callback) {

    if (!this.events.has(event)) {
      this.events.set(event, []);
    }

    const list = this.events.get(event);
    list.push(callback);

    return () => {
      const i = list.indexOf(callback);
      if (i > -1) list.splice(i, 1);
    };
  }

  publish(event, data) {

    if (!this.events.has(event)) return;

    this.events.get(event).forEach(cb => cb(data));
  }
}

const eventBus = new EventBus();
export default eventBus;