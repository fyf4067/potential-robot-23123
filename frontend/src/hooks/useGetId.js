import { useMemo } from "react";
import jwtDecode from "jwt-decode";
import tokenService from "../services/token.service";

export function useUserId() {
  return useMemo(() => {
    try {
      const storedUser = tokenService.getUser();
      if (storedUser?.id) {
        return storedUser.id;
      }
      const jwt = tokenService.getLocalAccessToken();
      if (!jwt) return null;

      const decoded = jwtDecode(jwt);
      const userId = decoded?.userId ?? decoded?.id ?? null;

      return userId;
    } catch (err) {
      console.error("Error al obtener el ID del usuario:", err);
      return null;
    }
  }, []);
}
