import React, { useState } from 'react'

export default function Bai3() {
    const [color, setColor] = useState<string>("")
   const handleChange = () =>{
        setColor ("red")
    }
  return (
    <div>
      <div style={{color: color}}>Tiêu đề văn bản</div>
      <button onClick={handleChange}>Thay đổi màu</button>
    </div>
  )
}
