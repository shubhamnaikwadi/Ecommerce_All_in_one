import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { BUTTON_TYPES, REGEX_PATTERNS, type ForgotPasswordFields } from '../../../constants';
import Modal from '../../../components/commonComponents/Modal';
import Text from '../../../components/commonComponents/Text';
import ErrorMessage from '../../../components/commonComponents/ErrorMessage';
import Input from '../../../components/commonComponents/Input';
import Button from '../../../components/commonComponents/Button';

interface ForgotPasswordProps {
    forgotPasswordSubmitHandler(fields: ForgotPasswordFields): void;
    isLoading?: boolean;
    apiErrorMessage?: string;
    hideModal(): void;
}

function ForgotPasswordModal(props: ForgotPasswordProps) {
    const {
        forgotPasswordSubmitHandler,
        isLoading = false,
        apiErrorMessage = "",
        hideModal,
    } = props;

    const { t } = useTranslation();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordFields>();

    return (
        <Modal>
            <div className="flex flex-col gap-y-6 mt-2">
                <Text className="capitalize">
                    {t("enterYourDetailsBelow")}
                </Text>

                {apiErrorMessage && (
                    <ErrorMessage
                        message={apiErrorMessage}
                        errorIconClassName="w-4 h-4"
                    />
                )}
                <form
                    className="flex flex-col gap-y-8"
                    onSubmit={handleSubmit(forgotPasswordSubmitHandler)}
                >
                    <Input
                        placeholder={t("email")}
                        autoComplete="email"
                        type="email"
                        className="placeholder:capitalize"
                        errorMessage={errors.email?.message || ""}
                        {...register("email", {
                            required: t("thisFieldIsRequired"),
                            validate: {
                                matchPattern: (value) =>
                                    REGEX_PATTERNS.emailPattern.test(value) ||
                                    t("invalidEmailAddress"),
                            },
                        })}
                    />
                    <div className="flex flex-col gap-y-4">
                        <Button
                            type="submit"
                            buttonType={BUTTON_TYPES.primaryButton}
                            className="flex justify-center uppercase px-12 py-1"
                            onClickHandler={() => { }}
                            isLoading={isLoading}
                        >
                            <span>{t("submit")}</span>
                        </Button>

                        {!isLoading && (
                            <Button
                                buttonType={BUTTON_TYPES.secondaryButton}
                                className="flex justify-center uppercase px-12 py-1"
                                onClickHandler={hideModal}
                            >
                                <span>{t("cancel")}</span>
                            </Button>
                        )}
                    </div>
                </form>
            </div>


        </Modal>
    )
}

export default ForgotPasswordModal
