
import React, { useEffect, useReducer, useState,} from 'react'
import InputBox from './InputBox'
import Button from './Button'
import useCurrencyInfo from '../Hooks/useCurrencyInfo'


function Bg() {

  
  const [fromValue, setFrom] = useState(0)
  const [toValue, setTo] = useState(0)
  const [CurfromValue, setCurfromValue] = useState('usd')
  const [CurtoValue, setCurtoValue] = useState('usd')
  const Cur= useCurrencyInfo(CurfromValue)
  
  function changeFromValue(from) {
    setFrom(prev=>from);
  }
  function changeToValue(to) {
    setTo(to);
  }
  function clickSwap(){
    setFrom(toValue);
    setTo(fromValue);
    setCurfromValue(CurtoValue);
    setCurtoValue(CurfromValue);
  }
  function changeFromCurVal(Currency){
    setCurfromValue(Currency);
  }
  function changeToCurVal(Cur){
    setCurtoValue(Cur);
  }

  // const clickConvert = () => {
  //      setTo(Number(fromValue* Cur[CurtoValue]))
  // }

  useEffect(()=>{
    setTo(Number(fromValue * Cur[CurtoValue]));
  },[fromValue, Cur, CurtoValue])

  const swapClassName = "border-2 border-white absolute  z-20 bg-blue-500 rounded-md p-1 w-20 h-10 active:scale-90"
  const convertClassName = " bg-blue-500 rounded-md p-1 w-8/12 active:scale-90"


  return (
    <>
      <div className='bg-gray-400 h-8/12 p-6 w-9/12 sm:h-96 sm:w-8/12 flex flex-col gap-4 justify-center items-center rounded-xl bg-opacity-70'>
        <InputBox fromOrTo='From'
          Value={fromValue}
          change={changeFromValue}
          changeCur={changeFromCurVal}
          optCur={CurfromValue}
          Cur={Cur}
          readOnly={false}
        />
        <Button class={swapClassName} content="Swap"
          Click={() => clickSwap()}
        />
        <InputBox fromOrTo='To'
          Value={toValue}
          change={changeToValue}
          changeCur={changeToCurVal}
          Cur={Cur}
          optCur={CurtoValue}
          readOnly={true}
        />
        {/* <Button
          class={convertClassName} content="Convert"
          Click={clickConvert}
        /> */}
      </div>
    </>
  )
}

export default Bg
