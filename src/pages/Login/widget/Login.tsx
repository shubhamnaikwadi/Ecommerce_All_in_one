import { BUTTON_TYPES, LinkTypes, REGEX_PATTERNS, type LoginFormFields } from '../../../constants';
import { useForm } from "react-hook-form";
import Text from '../../../components/commonComponents/Text';
import { useTranslation } from 'react-i18next';
import ErrorMessage from '../../../components/commonComponents/ErrorMessage';
import Input from '../../../components/commonComponents/Input';
import Button from '../../../components/commonComponents/Button';
import Links from '../../../components/commonComponents/Links';
import GoogleIcon from '../../../components/icons/GoogleIcon';
import DropDown from '../../../components/commonComponents/DropDown';

interface LoginProps {
    loginClickHandler(inputData: LoginFormFields): void;
    googleLoginClickHandler(): void;
    forgotPasswordClickHandler(): void;
    signupClickHandler(): void;
    isLoading?: boolean;
    apiError?: string;
}


function Login(props: LoginProps) {
    const {
        loginClickHandler,
        googleLoginClickHandler,
        forgotPasswordClickHandler,
        signupClickHandler,
        isLoading = false,
        apiError = "",
    } = props;

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormFields>();

    const { t } = useTranslation();



    return (
            <form
                className="flex flex-col p-4 lg:p-0"
                onSubmit={handleSubmit(loginClickHandler)}
            >
                <Text className="capitalize text-2xl tracking-wider font-poppinsMedium self-center lg:self-auto">
                    {t("login")}
                </Text>
                <Text className="capitalize mt-6 self-center lg:self-auto">
                    {t("enterYourDetailsBelow")}
                </Text>

                {apiError &&
                    (
                        <ErrorMessage
                            className="text-sm mt-1"
                            errorIconClassName="w-4 h-4"
                            message={apiError}
                    />
                    )}
                <Input
                    placeholder={t("email")}
                    type="text"
                    className="mt-12 placeholder:capitalize"
                    autoComplete="username"
                    errorMessage={errors.email?.message || ""}
                    {...register("email", {
                        required: t("emailIsRequired"),
                        validate: {
                            matchPattern: (value) =>
                                REGEX_PATTERNS.emailPattern.test(value) ||
                                t("invalidEmailAddress"),
                        },
                    })}
                />

                <Input
                    placeholder={t("password")}
                    type="password"
                    className="mt-10 placeholder:capitalize"
                    autoComplete="current-password"
                    errorMessage={errors.password?.message || ""}
                    {...register("password", { required: t("passwordIsRequired") })}
                />

                 <Input
                    placeholder={t("password")}
                    type="password"
                    className="mt-10 placeholder:capitalize"
                    autoComplete="current-password"
                    errorMessage={errors.password?.message || ""}
                    {...register("password", { required: t("passwordIsRequired") })}
                />

                 <div
        className={`flex justify-between items-center mt-10`}
        dir={'ltr'}
      >
         <Button
          className="px-4 py-2 capitalize"
          type="submit"
          buttonType={BUTTON_TYPES.primaryButton}
          onClickHandler={() => {}}
          isLoading={isLoading}
        >
          <span>{t("login")}</span>
        </Button>

        <Links
          text={t("forgotPassword")}
          linkType={LinkTypes.red}
          onClick={forgotPasswordClickHandler}
          className="capitalize"
        />
      </div>
       <Button
        className={`px-4 py-2 capitalize mt-4 flex justify-center items-center gap-4 `}
        type="button"
        buttonType={BUTTON_TYPES.secondaryButton}
        onClickHandler={googleLoginClickHandler}
      >
        <>
          <GoogleIcon className="w-6 h-6" />
          <span>{t("signInWithGoogle")}</span>
        </>
      </Button>

      <Links
        text={t("dontHaveAnAccountSignUp")}
        linkType={LinkTypes.red}
        onClick={signupClickHandler}
        className="capitalize mt-4"
      />
     </form>

    )
}

export default Login
