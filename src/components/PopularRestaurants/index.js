import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {RiArrowDropLeftLine, RiArrowDropRightLine} from 'react-icons/ri'

import RestaurantHeader from '../RestaurantHeader'
import RestaurantCard from '../RestaurantCard'

import './index.css'

const sortByOptions = [
  {
    id: 1,
    displayText: 'Highest',
    value: 'Highest',
  },
  {
    id: 2,
    displayText: 'Lowest',
    value: 'Lowest',
  },
]

class PopularRestaurants extends Component {
  state = {
    restaurantList: [],
    isLoading: true,
    activePage: 1,
    selectedSortByValue: 'Lowest',
  }

  componentDidMount() {
    this.getRestaurants()
  }

  getRestaurants = async () => {
    const {activePage, selectedSortByValue} = this.state

    const jwtToken = Cookies.get('jwt_token')

    const limit = 9
    const offset = (activePage - 1) * limit

    const url = `https://apis.ccbp.in/restaurants-list?offset=${offset}&limit=${limit}&sort_by_rating=${selectedSortByValue}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()

      const updatedData = data.restaurants.map(each => ({
        id: each.id,
        name: each.name,
        imageUrl: each.image_url,
        cuisine: each.cuisine,
        userRating: each.user_rating.rating,
        totalReviews: each.user_rating.total_reviews,
      }))

      this.setState({
        restaurantList: updatedData,
        isLoading: false,
      })
    } else {
      this.setState({isLoading: false})
    }
  }

  updateSelectedSortByValue = value => {
    this.setState(
      {
        selectedSortByValue: value,
        activePage: 1,
        isLoading: true,
      },
      this.getRestaurants,
    )
  }

  onClickRightArrow = () => {
    this.setState(
      prevState => ({
        activePage: prevState.activePage + 1,
        isLoading: true,
      }),
      this.getRestaurants,
    )
  }

  onClickLeftArrow = () => {
    const {activePage} = this.state

    if (activePage > 1) {
      this.setState(
        prevState => ({
          activePage: prevState.activePage - 1,
          isLoading: true,
        }),
        this.getRestaurants,
      )
    }
  }

  renderLoader = () => (
    <div data-testid="restaurants-list-loader" className="restaurants-loader">
      <Loader type="TailSpin" color="#F7931E" height={50} width={50} />
    </div>
  )

  renderSuccessView = () => {
    const {restaurantList, activePage, selectedSortByValue} = this.state

    return (
      <div className="popular-restaurants">
        <RestaurantHeader
          sortByOptions={sortByOptions}
          selectedSortByValue={selectedSortByValue}
          updateSelectedSortByValue={this.updateSelectedSortByValue}
        />

        <hr className="restaurants-hr-line" />

        <ul className="restaurants-list">
          {restaurantList.map(eachRestaurant => (
            <RestaurantCard
              key={eachRestaurant.id}
              restaurantData={eachRestaurant}
            />
          ))}
        </ul>

        <div className="restaurants-pagination">
          <button
            type="button"
            data-testid="pagination-left-button"
            className="pagination-button"
            onClick={this.onClickLeftArrow}
          >
            <RiArrowDropLeftLine className="pagination-arrow-icon" />
          </button>

          <p
            data-testid="active-page-number"
            className="restaurants-page-numbers"
          >
            {activePage}
          </p>

          <button
            type="button"
            data-testid="pagination-right-button"
            className="pagination-button"
            onClick={this.onClickRightArrow}
          >
            <RiArrowDropRightLine className="pagination-arrow-icon" />
          </button>
        </div>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state

    return isLoading ? this.renderLoader() : this.renderSuccessView()
  }
}

export default PopularRestaurants
