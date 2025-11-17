import { COMPANY_GURANTEE_LIST } from "../../../../data/applicationData"
import CompantGuaranteeList from "./CompanyGuaranteeList"

function CompanyGuaranteeListContainer() {
  return (
   <CompantGuaranteeList gurantees={COMPANY_GURANTEE_LIST}/>
  )
}

export default CompanyGuaranteeListContainer
