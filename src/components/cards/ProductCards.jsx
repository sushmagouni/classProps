import {Component} from "react";
class ProductCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        console.log(Object.keys(this.props));
       //['img', 'title', 'des', 'brand', 'price', 'rating', 'inStock']
        return <div className="product_cards">
            <img src={this.props.img} alt={this.props.title} id="product_images"/>
            <p className="prod_texttools">{this.props.des}</p>
            <p className="prod_texttools"><b>Brand </b>{this.props.brand}</p>
            <p className="prod_texttools"><b>Price </b>₹{this.props.price}</p>
            <p className="prod_texttools"><b>Rating⭐ </b>{this.props.rating}</p>
            <p className="prod_texttools">{this.props.inStock}</p>
        </div>
    }
}
export default ProductCards;