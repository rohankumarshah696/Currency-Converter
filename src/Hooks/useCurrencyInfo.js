import axios from 'axios'
import React, { useEffect, useState } from 'react'

function useCurrencyInfo(cur) {

  const [data, setData]= useState({})
  useEffect(()=>{
    axios.get(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${cur}.json`).then(res=> 
      setData(res.data[cur]))
    console.log(data)
  },[cur])
  return data;
}

export default useCurrencyInfo

