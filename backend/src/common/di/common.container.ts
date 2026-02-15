import { asClass } from "awilix";

import { HashService } from "../services/hash/hash.service";

export const commonModuleContainer = {
  hashService: asClass(HashService).singleton(),
};
