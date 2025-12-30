import { Component } from "react";
class MovieCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
        console.log(Object.keys(this.props))
        //(['img', 'title', 'des', 'genre', 'releaseYear', 'rating', 'duration']
        return <div className="movie_cards">
            <img src={this.props.img} alt={this.props.title} id="moviecard_images" />
            <h1 id="movie_card_heading">{this.props.title}</h1>
            <p className="mv_texttools">{this.props.des}</p>
            <p className="mv_texttools"><b>Genre </b>{this.props.genre.join(",")}</p>
            <p className="mv_texttools"><b>Release Year </b>{this.props.releaseYear}</p>
            <p className="mv_texttools"><b>Rating⭐ </b>{this.props.rating}</p>
            <p className="mv_texttools"><b>Duration </b>{this.props.duration}</p>
        </div>
    }
}
export default MovieCards;