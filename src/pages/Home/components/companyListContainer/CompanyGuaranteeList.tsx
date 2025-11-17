import type { COMPANY_GURANTEE } from "../../../../constants";
import CompanyGurantee from "./CompanyGurantee";

interface CompantGuaranteeListProps {
    gurantees: COMPANY_GURANTEE[];
}
function CompantGuaranteeList(props: CompantGuaranteeListProps) {
    const {gurantees} = props;
  return (
    <div className={`flex flex-col lg:flex-row lg:justify-around`}>
        {gurantees.map((gurantee) => (
            <div key={gurantee.id} className="mb-8 lg:mb-0">
                <CompanyGurantee
                    id={gurantee.id}
                    icon={gurantee.icon}
                    headingKey={gurantee.headingKey}
                    descriptionKey={gurantee.descriptionKey} 
                />
                </div>
        ))}
    </div>
  )
}

export default CompantGuaranteeList
