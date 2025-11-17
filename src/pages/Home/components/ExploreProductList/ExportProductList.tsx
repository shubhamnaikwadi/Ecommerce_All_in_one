import React from 'react'
import type { Product } from '../featuredproductslist/ProductTypes'
import CardContainer from '../../../../components/commonComponents/CardContainer';
import { CARD_CONTAINER_OPTIONS } from '../../../../constants';
import { useTranslation } from 'react-i18next';
import ErrorMessage from '../../../../components/commonComponents/ErrorMessage';
import ProductList from '../featuredproductslist/ProductList';

interface ExportProductListProps {
    products: Product[];    
    error: boolean;
    viewAllClickHandler: () => void;
}

function ExportProductList(props: ExportProductListProps) {
  const { products, error, viewAllClickHandler } = props;
  // if(error) return <div>Error loading products</div>;
    const { t } = useTranslation();

  return (
    
    <CardContainer
      heading="Explore Products"
       subheading={t("exploreOurProducts")}
        extraOptions={  CARD_CONTAINER_OPTIONS.BOTTOM_BUTTON}
        extraOptionButtonText={t("viewAllProducts")}
        extraOptionButtonClickHandler={viewAllClickHandler}
    >
      {error ? (
        <ErrorMessage message={t("pleaseTryAgainLater")} className="justify-center"   />
      ) : (
         <ProductList products={products} className="mt-4" />
      )}

      
    </CardContainer>
  )
}

export default ExportProductList
