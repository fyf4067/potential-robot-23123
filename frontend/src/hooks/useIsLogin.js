import { useMemo } from "react";
import tokenService from "../services/token.service";

export function useIsLogin() {
  return useMemo(() => {
    const jwt = tokenService.getLocalAccessToken();
    if (!jwt) return false;
    return true;
  }, []);
}
