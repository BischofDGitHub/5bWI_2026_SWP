import { Door } from "./Door.ts";
import { Car } from "./Car.ts";

console.log("Debug Start");

const d = new Door();
console.log("Door locked?", d.getLocked());

const c = new Car();
console.log("Car secured?", c.getSecured());

d.lock();
console.log("Door locked after lock?", d.getLocked());

console.log("Debug End");
