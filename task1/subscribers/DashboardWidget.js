import eventBus from "../pubsub/EventBus.js";

export class DashboardWidget {
    constructor(name) {
        this.name = name;
        this.subscriptions = [];
    }

    subscribeAll() {
        const unsubscribe = eventBus.subscribe(
            "news:all",
            article => this.render(article)
        );

        this.subscriptions.push(unsubscribe);
    }

    render(article) {
        console.log(`DASHBOARD (${this.name}) ${article.headline} | ${article.category}`);
    }

    unsubscribe(){
        this.subscriptions.forEach(unsub => unsub());
        this.subscriptions = [];
    }
}