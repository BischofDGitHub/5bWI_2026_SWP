import { Car } from "./Car.ts";
import { House } from "./House.ts";
import { SecurityService } from "./SecurityService.ts";

function main() {
    const securityService = new SecurityService();

    // Create a car with 4 doors
    const myCar = new Car(4);

    // Create a house with 2 doors and 5 windows
    const myHouse = new House(2, 5);

    // Lock some but not all doors/windows
    // Lock 3 doors of the car
    myCar.doors[0].lock();
    myCar.doors[1].lock();
    myCar.doors[2].lock();
    // 4th door remains unlocked

    // Lock all doors of the house
    myHouse.doors.forEach(d => d.lock());
    // Lock 2 windows of the house
    myHouse.windows[0].lock();
    myHouse.windows[1].lock();
    // 3 windows remain unlocked

    console.log("=== Security Check Report ===");
    console.log(securityService.checkSecurity(myCar));
    console.log(securityService.checkSecurity(myHouse));

    console.log("\nAfter locking all...");

    // Lock remaining car door
    myCar.doors[3].lock();

    // Lock remaining house windows
    myHouse.windows.forEach(w => w.lock());

    console.log(securityService.checkSecurity(myCar));
    console.log(securityService.checkSecurity(myHouse));
}

main();
