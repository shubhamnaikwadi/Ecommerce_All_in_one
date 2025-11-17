import CategoryListContainer from '../components/categorylist/CategoryListContainer'
import FeaturedProductListContainer from '../components/featuredproductslist/FeaturedProductListContainer'
import CompanyGuaranteeListContainer from '../components/companyListContainer/CompanyGuaranteeListContainer'
import ExploreProductListContainer from '../components/ExploreProductList/ExploreProductListContainer'

function HomePage() {
  return (
    <div className="home-page px-2 py-4 lg:px-10 lg:py-6">
      <div className={'mt-20'}>
        <CategoryListContainer />
      </div>
      <div className="mt-20">
        <FeaturedProductListContainer />
      </div>
       <div className="mt-20">
        <ExploreProductListContainer />
      </div>
       <div className="mt-20">
        <CompanyGuaranteeListContainer />
      </div>
    </div>
  )
}

export default HomePage
