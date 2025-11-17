import  { useState } from 'react'
import { useTranslation } from 'react-i18next';
import type { ForgotPasswordFields } from '../../../constants';
import AuthService from '../../../utilityServices/authServices/AuthService';
import ApiResponse from '../../../apis/apiResponse';
import ForgotPasswordModal from '../presentation/ForgotPasswordModal';
import FeedbackModal from '../../feedbackmodal/FeedbackModal';

interface ForgotPasswordModalContainerProps {
  hideModal(): void;
}

function ForgotPasswordModalContainer(props: ForgotPasswordModalContainerProps) {
    const { hideModal } = props;
      const { t } = useTranslation();
        const [isLoading, setIsLoading] = useState(false);

  /* If there is any error from the API */
  const [apiErrorMessage, setApiErrorMessage] = useState("");
    const [isEmailSentModalShown, setIsEmailSentModalShown] = useState(false);

  const forgotPasswordSubmitHandler = async (fields: ForgotPasswordFields) => {
     setIsLoading(true);
    setApiErrorMessage("");
 const response = await AuthService.forgotPassword(fields);

    setIsLoading(false);
     if (response instanceof ApiResponse) {
      setIsEmailSentModalShown(true);
    } else {
      /* Setting the error message */
      setApiErrorMessage(
        response.errorResponse?.message || response.errorMessage
      );
    }

  }

  return (
   <>
   {
    isEmailSentModalShown ?(
        <FeedbackModal
         messageType="SUCCESS"
            message={t("passwordResetEmailSent")}
            hideModal={hideModal}
          />
    ):(
         <ForgotPasswordModal
            hideModal={hideModal}
            isLoading={isLoading}
            apiErrorMessage={apiErrorMessage}
            forgotPasswordSubmitHandler={forgotPasswordSubmitHandler}
          />
    )

   }
   </>
  )
}

export default ForgotPasswordModalContainer
