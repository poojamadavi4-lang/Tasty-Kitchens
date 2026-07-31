import {Component} from 'react'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {ImStarFull} from 'react-icons/im'
import {FaRupeeSign} from 'react-icons/fa'

import CartContext from '../../context/CartContext'

import './index.css'

class FoodItem extends Component {
  state = {
    quantity: 0,
  }

  onClickAdd = addCartItem => {
    const {foodItemDetails} = this.props

    this.setState(
      {
        quantity: 1,
      },
      () => {
        addCartItem({
          ...foodItemDetails,
          quantity: 1,
        })
      },
    )
  }

  onIncrease = addQuantity => {
    const {foodItemDetails} = this.props

    this.setState(
      prevState => ({
        quantity: prevState.quantity + 1,
      }),
      () => addQuantity(foodItemDetails.id),
    )
  }

  onDecrease = decreaseQuantity => {
    const {foodItemDetails} = this.props

    this.setState(
      prevState => ({
        quantity: prevState.quantity - 1,
      }),
      () => decreaseQuantity(foodItemDetails.id),
    )
  }

  render() {
    const {foodItemDetails} = this.props
    const {quantity} = this.state

    const {name, imageUrl, cost, rating} = foodItemDetails

    return (
      <CartContext.Consumer>
        {value => {
          const {addCartItem, addQuantity, decreaseQuantity} = value

          return (
            <li data-testid="foodItem" className="food-item">
              <img src={imageUrl} alt={name} className="food-item-image" />

              <div className="food-item-details">
                <h1 className="food-name">{name}</h1>

                <div className="food-cost-container">
                  <FaRupeeSign />
                  <p className="food-cost">{cost}</p>
                </div>

                <div className="food-rating-container">
                  <ImStarFull className="star-icon" />
                  <p className="food-rating">{rating}</p>
                </div>

                {quantity === 0 ? (
                  <button
                    type="button"
                    className="add-food-button"
                    onClick={() => this.onClickAdd(addCartItem)}
                  >
                    Add
                  </button>
                ) : (
                  <div className="food-quantity-container">
                    <button
                      type="button"
                      data-testid="decrement-count"
                      className="food-quantity-controller-button"
                      onClick={() => this.onDecrease(decreaseQuantity)}
                    >
                      <BsDashSquare size={12} />
                    </button>

                    <p data-testid="active-count" className="food-quantity">
                      {quantity}
                    </p>

                    <button
                      type="button"
                      data-testid="increment-count"
                      className="food-quantity-controller-button"
                      onClick={() => this.onIncrease(addQuantity)}
                    >
                      <BsPlusSquare size={12} />
                    </button>
                  </div>
                )}
              </div>
            </li>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default FoodItem
