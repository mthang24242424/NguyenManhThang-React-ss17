import React, { useState } from 'react'

export default function Bai1() {
    const [name] = useState<string>("Nguyễn Văn A")
  return (
    <div>
      Họ và tên: {name}
    </div>
  )
}
