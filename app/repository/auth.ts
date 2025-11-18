export function createAuthRepository(appFetch: typeof $fetch) {
  return {
    login(body: LoginStore) {
      return appFetch<LoginStoreRes>("auth/login", { method: "post", body });
    },
    check() {
      return appFetch<CheckResponse>("auth/check", { method: "get" });
    }
  };
}

export interface User {
  id: number;
  login: string;
}

export interface LoginStore {
  login: string;
  password: string;
}

export interface LoginStoreRes {
  token: string;
  user: User;
}

export interface CheckResponseFail {
  auth: false
}

export interface CheckResponseSuccess {
  auth: true
  user: User
}

export type CheckResponse = CheckResponseSuccess | CheckResponseFail