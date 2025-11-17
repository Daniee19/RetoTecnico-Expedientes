//_app.tsx envuelve todas las páginas, pero no intercepta llamadas ni modifica 
// dinámicamente nada de la página que está llegando; solo proporciona configuración 
// global y contexto.
import "../app/globals.css";
import type { AppProps } from "next/app";
import "@aws-amplify/ui-react/styles.css";
import { Toaster } from "react-hot-toast"; // no hace falta importar CSS
import "../lib/amplify"; // configura Amplify


export default function App({ Component, pageProps }: AppProps) {
    <Toaster position="top-right" reverseOrder={false} />;
    return <Component {...pageProps} />;
}