"use client";

// components/RecentlyViewed.js
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
const RECENTLY_VIEWED_KEY = "recentlyViewedIds";
export default function RecentlyViewed({ product }) {
  const [recentlyViewedProducts, setRecentlyViewedProducts] = useState([]);

  useEffect(() => {
    // TODO: Implement logic to load recently viewed products from localStorage or cookies.
    if (!product?.id) return;

    // Ensure only the last 3 unique products are shown.
    // This component is currently a placeholder.
    let storedProducts = []; // Replace with actual logic to retrieve from storage

    try {

      storedProducts =
        JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY)) || [];

      storedProducts = storedProducts.filter((p) => p.id !== product.id);

      storedProducts.unshift(product);

      storedProducts = storedProducts.slice(0, 3);

      localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(storedProducts));
    } catch {

      storedProducts = [product.id];
      localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify([product.id]));
    }

    setRecentlyViewedProducts(storedProducts);
  }, [product]);

  if (recentlyViewedProducts.length === 0) {
    return null; // Don't render if no products have been viewed
  }

  return (
    <div className="mt-12 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Recently Viewed</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recentlyViewedProducts.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="block"
          >
            <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
              <Image
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-32 object-cover"
                width={600}
                height={400}
                priority
                unoptimized={true}
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 truncate">
                  {product.name}
                </h3>
                <p className="text-blue-600 font-bold mt-1">
                  ${product.price?.toFixed(2)}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
