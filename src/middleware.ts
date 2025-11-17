// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Importa la función de tu lib/amplify.ts
import { getCurrentUser } from "./lib/amplify";

// Rutas protegidas
const protectedPaths = ['/dashboard', '/expedientes'];

export async function middleware(request: NextRequest) {
    const url = request.nextUrl.clone();

    // Verificar si la ruta es protegida
    if (protectedPaths.some(path => url.pathname.startsWith(path))) {
        try {
            // Intentar obtener el usuario autenticado con la función Gen 2
            await getCurrentUser();
            return NextResponse.next(); // Usuario autenticado -> permitir acceso
        } catch (err) {
            console.log("Usuario no autenticado:", err);
            url.pathname = '/login'; // Redirigir a login si no hay sesión
            return NextResponse.redirect(url);
        }
    }

    // Rutas públicas -> permitir acceso
    return NextResponse.next();
}
