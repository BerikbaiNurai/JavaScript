Description: Implementation of Observer (Publish-Subscribe) pattern using an EventBus. News notification system using Pub/Sub (Observer) pattern. Publisher sends events through EventBus and subscribers receive updates without direct connection.

Components: EventBus - ebent broker, NewsPublisher - publishes news, EmailNotifier, PushNotifier, DashboardWidget. 

Features: topic-based subscriptions, urgent news events, unsubscribe cleanup, real-time demo.

Observer & Pub/Sub: Observer - subject knows observers. Pub/Sub - communication through EventBus (broker).

When to Use: event-driven systems. UI updates. real-time notifications.

Memory Management: Subscribers store unsubscribe functions and call unsubscribe() to avoid memory leaks.