import { BUTTON_TYPES, DropdownTypes, LinkTypes, MIN_USERNAME_LENGTH, REGEX_PATTERNS, type DropdownItem, type SignupFormFields } from '../../../../constants';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import Text from '../../../../components/commonComponents/Text';
import Button from '../../../../components/commonComponents/Button';
import ErrorMessage from '../../../../components/commonComponents/ErrorMessage';
import Input from '../../../../components/commonComponents/Input';
import Links from '../../../../components/commonComponents/Links';
import DropDown from '../../../../components/commonComponents/DropDown';
import { roleItems } from '../../../../data/applicationData';

interface SignupProps {
  apiError?: string;
  isLoading?: boolean;
  signupClickHandler(inputData: SignupFormFields): void;
  loginClickHandler(): void;
  isSignedUp: boolean;
}

function Signup(props: SignupProps) {
     const {
    apiError = "",
    isLoading = false,
    loginClickHandler,
    signupClickHandler,
    isSignedUp = false,
  } = props;

   const { t } = useTranslation();

     const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SignupFormFields>();

  if (isSignedUp) {
    return (
      <div
        className={`flex flex-col p-4 lg:p-0`}
      >
        <Text className="capitalize text-2xl tracking-wider font-poppinsMedium self-center lg:self-auto">
          {t("signup")}
        </Text>
        <Text className="capitalize mt-6 self-center lg:self-auto">
          {t("signupSuccessful")}
        </Text>
        <div dir={'ltr'} className="self-center lg:self-auto">
          <Button
            className="capitalize w-fit px-4 py-2 mt-12"
            buttonType={BUTTON_TYPES.primaryButton}
            onClickHandler={loginClickHandler}
          >
            <Text>{t("proceedToLogin")}</Text>
          </Button>
        </div>
      </div>
    );
  }
  return (
   <form
    className='flex flex-col p-4 lg:p-0'
    onSubmit={handleSubmit(signupClickHandler)}
    >

      <Text className="capitalize text-2xl tracking-wider font-poppinsMedium self-center lg:self-auto">
        {t("signup")}
      </Text>
       <Text className="capitalize mt-6 self-center lg:self-auto">
        {t("enterYourDetailsBelow")}
      </Text>
       {apiError && (
        <ErrorMessage
          className="text-sm mt-1"
          errorIconClassName="w-4 h-4"
          message={apiError}
        />
      )}

      <Input
      placeholder={t("email")}
      type="text"
      className='mt-12 placeholder:capitalize'
       autoComplete="username"
        errorMessage={errors.email?.message || ""}
        {...register("email",{
            required: t("emailIsRequired"),
            validate: {
            matchPattern: (value) =>
              REGEX_PATTERNS.emailPattern.test(value) ||
              t("invalidEmailAddress"),
          },

        })}
      />

      <Input
      placeholder={t('username')}
      type='text'
      className="mt-10 placeholder:capitalize"
        autoComplete="username"
        errorMessage={errors.username?.message || ""}
        {...register("username",{ required: t("usernameIsRequired"),
            validate: (value)=>{
                if(value.length < MIN_USERNAME_LENGTH){
              return t("usernameMustBeThreeCharactersLong")
            }
            }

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
        placeholder={t("confirmPassword")}
        type="password"
        className="mt-10 placeholder:capitalize"
        autoComplete="current-password"
        errorMessage={errors.confirmPassword?.message || ""}
        {...register("confirmPassword", {
          required: t("passwordIsRequired"),
          validate: (confirmPasswordValue: string) => {
            if (watch("password") !== confirmPasswordValue) {
              return t("passwordsDontMatch");
            }
          },
        })}
      />


      <DropDown
      type={DropdownTypes.borderedLightBg}
  itemsList={roleItems}
  label={t("role")}
  errorMessage={errors.role?.message || ""}
        onChange={(item: DropdownItem) => {
          // item = { id: "ADMIN", text: "Admin" }
          {
            if (!item.id) return;                       // guard
            setValue("role", String(item.text));          // convert number also
          }
        }}
      />

{/* RHF validation (hidden input) */}
<input
  type="hidden"
  {...register("role", { required: t("roleIsRequired") })}
/>
        <div
        className={`flex justify-between items-center mt-10 `}
      >
        <Button
          className="px-4 py-2 capitalize"
          type="submit"
          buttonType={BUTTON_TYPES.primaryButton}
          onClickHandler={() => {}}
          isLoading={isLoading}
        >
          <span>{t("signup")}</span>
        </Button>
      </div>

      <Links
        text={t("alreadyHaveAnAccountLogin")}
        linkType={LinkTypes.red}
        onClick={loginClickHandler}
        className="capitalize mt-4"
      />

    </form>
  )
}

export default Signup
