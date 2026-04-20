import { useEffect, useRef, useState } from 'react'
import './App.css'

const OTP_DIGIT_COUNT = 6

function App() {

  const [otpInputArr,setOtpInputArr] = useState(new Array(OTP_DIGIT_COUNT).fill(""))
  const inputRef = useRef([]);

  useEffect(()=>{
      inputRef?.current[0]?.focus();
  },[])

  const handleOnChange = (value,index) =>{
    if(isNaN(value)) return;
    const newValue = value?.trim().slice(-1);
    const newArrValue = [...otpInputArr];
    newArrValue[index] = newValue;
    setOtpInputArr(newArrValue)
    newValue && inputRef?.current[index+1]?.focus() 
  }

  const handleOnKeyUp = (e,index) => {
    if(!e.target.value && e.key === "Backspace"){
     inputRef?.current[index-1]?.focus();
    }
  }

  return (
    <>
      <div className='App'>
       <h1>OTP Input</h1>
       {otpInputArr?.map((otpInput,index)=>{
          return (
          <input 
            type='text' 
            className='otpInput' 
            key={index} 
            ref={(input) => inputRef.current[index]= input}
            value={otpInput[index]}
            onChange={(e)=> handleOnChange(e.target.value,index)}
            onKeyDown={(e)=> handleOnKeyUp(e,index)}
          />
          )
       })}
      </div>
    </>
  )
}

export default App
 