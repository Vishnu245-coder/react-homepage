
import React, { Component } from 'react';
import './Counter.css';


export default class StateEx extends Component {
    constructor(props){
        super(props);
        this.state={
            count:0,
        }
    };
    handleIncrement = ()=>{
        this.setState({count:this.state.count+1})

    };
    handleDecrement = ()=>{
        if (this.state.count > 0){
            this.setState({count: this.state.count-1});
        }
    };
    handleReset=()=>{
        this.setState({count:0})
    }
  render() {
    return (
      <div className='main'>
        <h1 className='heading'>Count : {this.state.count}</h1>
        <button className='button1' onClick={this.handleIncrement}>+ Increment</button>
        <button className='button2' onClick={this.handleDecrement}>- Decrement</button>
        <button className='button3' onClick={this.handleReset}>Reset</button>
      </div>
    )
  }
}
