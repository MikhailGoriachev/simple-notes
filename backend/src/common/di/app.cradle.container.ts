import { createContainer, InjectionMode } from "awilix";

import { IAppCradle } from "./app.cradle.interface";
import { commonModuleContainer } from "./common.container";
import { userModuleContainer } from "../../modules/user/di/user.container";
import { noteModuleContainer } from "../../modules/note/di/note.cradle.container";
import { authModuleContainer } from "../../modules/auth/di/auth.cradle.container";

const container = createContainer<IAppCradle>({
  injectionMode: InjectionMode.PROXY,
});

export const setupContainer = () => {
  container.register({
    ...commonModuleContainer,
    ...authModuleContainer,
    ...userModuleContainer,
    ...noteModuleContainer,
  });

  return container;
};

export { container };
