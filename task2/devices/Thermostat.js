import { Device } from "./Device.js";

export class Thermostat extends Device {
    constructor(name){
        super(name, Thermostat);
    }

    getDefaultState() {
        return { power: true, temperature: 22};
    }

    setTemperature(temp) {
        this.updateState({temperature: temp});
        console.log(`[Thermostat] ${temp} C`);
    }
}