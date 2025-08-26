import React, { useState } from 'react'

export default function Bai6() {
    const [char, setChar] = useState<number>(0)
    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) =>{
        setChar(event.target.value.length);
    }
  return (
    <div>
      <textarea name="char" id="" onChange={handleChange}></textarea>
      <div>Số kí tự: {char}</div>
    </div>
  )
}
