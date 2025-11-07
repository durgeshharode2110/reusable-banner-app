import './index.css'

const BannerCard = props => {
  const {bannerCardDetails} = props
  const {headerText, description, className} = bannerCardDetails
  return (
    <li className={className}>
      <div>
        <h1 className="card-heading">{headerText}</h1>
        <p className="card-desc">{description}</p>
        <button className="card-button">Show More</button>
      </div>
    </li>
  )
}

export default BannerCard
