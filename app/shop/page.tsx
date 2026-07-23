import { Suspense } from "react";
import ShopContent from "./ShopContent";

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}