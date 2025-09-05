import { User } from "../models/base-entity";
import { Device } from "../models/device";

export interface State {
    user: User | null;
    location: Location | null;
    locationDevice: Device | null;
}