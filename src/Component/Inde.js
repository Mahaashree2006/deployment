import React, { Component } from 'react'

export class Classcomponent extends Component {
    constructor(){
        super();
        this.state={
            count:0
        }
    }
         handleIncrement=()=>{
            this.setState({count:this.state.count+1})
        
    }
          handleDecrement=()=>{
            this.setState({count:this.state.count-1})
          }
  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>

        <button onClick ={this.handleIncrement} >Increment</button>
        <button onClick ={this.handleDecrement}>Decrement</button>
      </div>
    )
  }
}

export default Classcomponent