import { Securable } from "./Securable.ts";
import { Car } from "./Car.ts";
import { House } from "./House.ts";

export class SecurityService {
    checkSecurity(object: Securable): string {
        if (object instanceof Car) {
            const car = object as Car;
            if (car.areAllDoorsLocked()) {
                return "Car Security: SECURED (All doors locked)";
            } else {
                const unlockedDoors = car.doors.filter(d => !d.isLocked()).length;
                return `Car Security: UNSECURED (${unlockedDoors} of ${car.doors.length} doors unlocked)`;
            }
        } else if (object instanceof House) {
            const house = object as House;
            if (house.isFullySecured()) {
                return "House Security: SECURED (All doors and windows locked)";
            } else {
                const unlockedDoors = house.doors.filter(d => !d.isLocked()).length;
                const unlockedWindows = house.windows.filter(w => !w.isLocked()).length;
                const lockedDoors = house.doors.length - unlockedDoors;

                // Format matches example: "UNSECURED (2 of 2 doors locked, 3 of 5 windows unlocked)"
                // Wait, example says "2 of 2 doors locked" which implies they are secure, but windows are not.
                // Let's try to match the descriptive style.

                let parts = [];
                if (unlockedDoors > 0) {
                    parts.push(`${unlockedDoors} of ${house.doors.length} doors unlocked`);
                } else {
                    parts.push(`${house.doors.length} of ${house.doors.length} doors locked`);
                }

                if (unlockedWindows > 0) {
                    parts.push(`${unlockedWindows} of ${house.windows.length} windows unlocked`);
                } else {
                    parts.push(`${house.windows.length} of ${house.windows.length} windows locked`);
                }

                return `House Security: UNSECURED (${parts.join(", ")})`;
            }
        }
        return "Unknown object type";
    }
}
