
import{useState}from"react"
const products = () => {
    const[products,setProducts]=useState([]);
    const loadproducts = async()=>{
        try{
            const response =await fetch('https://dummyjson.com/products');
            const data = await res.json();
            setproducts(data);
            console.log(data);
        } catch(error){
            console.log('Error:',error);
        }
    };
    useEffect(()=>{
        loadproducts();
    },[]);
    return
    <div>
      Products
    </div>
};

export default products;
