import { IUserCradle } from "../../modules/user/di/user.cradle";
import { INoteCradle } from "../../modules/note/di/note.cradle.interface";
import { ICommonCradle } from "./common.cradle.interface";
import { IAuthCradle } from "../../modules/auth/di/auth.cradle.interface";

export interface IAppCradle
  extends ICommonCradle, IAuthCradle, IUserCradle, INoteCradle {}
