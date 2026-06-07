import { useSelector } from "react-redux";


export const Cart=(()=>{
 
const cartItemscurrent = useSelector(
    (state) => state.cart.cartItems
  );


  const handleincre=(price)=>
{
price=price*quantity;
return price;
}

    console.log("cartitems",cartItemscurrent);

return(
<div>
<p>
    welcome to cart
</p>
 {cartItemscurrent.map((item) => (
        <div key={item.id}>
          <img
            src={item.thumbnail}
            alt={item.title}
            width="100"
          />
          <h3>{item.title}</h3>
          <p>₹{item.price}</p>
<p>Quantity</p>
<button onClick={()=>handleincre(item.price)}>
    +
</button>
<button>
    -
</button>

        </div>
      ))}
</div>
    )
})