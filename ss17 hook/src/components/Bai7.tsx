import React ,{ useState }from 'react'

export default function Bai7() {
    const [city, setCity] = useState<string>("");

    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setCity(event.target.value);
    }
  return (
    <div>
        <div>
            Thành phố: {city}
        </div>
        <select value={city} onChange={handleChange}>
            <option value="">-- Chọn thành phố --</option>
            <option value="Hà Nội">Hà Nội</option>
            <option value="Hà Nam">Hà Nam</option>
            <option value="Ninh Bình">Ninh Bình</option>
            <option value="Thanh Hóa">Thanh Hóa</option>
        </select>
      
    </div>
  )
}
