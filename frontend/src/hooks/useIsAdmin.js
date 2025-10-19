import { useMemo } from "react";
import jwtDecode from "jwt-decode";
import tokenService from "../services/token.service";

export function useIsAdmin() {
  return useMemo(() => {
    const jwt = tokenService.getLocalAccessToken();
    if (!jwt) return false;

    try {
      const decoded = jwtDecode(jwt);
      return decoded?.authorities?.includes("ADMIN") ?? false;
    } catch (err) {
      return false;
    }
  }, []);
}
