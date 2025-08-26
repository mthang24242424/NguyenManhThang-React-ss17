import React, { useState } from 'react'

export default function Bai4() {
    const [value, setValue] = useState<string>("");
    const [status, setStatus] = useState<string>("Hiện");
    const handleChange = ()=>{
        setValue("Tiêu đề văn bản")
        setStatus("Ẩn");
    }
  return (
    <div>
      <button onClick={handleChange}>{status}</button>
      <div>{value}</div>
    </div>
  )
}
