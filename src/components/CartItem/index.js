import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'
import {FaRupeeSign} from 'react-icons/fa'

import CartContext from '../../context/CartContext'

import './index.css'

const CartItem = props => (
  <CartContext.Consumer>
    {value => {
      const {deleteCartItem, addQuantity, decreaseQuantity} = value

      const {cartItemDetails} = props

      const {id, name, quantity, cost, imageUrl} = cartItemDetails

      const onDeleteCartItem = () => {
        deleteCartItem(id)
      }

      const onIncreaseQuantity = () => {
        addQuantity(id)
      }

      const onDecreaseQuantity = () => {
        decreaseQuantity(id)
      }

      return (
        <li data-testid="cartItem" className="cart-item">
          <div className="cart-item-lg-view">
            <img src={imageUrl} alt={name} className="cart-product-image" />

            <h1 className="cart-product-lg-title">{name}</h1>
          </div>

          <div className="cart-item-details-container">
            <h1 className="cart-product-title">{name}</h1>

            <div className="cart-quantity-container">
              <button
                type="button"
                data-testid="decrement-quantity"
                className="cart-item-controller-button"
                onClick={onDecreaseQuantity}
              >
                <BsDashSquare size={16} />
              </button>

              <p data-testid="item-quantity" className="cart-quantity">
                {quantity}
              </p>

              <button
                type="button"
                data-testid="increment-quantity"
                className="cart-item-controller-button"
                onClick={onIncreaseQuantity}
              >
                <BsPlusSquare size={16} />
              </button>
            </div>

            <div className="total-price-delete-container">
              <p className="cart-total-price">
                <FaRupeeSign />
                {cost * quantity}.00
              </p>
            </div>
          </div>

          <div className="cart-quantity-lg-container">
            <button
              type="button"
              data-testid="decrement-quantity"
              className="cart-item-controller-button"
              onClick={onDecreaseQuantity}
            >
              <BsDashSquare size={16} />
            </button>

            <p data-testid="item-quantity" className="cart-quantity">
              {quantity}
            </p>

            <button
              type="button"
              data-testid="increment-quantity"
              className="cart-item-controller-button"
              onClick={onIncreaseQuantity}
            >
              <BsPlusSquare size={16} />
            </button>
          </div>

          <div className="total-price-lg-delete-container">
            <p className="cart-total-price">
              <FaRupeeSign />
              {cost * quantity}.00
            </p>
          </div>

          <button
            type="button"
            className="delete-button"
            onClick={onDeleteCartItem}
          >
            <AiFillCloseCircle size={20} />
          </button>
        </li>
      )
    }}
  </CartContext.Consumer>
)

export default CartItem
