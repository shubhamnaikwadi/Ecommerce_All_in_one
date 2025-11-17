import  { useEffect, useState } from 'react'
import type { Category } from './CategoryTypes'
import CategoryService from '../../services/category/CategoryService';
import CategoryList from './CategoryList';

function CategoryListContainer() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isError, setIsError] = useState<boolean>(false);

  const fetchCategories = async () => {
    CategoryService.getAllCategoriesAsync((data, _, error) => {
      if (!error) {
        console.log("Fetched categories:", JSON.stringify(data));
        setCategories(prevCategories => {
          const combined = [...prevCategories, ...data];

          // Remove duplicates based on _id
          const unique = combined.filter(
            (cat, index, self) =>
              index === self.findIndex(c => c._id === cat._id)
          );

          return unique;
        });
      } else {
        console.error("Error -- fetchAllCategories()", error);
        setIsError(true);
      }

    });
  }

  const categoryClickHandler = (category: Category) => {
    console.log("Category clicked:", category);
  };

  useEffect(() => {
    fetchCategories();
  }, []);
  return (
    <CategoryList categories={categories} error={isError} categoryClickHandler={categoryClickHandler} />
  )
}

export default CategoryListContainer
