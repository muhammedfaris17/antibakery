import React from 'react'

              const arr =["faris","favas","ubaid","thomson"]


const Header = () => {


  return (
    <header className='bg-red-600'>
     {arr.map(function links(e){

      return e

     })}
    </header>
  )
}

export default Header