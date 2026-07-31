import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaStar, FaRupeeSign} from 'react-icons/fa'

import Header from '../Header'
import Footer from '../Footer'
import FoodItem from '../FoodItem'

import './index.css'

class RestaurantDetails extends Component {
  state = {
    restaurantData: {},
    foodItemList: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getRestaurantDetails()
  }

  getRestaurantDetails = async () => {
    const {
      match: {
        params: {id},
      },
    } = this.props

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(
      `https://apis.ccbp.in/restaurants-list/${id}`,
      options,
    )

    if (response.ok) {
      const data = await response.json()

      const updatedRestaurant = {
        id: data.id,
        name: data.name,
        cuisine: data.cuisine,
        imageUrl: data.image_url,
        location: data.location,
        rating: data.rating,
        reviewsCount: data.reviews_count,
        costForTwo: data.cost_for_two,
      }

      const updatedFoodItems = data.food_items.map(each => ({
        id: each.id,
        name: each.name,
        cost: each.cost,
        imageUrl: each.image_url,
        rating: each.rating,
        foodType: each.food_type,
      }))

      this.setState({
        restaurantData: updatedRestaurant,
        foodItemList: updatedFoodItems,
        isLoading: false,
      })
    } else {
      this.setState({isLoading: false})
    }
  }

  renderLoader = () => (
    <div
      data-testid="restaurant-details-loader"
      className="restaurants-details-loader"
    >
      <Loader type="TailSpin" color="#F7931E" height={50} width={50} />
    </div>
  )

  renderSuccessView = () => {
    const {restaurantData, foodItemList} = this.state

    const {
      name,
      imageUrl,
      cuisine,
      location,
      rating,
      reviewsCount,
      costForTwo,
    } = restaurantData

    return (
      <>
        <div className="restaurant-details-container">
          <img
            src={imageUrl}
            alt="restaurant"
            className="restaurant-detail-image"
          />

          <div className="restaurant-details-info">
            <h1 className="restaurant-details-heading">{name}</h1>

            <p className="restaurant-details-cuisine">{cuisine}</p>

            <p className="restaurant-location">{location}</p>

            <div className="details-container">
              <div className="restaurant-details-info-container">
                <div className="restaurant-ratings-container">
                  <FaStar className="rating-star" />
                  <p>{rating}</p>
                </div>

                <p>{reviewsCount}+ Ratings</p>
              </div>

              <hr className="vertical-line" />

              <div className="restaurant-details-info-container">
                <div className="restaurant-ratings-container">
                  <FaRupeeSign className="rating-star" />
                  <p>{costForTwo}</p>
                </div>

                <p>Cost for two</p>
              </div>
            </div>
          </div>
        </div>

        <ul className="food-item-list">
          {foodItemList.map(eachItem => (
            <FoodItem key={eachItem.id} foodItemDetails={eachItem} />
          ))}
        </ul>
      </>
    )
  }

  render() {
    const {isLoading} = this.state

    return (
      <>
        <Header activeTab="HOME" />

        {isLoading ? this.renderLoader() : this.renderSuccessView()}

        <Footer />
      </>
    )
  }
}

export default RestaurantDetails
