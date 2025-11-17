import type { Categories, Category } from '../../components/categorylist/CategoryTypes';
import { apiRequest } from '../../../../apis/apiRequest';
import ApiResponse from '../../../../apis/apiResponse';
import ApiError from '../../../../apis/apiError';

class CategoryService {
    defaultPageNumber: number =1;
    defaultLimit: number =10;
    BASE_URL: string ="/api/v1/ecommerce/categories";

    async getAllCategoriesAsync(
        callback: (data: Category[] , isDone: boolean , errorMessage?: ApiError) => void
    ){
        let pageNumberCounter = this.defaultPageNumber;
        const result = await apiRequest.get<Categories>(this.BASE_URL,{
            params:{
                page:pageNumberCounter,
                limit: this.defaultLimit
            }
        })
        
        if(result instanceof ApiResponse && result.success){
            const totalPages = 
            pageNumberCounter++;

            let requestsPending = totalPages - pageNumberCounter+1; // -1 because we already fetched the first page

            if(!requestsPending){
                return callback(result.data.categories,true);
            }else{
                callback(result.data.categories,false);
            }

            for(let counter = pageNumberCounter; counter <= totalPages; counter++){
                apiRequest.get<Categories>(this.BASE_URL,{
                    params:{
                        page:counter,
                        limit: this.defaultLimit
                    }
                }).then((res)=>{
                    requestsPending--;
                    if(!(res instanceof ApiResponse && res.success)){
                        return res instanceof ApiError
                        ? callback([],true,res):
                        callback([],true, new ApiError(res.message));
                    }
                    else if (!requestsPending){
                        return callback(res.data.categories,true);
                    }else{
                        callback(res.data.categories,false);    
                    }
                }
            
                );
                    
        }}else{
            return result instanceof ApiError
            ? callback([],true,result):
            callback([],true, new ApiError(result.message));
        }
    }
    
}

export default new CategoryService();

// 💡 3. Why the return?

// We write return in front of callback() because:

// It stops the function immediately after calling callback()

// It avoids executing any code below it accidentally

// But the return value of callback() itself is ignored —
// the function doesn’t return a useful value (it just calls the callback).