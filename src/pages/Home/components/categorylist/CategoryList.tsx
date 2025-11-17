import { useRef } from "react";
import { Category } from "./CategoryTypes";
import { useTranslation } from "react-i18next";
import CardContainer from "../../../../components/commonComponents/CardContainer";
import { CARD_CONTAINER_OPTIONS } from "../../../../constants";
import CategoryCard from "../../../../components/commonComponents/CategoryCard";
interface CategoryListProps {
    categories: Category[];
    error: boolean;
    categoryClickHandler(category: Category) : void;
}

const CategoryList = (props: CategoryListProps) => {
    const { categories, error, categoryClickHandler } = props;
    const {t} = useTranslation();
    console.log("Categories in CategoryList:", JSON.stringify(categories));
  const categoryContainerRef = useRef<HTMLDivElement>(null);

    return (
        <CardContainer
        heading={t("categories")}
        subheading={t("browseByCategory")}
        extraOptions={CARD_CONTAINER_OPTIONS.CAROUSEL}
        carouselScrollableElementRef={categoryContainerRef}
        >
            {error ? (
                <div className="text-red-500">{t("errorLoadingCategories")}</div>
            ) : (
                <div ref={categoryContainerRef} className="flex overflow-auto no-scrollbar mt-4">
                    {categories.map((category) => (
                        <div
                        key={category._id}
                        className="mr-4 p-1"
                        >
                            <CategoryCard category={ category } categoryClickHandler={categoryClickHandler} className="w-40 h-36"/>
                        </div>
                    ))}
                </div>
            )}

        </CardContainer>
    )
    
}
export default CategoryList;