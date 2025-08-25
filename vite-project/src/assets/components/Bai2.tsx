import React, { Component } from 'react'
type colors = {
    color: string
    inputcolor: string
}

export default class bai1 extends Component<{}, colors> {
    constructor(props: {}) {
        super(props)
        this.state = {
        color: '',
        inputcolor: '#000000'

        }
    }
    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            inputcolor: e.target.value
        })
    }
    handleClick = () => {
        this.setState({
            color: this.state.inputcolor
        })
    }
  render() {
    return (
      <div>
        <h2>
            color: {this.state.color ? this.state.color : ''}
        </h2>
        <h3>Form</h3>
        <div>
            <label htmlFor="">
                Mau sac
                <input
                type="text"
                value={this.state.inputcolor}
                onChange={this.handleChange} />
            </label>
            <br />
            <button onClick={this.handleClick}>Submit</button>
        </div>
      </div>
    )
  }
}
