import { User } from "./user.model";

export interface signup {
  name: string;
  email: string;
  password: string;
}

export interface Login {
  email: string;
  password: string;
}


