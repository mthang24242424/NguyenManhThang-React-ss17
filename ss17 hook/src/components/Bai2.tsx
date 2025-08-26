import React, { useState } from 'react'

export default function Bai2() {
    const [product] = useState({
        id: 1,
        name: "Coca cola",
        price: 1000,
        quantity: 10
    })
  return (
    <div>
        <div>Thông tin sản phẩm</div>
        <div>Id: {product.id}</div>
        <div>Name: {product.name}</div>
        <div>Price: {product.price}</div>
        <div>Quantity: {product.quantity}</div>
    </div>

  )
}
