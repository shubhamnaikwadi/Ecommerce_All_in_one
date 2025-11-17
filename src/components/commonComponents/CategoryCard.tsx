import { CATEGORY_ICONS } from "../../data/applicationData";
import type { Category } from "../../pages/Home/components/categorylist/CategoryTypes";
import GeneralCategoryIcon from "../icons/GeneralCategoryIcon";
import Button from "./Button";

interface CategoryProps {
    category: Category;
    categoryClickHandler?(category: Category) : void;
    className?: string;
}

const CategoryCard = (props: CategoryProps) => {
    const { category, categoryClickHandler, className='' } = props;
    return (
       <Button
         onClickHandler={() => categoryClickHandler ? categoryClickHandler(category) : ()=>{}}
         className={`flex flex-col border-2 border-grey rounded items-center justify-around px-12 py-6 text-black active:bg-darkRed  active:text-zinc-50 ${className}`}
         >
            <>
            <div>{CATEGORY_ICONS?.[category._id] || <GeneralCategoryIcon className="w-10 h-10" />}</div>
                 <span className="mt-4 capitalize">{category.name}</span>
            </>
         </Button>
    )
}
export default CategoryCard