import type { Product } from './ProductTypes'
import { useTranslation } from "react-i18next";
import CardContainer from '../../../../components/commonComponents/CardContainer';
import { CARD_CONTAINER_OPTIONS } from '../../../../constants';
import ProductList from './ProductList';

interface FeaturedProductListProps {
    products: Product[];
    error: boolean;
    viewAllClickHandler: () => void;
}

function FeaturedProductList(props: FeaturedProductListProps) {
    const {products, error = false, viewAllClickHandler} = props;
    const {t} = useTranslation();
  return (
    <CardContainer
     heading={t("thisMonth")}
      subheading={t("bestSellingProducts")}
      extraOptions={CARD_CONTAINER_OPTIONS.RIGHT_BUTTON}
      extraOptionButtonText={t("view All")}
      extraOptionButtonClickHandler={viewAllClickHandler}
    >{
        error ? (
            <div className="w-full text-center py-10">
                <p className="text-red-500">{t("somethingWentWrong")}</p>
            </div>
        ) :(
            <ProductList  products = {products} className="mt-4" />
        )
    }

    </CardContainer>
  )
}

export default FeaturedProductList
