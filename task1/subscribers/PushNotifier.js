import eventBus from "../pubsub/EventBus.js";

export class PushNotifier {

  constructor(device) {
    this.device = device;
    this.subscriptions = [];
  }

  subscribe(categories) {

    categories.forEach(category => {

      const unsubscribe = eventBus.subscribe(
        `news:${category}`,
        article => this.sendPush(article)
      );

      this.subscriptions.push(unsubscribe);
    });
  }

  sendPush(article) {

    console.log(`
PUSH (${this.device})
${article.headline}
`);
  }

  unsubscribe() {

    this.subscriptions.forEach(unsub => unsub());
    this.subscriptions = [];
  }
}