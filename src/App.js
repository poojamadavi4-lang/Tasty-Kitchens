import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import Login from './components/Login'
import Home from './components/Home'
import Profile from './components/Profile'
import RestaurantDetails from './components/RestaurantDetails'
import Cart from './components/Cart'
import Payment from './components/Payment'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

import CartContext from './context/CartContext'

import './App.css'

const getCartListFromLocalStorage = () => {
  const cartData = localStorage.getItem('cartData')

  if (cartData === null) {
    return []
  }

  return JSON.parse(cartData)
}

class App extends Component {
  state = {
    cartList: getCartListFromLocalStorage(),
  }

  componentDidUpdate() {
    const {cartList} = this.state
    localStorage.setItem('cartData', JSON.stringify(cartList))
  }

  addCartItem = foodItem => {
    this.setState(prevState => {
      const isItemPresent = prevState.cartList.find(
        eachItem => eachItem.id === foodItem.id,
      )

      if (isItemPresent) {
        return {
          cartList: prevState.cartList.map(eachItem => {
            if (eachItem.id === foodItem.id) {
              return {
                ...eachItem,
                quantity: eachItem.quantity + 1,
              }
            }
            return eachItem
          }),
        }
      }

      return {
        cartList: [...prevState.cartList, foodItem],
      }
    })
  }

  deleteCartItem = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.filter(eachItem => eachItem.id !== id),
    }))
  }

  addQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(eachItem => {
        if (eachItem.id === id) {
          return {
            ...eachItem,
            quantity: eachItem.quantity + 1,
          }
        }
        return eachItem
      }),
    }))
  }

  decreaseQuantity = id => {
    this.setState(prevState => {
      const cartItem = prevState.cartList.find(eachItem => eachItem.id === id)

      if (cartItem.quantity === 1) {
        return {
          cartList: prevState.cartList.filter(eachItem => eachItem.id !== id),
        }
      }

      return {
        cartList: prevState.cartList.map(eachItem => {
          if (eachItem.id === id) {
            return {
              ...eachItem,
              quantity: eachItem.quantity - 1,
            }
          }
          return eachItem
        }),
      }
    })
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          deleteCartItem: this.deleteCartItem,
          addQuantity: this.addQuantity,
          decreaseQuantity: this.decreaseQuantity,
        }}
      >
        <Switch>
          <Route exact path='/login' component={Login} />

          <ProtectedRoute exact path='/' component={Home} />

          <ProtectedRoute exact path='/profile' component={Profile} />

          <ProtectedRoute
            exact
            path='/restaurant/:id'
            component={RestaurantDetails}
          />

          <ProtectedRoute exact path='/cart' component={Cart} />

          <ProtectedRoute exact path='/payment' component={Payment} />

          <Route exact path='/not-found' component={NotFound} />

          <Redirect to='/not-found' />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
