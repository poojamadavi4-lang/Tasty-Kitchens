import {Component} from 'react'
import Slider from 'react-slick'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import './index.css'

class Carousel extends Component {
  state = {
    carouselList: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getCarouselData()
  }

  getCarouselData = async () => {
    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(
      'https://apis.ccbp.in/restaurants-list/offers',
      options,
    )

    if (response.ok) {
      const data = await response.json()

      const updatedData = data.offers.map(eachItem => ({
        id: eachItem.id,
        imageUrl: eachItem.image_url,
      }))

      this.setState({
        carouselList: updatedData,
        isLoading: false,
      })
    } else {
      this.setState({isLoading: false})
    }
  }

  renderLoader = () => (
    <div data-testid="restaurants-offers-loader" className="carousel-loader">
      <Loader type="TailSpin" color="#F7931E" height={50} width={50} />
    </div>
  )

  renderOffers = () => {
    const {carouselList} = this.state

    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
    }

    return (
      <Slider {...settings}>
        {carouselList.map(eachOffer => (
          <div key={eachOffer.id}>
            <img
              src={eachOffer.imageUrl}
              alt="offer"
              className="carousel-image"
            />
          </div>
        ))}
      </Slider>
    )
  }

  render() {
    const {isLoading} = this.state

    return isLoading ? this.renderLoader() : this.renderOffers()
  }
}

export default Carousel
