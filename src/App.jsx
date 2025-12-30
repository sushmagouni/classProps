import { Component } from "react";
import {hotelCards,cardDetails} from "./data";
import Child from "./Child";
import Cards from "./Cards";
import DefaultProps from "./DefaultProps";

export default class App extends  Component{
  render(){
    return (
         <>
         {/* {cardDetails.map(res=>(
          <Cards imgSrc={res.imgSrc} imgAlt={res.imgAlt} title={res.title} description={res.description}/>
         ))} */}
         <Cards/>
         {/* <Child ename="Reena" age={24} isPassed= {true}  subject={undefined} skills={["java,python"]} data={function (){ console.log("hi")}} address={{street:"phase 8",area:"Kphb colony"}}/>
         <Child ename="Radhi" age={34} isPassed={false} subject={null} skills={["java,python,webdevelopment"]} data={function (){ console.log("hello")}} address={{street:"phase 8",area:"Kukatpally"}}/>
         <Child ename="Teju" age={24} isPassed={false} subject={null} skills={["React","html","css"]} data={function (){ console.log("hey")}} address={{street:"phase 8",area:"Kakinada"}}/> */}
         <DefaultProps name="Princy" mobileNo={7896532351}/>
    </>
    );
  }
}
