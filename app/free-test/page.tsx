import { Suspense } from "react";
import FreeTestClient from "./FreeTestClient";

export default function FreeTestPage() {
  return (
    <Suspense fallback={null}>
      <FreeTestClient />
    </Suspense>
  );
}
