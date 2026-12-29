"use client";

import { OrderBouquetControls } from "@/components/BouquetInquiry";

export function WeddingInquiryButton({
  squareReady = false,
  className = "btn bg-terracotta text-cream hover:bg-terracotta-dark",
  label = "Request wedding flowers",
}: {
  squareReady?: boolean;
  className?: string;
  label?: string;
}) {
  return (
    <OrderBouquetControls squareReady={squareReady}>
      {(openOrder) => (
        <button type="button" onClick={() => openOrder()} className={className}>
          {label}
        </button>
      )}
    </OrderBouquetControls>
  );
}
