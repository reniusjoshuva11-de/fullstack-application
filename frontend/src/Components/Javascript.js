import React from 'react'

const Javascript = () => {
    //const data=<h1>Hello World</h1>
    let name="Gokul Jangid"
    let login=false
  return (
    <div>
        {name}
        {login && <p>Hello World</p>}
    </div>
  )
}

export default Javascript