import { useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  decreaseQty,
  deleteProduct,
} from "../app/features/cart/cartSlice";

const Cart = () => {
  const { cartList } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const totalPrice = cartList.reduce(
    (price, item) => price + item.qty * item.price,
    0
  );
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
<section className="cart-items">
<Container>
<Row className="justify-content-center">
<Col md={8}>
{cartList.length === 0 && (
<h1 className="no-items product">No Items are add in Cart</h1>
)}
{cartList.map((item) => {
const productQty = item.price * item.qty;
  return (
    <div className="cart-list" key={item.id}>
      <Row>
    <Col className="image-holder" sm={4} md={3}>
    <img src={item.imgUrl} alt="" />
    </Col>
    <Col sm={8} md={9}>
    <Row className="cart-content justify-content-center">
      <Col xs={12} sm={9} className="cart-details">
        <h3>{item.productName}</h3>
        <h4>
          ${item.price}.00 * {item.qty}
          <span>${productQty}.00</span>
        </h4>
        </Col>
        <Col xs={12} sm={3} className="cartControl">
          <button
            className="incCart"
            onClick={() =>
              dispatch(addToCart({ product: item, num: 1 }))
            }
          >
           <img src="https://raw.githubusercontent.com/twbs/icons/dfc7bdc1bf536ac631ec12c8592e4d7bcd1d0ee9/icons/plus-lg.svg"alt="plus"/>
          </button>
        < button
          className="desCart"
          onClick={() => dispatch(decreaseQty(item))}
          >
          <img src="https://raw.githubusercontent.com/twbs/icons/dfc7bdc1bf536ac631ec12c8592e4d7bcd1d0ee9/icons/file-minus.svg"alt="minus"/>
          </button>
          </Col>
          </Row>
        </Col>
        <button
          className="delete"
          onClick={() => dispatch(deleteProduct(item))}
        >
          <img src="https://img.icons8.com/?size=50&id=8112&format=png"alt="delete"/>
        </button>
      </Row>
    </div>
  );
})}
</Col>
<Col md={4}>
<div className="cart-total">
  <h2>Cart Summary</h2>
  <div className=" d_flex">
    <h4>Total Price :</h4>
    <h3>${totalPrice}.00</h3>
  </div>
</div>
</Col>
</Row>
</Container>
</section>
);
};

export default Cart;
