import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import FoodCards from "./components/cards/FoodCards";
import { foodCards, hotelCards,movieCards, productCards } from "./data";
import MovieCards from "./components/cards/MovieCards";
import ProductCards from "./components/cards/ProductCards";
export default class Cards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(hotelCards);
        //console.log(this.props)
        return <>
            
            {/* <div id ="cards">
                <img src={this.props.imgSrc} alt={this.props.imgAlt} style={{width:"200px"}} id="image"/>
                <h1>{this.props.title}</h1>
                <p>{this.props.description}</p>
            </div> */}
            <h1 className="headings">HotelCards</h1>
           <div className="cardcontainer">
                {hotelCards.map(hotelCard=>{
                return <HotelCards title={hotelCard.title} src={hotelCard.imgSrc} description={hotelCard.description} loc= {hotelCard.location} price={hotelCard.pricePerNight} rating ={hotelCard.rating} amenties={hotelCard.amenities} />
            })}
           </div>
            <h1 className="headings">FoodCards</h1>
           <div className="foodcardscontainer">
            {foodCards.map(foodCard=>{
              return <FoodCards  img={foodCard.imgSrc} title={foodCard.title} des={foodCard.description} price={foodCard.price} category={foodCard.category} rating={foodCard.rating} isVeg={foodCard.isVeg?"Available":"Not Available"}/>
            })}
           </div>
            <h1 className="headings">MovieCards</h1>
           <div className="moviecardscontainer">
            {movieCards.map(movieCard=>{
                return <MovieCards img={movieCard.imgSrc} title={movieCard.title} des={movieCard.description} genre={movieCard.genre} releaseYear={movieCard.releaseYear} rating={movieCard.rating} duration={movieCard.duration}/>
            })}
           </div>
            <h1 className="headings">ProductCards</h1>
           <div className="productcardscontainer">
            {productCards.map(productCard=>{
                return <ProductCards img={productCard.imgSrc} title={productCard.title} des={productCard.description} brand={productCard.brand} price={productCard.price} rating={productCard.rating} inStock={productCard.inStock?"Available":"Not Available"}/>
            })}
           </div>
        </>
    }
}