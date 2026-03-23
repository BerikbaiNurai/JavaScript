import { Device } from "./Device.js";

export class Light extends Device {

  constructor(name, room) {
    super(name, "light");
    this.room = room;
  }

  getDefaultState() {
    return {
      power: false,
      brightness: 100,
      color: "#ffffff"
    };
  }

  turnOn() {
    this.updateState({ power: true });
    console.log(`[Light] ${this.name} ON`);
  }

  turnOff() {
    this.updateState({ power: false });
    console.log(`[Light] ${this.name} OFF`);
  }

  setBrightness(level) {
    const value = Math.max(0, Math.min(100, level));
    this.updateState({ brightness: value });
    console.log(`[Light] brightness ${value}%`);
  }
}