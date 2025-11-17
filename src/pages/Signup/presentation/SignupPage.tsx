import { BREAKPOINTS, PUBLIC_IMAGE_PATHS } from '../../../constants';
import useBreakpointCheck from '../../../hooks/useBeakpointCheck';
import Image from '../../../components/commonComponents/Image';
import SignupContainer from '../widget/container/SignupContainer';

function SignupPage() {
    const isLG = useBreakpointCheck(BREAKPOINTS.lg);
  return (
    <div
      className={`px-2 py-4 lg:px-10 lg:flex lg:items-center`}
    >
      {isLG && (
        <Image
          src={PUBLIC_IMAGE_PATHS.loginSideImage}
          alt="Login"
          backupImageSrc=""
          className="w-2/5 h-2/5 rounded"
        />
      )}
      <div className={`flex-1  "lg:ml-32`}>
        <SignupContainer />
      </div>
    </div>
  )
}

export default SignupPage
