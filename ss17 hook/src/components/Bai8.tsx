import React, { useState } from 'react'

export default function Bai8() {
  const [favourites, setFavourites] = useState<string[]>([])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    if (event.target.checked) {
      setFavourites([...favourites, value])
    } else {
      setFavourites(favourites.filter(item => item !== value))
    }
  }

  return (
    <div>
      <div>
        Sở thích: {JSON.stringify(favourites)}
      </div>
      <label>
        <input type="checkbox" value="Đi chơi" onChange={handleChange} />
        Đi chơi
      </label>
      <br />
      <label>
        <input type="checkbox" value="Code" onChange={handleChange} />
        Code
      </label>
      <br />
      <label>
        <input type="checkbox" value="Bơi lội" onChange={handleChange} />
        Bơi lội
      </label>
      <br />
      <label>
        <input type="checkbox" value="Nhảy dây" onChange={handleChange} />
        Nhảy dây
      </label>
    </div>
  )
}
