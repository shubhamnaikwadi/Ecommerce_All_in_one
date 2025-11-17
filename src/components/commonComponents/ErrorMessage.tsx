import ErrorIcon from "../icons/ErrorIcon";

interface ErrorMessageProps {
    message: string;
    className?: string;
    errorIconClassName?: string;
    isErrorIconShown?: boolean;
}


const ErrorMessage = (props: ErrorMessageProps) => {
    const { message, className = "", errorIconClassName = "w-8 h-8", isErrorIconShown = true } = props;

     return (
        <div className={`flex items-center text-darkRed ${className}`} dir={'ltr'}>
            {
                isErrorIconShown &&
                <ErrorIcon className={errorIconClassName} />
            }
            <span className={`capitalize ml-4`}>{message}</span>
        </div>
    )
}


export default ErrorMessage;
