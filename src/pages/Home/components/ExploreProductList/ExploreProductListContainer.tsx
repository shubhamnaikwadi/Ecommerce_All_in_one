import React, { useEffect, useState } from 'react'
import type { Product } from '../featuredproductslist/ProductTypes';
import ProductServices from '../../services/products/ProductServices';
import { EXPLORE_PRODUCTS_COUNT } from '../../../../data/applicationData';
import ExportProductList from './ExportProductList';

function ExploreProductListContainer() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isError, setIsError] = useState<boolean>(false);

    const fetchProducts = async()=>{
       const response = await ProductServices.getTopOnSaleProducts(EXPLORE_PRODUCTS_COUNT);
       
         if (Array.isArray(response)) {
            setProducts(response);
        }else{
            setIsError(true);
        }
    } 
        
    const viewAllClickHandler = () => {
        console.log("## ExploreProductListContainer -> View All Clicked");
    }

    useEffect(() => {
        fetchProducts();
    },[]) 
    
  return <ExportProductList products={products } error={isError} viewAllClickHandler= {viewAllClickHandler} />
}

export default ExploreProductListContainer
