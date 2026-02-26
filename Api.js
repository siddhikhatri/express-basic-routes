import React,{Component} from "react";
import axios from "axios";

class Api extends Component
{
    constructor(props)
    {
        super(props)
        this.state={ }
    }
    sendData()
    {
        var myData={
            "email" : "txt1",
            "password" : "txt2"
        }
        console.log(myData)
        var finaldata=JSON.stringify(myData)
        console.log(finaldata)

        var config={
            headers:{'Content-Type' : "application/json"}
        }
        axios.post("https://reqres.in/api/register").then(res=>{
            console.log(res)
        })
    }
    render()
    {
        return(<>
            Enter Email : <input type="email" onChange={(e)=>this.setState({txt1:e.target.value})}/>
            Enter Password : <input type="password" onChange={(e)=>this.setState({txt2:e.target.value})}/>
            <input type="button" value="submit" onClick={this.sendData.bind(this)}/>
        </>)
    }

    
}
