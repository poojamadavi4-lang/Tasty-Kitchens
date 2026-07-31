import Header from '../Header'
import Footer from '../Footer'
import CartListView from '../CartListView'
import CartTotal from '../CartTotal'
import EmptyCartView from '../EmptyCartView'
import CartContext from '../../context/CartContext'

import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const showEmptyView = cartList.length === 0

      return (
        <>
          <Header activeTab="CART" />

          <div className="cart-container">
            <div className="cart-details-container">
              {showEmptyView ? (
                <EmptyCartView />
              ) : (
                <>
                  <div className="cart-headings-container">
                    <p className="cart-headings">Item</p>
                    <p className="cart-headings quantity">Quantity</p>
                    <p className="cart-headings price">Price</p>
                    <p className="cart-headings remove">Remove</p>
                  </div>

                  <CartListView />

                  <CartTotal />
                </>
              )}
            </div>
          </div>

          <Footer />
        </>
      )
    }}
  </CartContext.Consumer>
)

export default Cart
