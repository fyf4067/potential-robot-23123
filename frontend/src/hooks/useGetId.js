import { useMemo } from "react";
import jwtDecode from "jwt-decode";
import tokenService from "../services/token.service";

export function useUserId() {
  return useMemo(() => {
    const jwt = tokenService.getLocalAccessToken();
    if (!jwt) return null;

    try {
      const decoded = jwtDecode(jwt);
      const userId = decoded?.userId ?? decoded?.id ?? decoded?.sub ?? null;

      return userId;
    } catch (err) {
      console.error("Error al decodificar el token JWT:", err);
      return null;
    }
  }, []);
}
