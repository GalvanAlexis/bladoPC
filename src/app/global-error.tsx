"use client";

import * as Sentry from "@sentry/nextjs";
import NextError from "next/error";
import { useEffect } from "react";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html>
      <body>
        {/* NextError exige statusCode; App Router no expone códigos para errores, se pasa 0. */}
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
