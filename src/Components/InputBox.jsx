import React, { useId, useState } from 'react'

function InputBox({
  fromOrTo,
  Value,
  change,
  Cur,
  changeCur,
  optCur,
  readOnly
}) {

  const [value, setValue] = useState(0)

  return (
    <div className='flex flex-col h-fit w-fit p-6 justify-center items-center relative rounded-xl md:h-32 md:w-8/12 bg-white text-gray-600 opacity-100'>
      <div className='md:absolute  md:left-0  md:m-4 text-xl flex flex-col'>
        <span className='mx-2'>{fromOrTo}</span>
        <input
          type='number'
          value={Value}
          onChange={e => change(e.target.value)}
          inputMode='numeric'
          readOnly={readOnly}
          className='p-1 w-9/12 border-black border rounded-sm'
          onKeyDown={(e) => {
            if (["e", "E", "+", "-"].includes(e.key)) {
              e.preventDefault();
            }
          }}
        />
      </div>
      <div
        className='md:absolute md:right-0  md:m-4 text-xl flex flex-col'>
        <span
          className='scale-75'>Currency Type</span>
        <select
          className=' mx-2 p-1 border-black border rounded-sm'
          value={optCur}
          onChange={e => changeCur(e.target.value)}
        >
          {Object.keys(Cur).map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default InputBox
