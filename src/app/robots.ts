import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // TODO: configurar host/canonical quando o domínio público oficial estiver definido.
  };
}
