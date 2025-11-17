import ApiError from "../../../../apis/apiError";
import { apiRequest } from "../../../../apis/apiRequest";
import ApiResponse from "../../../../apis/apiResponse";
import { generateRandomNumber } from "../../../../utilityServices/commonHelpers";
import { Products, type Product } from "../../components/featuredproductslist/ProductTypes";

class ProductServices {
    defaultPageNumber: number = 1;
    defaultPageLimit: number = 30;
    BASE_URL: string = "/api/v1/ecommerce/products";
    CATEGORY_WISE_URL: string = "/api/v1/ecommerce/products/category";

    async getTopProducts(numberOfProducts: number): Promise<Product[] | ApiError> {

        const response = await apiRequest.get<Products>(this.BASE_URL, {
            params: {
                page: this.defaultPageNumber,
                limit: this.defaultPageLimit,
            },
        });

        if (response instanceof ApiResponse && response.message) {
            const products = response.data.products;
            products.sort(() => Math.random() - 0.5);
            const featuredproducts = products.slice(0, numberOfProducts);
            return featuredproducts;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }
    }

    async getTopOnSaleProducts(numberOfProducts: number): Promise<Product[] | ApiError> {
        const response = await apiRequest.get<Products>(this.BASE_URL, {
            params: {
                page: this.defaultPageNumber,
                limit: this.defaultPageLimit,
            },
        });
        if (response instanceof ApiResponse && response.message) {
            const products = response.data.products;
            products.sort(() => Math.random() - 0.5);
            const bestSellingProducts: Product[] = [];

            for (let counter = 0; counter < numberOfProducts; counter++) {
                /* Generating random discount percent */
                const discountPercent = generateRandomNumber(10, 20);

                /* Calculating price before discount: ((100 * current price) / (100 - discount percentage)) */
                products[counter].previousPrice = Math.round(
                    (100 * products[counter].price) / (100 - discountPercent)
                );

                /* Pushing to best selling products list */
                bestSellingProducts.push(products[counter]);
            }

            return bestSellingProducts;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }
    }


    async getProducts(pageNumber: number, categoryId?: string): Promise<Products | ApiError> {
        const uri = categoryId ? `${this.CATEGORY_WISE_URL}/${categoryId}` : this.BASE_URL;
        const response = await apiRequest.get<Products>(uri, {
            params: {
                page: pageNumber,
                limit: this.defaultPageLimit,
            },
        });

        if (response instanceof ApiResponse && response.success) {
            const productResponse = response.data;
            return new Products(
                productResponse.products,
                productResponse.totalProducts,
                productResponse.limit,
                productResponse.page,
                productResponse.totalPages,
                productResponse.serialNumberStartFrom,
                productResponse.hasPrevPage,
                productResponse.hasNextPage,
                productResponse.prevPage,
                productResponse.nextPage,
                productResponse.category,
            );
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }
    }

    async getRelatedProducts(categoryId: string, numberOfProducts: number): Promise<Product[] | ApiError> {
        const response = await apiRequest.get<Products>(this.CATEGORY_WISE_URL + `/${categoryId}`);

        if (response instanceof ApiResponse && response.message) {
            const products = response.data.products;
            products.sort(() => Math.random() - 0.5);

            const relatedProducts = products.splice(0, numberOfProducts);

            return relatedProducts;
        } else if (response instanceof ApiResponse) {
            return new ApiError(response.message);
        } else {
            return response;
        }
    }
}

export default new ProductServices();