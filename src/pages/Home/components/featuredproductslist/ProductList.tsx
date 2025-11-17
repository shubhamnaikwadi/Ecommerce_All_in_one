import React from 'react'
import type { Product } from './ProductTypes';
import ProductCard from './ProductCard';

interface ProductListProps {
    products: Product[];
    className?: string;
}
function ProductList(props: ProductListProps) {
    const {products, className = ""} = props;
    console.log("## ProductList -> products", products);    
  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${className}`} dir={'ltr'}>
        {products.map((product) => (
            <div key={product._id} className="border p-4 rounded-lg">
                <ProductCard
                 product={product} 
                 className=""
                 imageContainerClassName="h-56" />
                </div>
        ))}
    </div>
  )
}

export default ProductList
