import { Authenticator } from "@aws-amplify/ui-react";
import { useRouter } from "next/router";

export default function LoginPage() {
  const router = useRouter();

  return (
    <Authenticator>
      {({ user }) => {
        if (user) {
          router.push("/expedientes");
          return <></>; // Devuelve un fragment vacío en lugar de null
        }
        return <div>Iniciando sesión...</div>
      }
      }
    </Authenticator>
  );
}
