import { useState } from "react";
function Aside(){
    const [city,setCity]=useState("");
    const [product,setProduct] = useState("");
    const ChangeCity = (e) =>{
        setCity(e.target.value);
    }
    const ChangeProduct =(e)=>{
        setProduct(e.target.value)
    }

    return(
        <aside>
            <h4 className="font-bold">Выберите город:{city}</h4>
            <select id="id-city" onChange={ChangeCity} >
                <option value="Караганда">Караганда</option>
                <option value="Алматы">Алматы</option>
                <option value="Нур-Султан">Нур-Султан</option>
            </select> 
            <h4 className="font-bold" id="aside-h4">Категория вещей: {product}</h4>
            <select id="id-product" onChange={ChangeProduct}>
                <option value="одежда">одежда</option>
                <option value="обувь">обувь</option>
                <option value="аксессуары">аксессуары</option>
                <option value="электроника">электроника</option>
            </select>
            <img  id="img-aside" src="./src/assets/picture.png" alt="картинка для aside" />
        </aside>
    )
}export default Aside;