import { Component } from "react";
class HotelCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        return <div className="hotel_cards">
              <h1 id="title_heading">{this.props.title}</h1>
              <img src={this.props.src} alt={this.props.title} className="cardimg"/>
               <p id="description"> {this.props.description}</p>
               <span id="location">📍 {this.props.loc}</span>
               <strong id="price"><b>Price </b> ₹{this.props.price}</strong>
               <p id="rating"> ⭐Rating <span>{this.props.rating}</span></p>
               <p>
                 {/* Amenties {this.props.amenties.join(",")} */}
                 <strong id="amenities">Amenties</strong>
                 <ol id="amenities_list">
                    {this.props.amenties.map(amentie =>(
                        <li>{amentie}</li>
                    ))}
                 </ol>
               </p>
            </div>
    }
}
export default HotelCards;