import Link from "next/link";
import { recurso } from "@/lib/rutas";

/**
 * Logotipo de Alliance Corp (letras con la pluma), enlazado al inicio.
 *
 * La imagen `public/logo-alliance-corp.png` se usa como máscara: el logo toma
 * el color del texto de donde esté (tinta sobre crema, crema sobre fondos
 * oscuros), así que no hacen falta versiones distintas.
 */
export default function Wordmark() {
  return (
    <Link className="wordmark" aria-label="Alliance Corp, inicio" href="/">
      <span
        className="wordmark-logo"
        style={{ ["--logo" as string]: `url(${recurso("/logo-alliance-corp.png")})` }}
        aria-hidden="true"
      />
    </Link>
  );
}
