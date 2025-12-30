import { Component } from "react";
class DefaultProps extends Component{
    constructor(props){
        super(props);
    }
    static defaultProps={
        email:"princy@425gmail.com",
        gender:"F"
    }
    render(){
        console.log(this.props);
        return <div>
            {this.props.email} &nbsp; {this.props.gender}
            </div>
    }
}
export default DefaultProps;