"use client"
import React, { use } from 'react';

import { notFound } from 'next/navigation';
import ProductDetailsWrapper from './ProductDetailsWrapper';
import  useSWR  from 'swr';
import { fetchProductById } from '@/data/products';

const fetcher = (id) => fetchProductById(id);

export default function ProductPage({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const { data: product, error } = useSWR(id, fetcher, {
    dedupingInterval: 5 * 60 * 1000, // 5 minutes
    revalidateOnFocus: false,
  });

  if (error) return <div>Failed to load</div>;
  if (!product) return <div>Loading...</div>;

  return (
    <div className="p-8 bg-white rounded-lg shadow-xl">
      <ProductDetailsWrapper product={product} />
    </div>
  );
}
