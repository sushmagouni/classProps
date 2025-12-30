import { Component } from "react";
class FoodCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        console.log(Object.keys(this.props));
        //(6) ['img', 'title', 'des', 'price', 'category', 'rating']
        return <div className="food_cards">
            <img src={this.props.img} alt={this.props.title} id="foodcard_images"/>
            <h1 id="foodcard_title">{this.props.title}</h1>
            <p className="fd_texttools">{this.props.des}</p>
            <p className="fd_texttools"><b>Price </b>₹{this.props.price}</p>
            <p className="fd_texttools"><b>Category </b>{this.props.category}</p>
            <p className="fd_texttools"><b>Rating⭐ </b>{this.props.rating}</p>
            <p className="fd_texttools">{this.props.isVeg}</p>

        </div>
    }
}
export default FoodCards;