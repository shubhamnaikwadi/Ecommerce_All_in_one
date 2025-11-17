import { useTranslation } from 'react-i18next';
import Modal from '../../components/commonComponents/Modal';
import TickIcon from '../../components/icons/TickIcon';
import ErrorMessage from '../../components/commonComponents/ErrorMessage';

interface FeedbackModalProps {
  messageType: "SUCCESS" | "ERROR";
  message: string;
  hideModal(): void;
}

function FeedbackModal (props: FeedbackModalProps) {
  const { messageType, message, hideModal } = props;
  const { t } = useTranslation();
  return (
    <Modal
      className="px-12 py-8"
      primaryButtonText={t("ok")}
      primaryButtonHandler={hideModal}
      primaryButtonClassname="uppercase"
    >
        <div className="flex items-center justify-center">
        {messageType === "ERROR" && (
          <ErrorMessage
            message={message}
            errorIconClassName="w-4 h-4"
            className="text-sm capitalize"
          />
        )}
        {messageType === "SUCCESS" && (
          <div className={`flex items-center`}>
            <TickIcon
              className="w-4 h-4 text-zinc-50"
              circleProps={{
                className: "fill-green-700",
                cx: 25,
                cy: 25,
                r: 25,
              }}
            />
            <span
              className={`text-sm text-green-700 font-poppinsMedium capitalize ${
                "ml-2"
              }`}
            >
              {message}
            </span>
          </div>
        )}
      </div>

    </Modal>
  )
}

export default FeedbackModal
