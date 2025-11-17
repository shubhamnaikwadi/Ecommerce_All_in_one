import { useMemo } from 'react'
import { useAppSelector } from '../../store/store';
import { TOAST_MESSAGE_TYPES } from '../../constants';
import TickIcon from '../icons/TickIcon';
import ErrorIcon from '../icons/ErrorIcon';

interface ToastMessageProps {
  className?: string;
}

function ToastMessage(props:ToastMessageProps) {
  const {className} = props;
  const message = useAppSelector((state)=>{ return state.toastMessage})
  const isSuccessMessage = useMemo(()=>{
    if(message.type === TOAST_MESSAGE_TYPES.success){
      return true;
    }
    return false;
  },[message])

  
  return (
   <>
   {message.type && (
    <div className={`z-20 fixed top-20 flex justify-center items-center w-full ${className}`}>
       <div
            className={`flex items-center justify-between px-14 py-2 gap-x-2 shadow-xl rounded bg-[#dbd7d7]`}
            dir={ "ltr"}
          >
            {isSuccessMessage ? (
              <TickIcon
                className="w-4 h-4 text-zinc-50"
                circleProps={{
                  className: "fill-green-700",
                  cx: 25,
                  cy: 25,
                  r: 25,
                }}
              />
            ) : (
              <ErrorIcon className="w-4 h-4 text-darkRed" />
            )}
            <span className="capitalize text-sm">
              {message.message}
            </span>
          </div>
    </div>
   )}
   </>
  )
}

export default ToastMessage
