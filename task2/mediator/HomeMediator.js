import eventBus from "../pubsub/EventBus.js";

export class HomeMediator {

  constructor() {
    this.devices = new Map();
    this.automationRules = [];
  }

  registerDevice(device) {
    this.devices.set(device.name, device);
    device.setMediator(this);

    console.log(`[Mediator] Registered ${device.name}`);
  }

  notify(sender, state) {

    console.log(`[Mediator] ${sender.name} changed`, state);

    eventBus.publish("device:change", {
      device: sender.name,
      type: sender.type,
      state
    });

    this.checkAutomationRules(sender, state);
  }

  getDevice(name) {
    return this.devices.get(name);
  }

  addRule(condition, action) {
    this.automationRules.push({ condition, action });
  }

  checkAutomationRules(device, state) {

    this.automationRules.forEach(rule => {
      if (rule.condition(device, state)) {
        rule.action(device, state);
      }
    });
  }
}