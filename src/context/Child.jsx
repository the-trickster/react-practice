import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from './CreateContext';

function Child() {
    const theme = useContext(ThemeContext);

  return (
    <div>Child


        <h2>Theme is {theme}</h2>
    </div>
  )
}

export default Child