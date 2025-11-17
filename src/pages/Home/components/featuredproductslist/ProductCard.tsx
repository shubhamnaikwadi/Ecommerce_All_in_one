import React from 'react'
import type { Product } from './ProductTypes'
import Image from '../../../../components/commonComponents/Image';
import { PUBLIC_IMAGE_PATHS } from '../../../../constants';
import { DEFAULT_CURRENCY } from '../../../../data/applicationData';
import { formatAmount } from '../../../../utilityServices/commonHelpers';

interface ProductCardProps {
    product:Product;
    className?:string;
    imageContainerClassName?:string;
}

function ProductCard(props: ProductCardProps) {
    const {product, className="", imageContainerClassName=""} = props;

     const productClickHandler = () => {
        console.log("## ProductCard -> Product Clicked:", product._id);
  };

  return (
   <div
      className={`flex flex-col transition transform hover:scale-105 active:scale-95 cursor-pointer ${className}`}
      onClick={productClickHandler}
    >
      <>
        <div
          className={`flex flex-col items-center bg-neutral-100 rounded relative ${imageContainerClassName}`}
        >
          <Image
            src={product.mainImage.url}
            alt={product.name}
            backupImageSrc={PUBLIC_IMAGE_PATHS.defaultProductImage}
            className="h-full w-full rounded"
          />
        </div>

        <div className="mt-2">
          <div className="text-black font-poppinsMedium capitalize truncate">
            {product.name}
          </div>
          <div className={`flex`}>
            <span className="text-darkRed font-poppinsMedium">
              {formatAmount(product.price, product.currency || DEFAULT_CURRENCY)}
            </span>
            {product.previousPrice && (
              <span
                className={`font-poppinsMedium text-neutral-500 line-through ml-2`}
              >
              {formatAmount(product.previousPrice, product.currency || DEFAULT_CURRENCY)}
              </span>
            )}
          </div>
        </div>
      </>
    </div>
  )
}

export default ProductCard
