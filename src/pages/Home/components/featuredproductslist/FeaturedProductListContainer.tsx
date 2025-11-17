import { useEffect, useState } from 'react'
import type { Product } from './ProductTypes';
import ProductServices from '../../services/products/ProductServices';
import { FEATURED_PRODUCTS_COUNT } from '../../../../data/applicationData';
import FeaturedProductList from './FeaturedProductList';

function FeaturedProductListContainer() {
    
    const [products, setProducts] = useState<Product[]>([]);
    const [isError, setIsError] = useState<boolean>(false);
    
    const fetchFeaturedProducts = async () => {
        const response = await ProductServices.getTopOnSaleProducts(FEATURED_PRODUCTS_COUNT)

        if (Array.isArray(response)) {
            setProducts(response);
        }else{
          setIsError(true);
        }
    };
      const viewAllClickHandler = () => {
        console.log("## FeaturedProductListContainer -> View All Clicked");
  }

  useEffect(() => {
    fetchFeaturedProducts();
  },[])
   return <FeaturedProductList products={products} error={isError} viewAllClickHandler={viewAllClickHandler}/>;

}

export default FeaturedProductListContainer
