"use client";

import { logoutAction } from "@/app/login/actions";
import { clearOfflineData } from "@/lib/offline-storage";

export function LogoutButton() {
  return (
    <form
      action={async () => {
        await clearOfflineData(); // primero borrar el secreto del celular
        await logoutAction(); // luego cerrar sesión en el servidor
      }}
    >
      <button type="submit" className="text-brand-accent font-bold underline">
        Cerrar sesión
      </button>
    </form>
  );
}
