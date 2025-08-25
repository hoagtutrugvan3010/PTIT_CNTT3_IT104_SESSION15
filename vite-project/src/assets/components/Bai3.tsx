import React, { Component } from 'react'

type State = {
    date: string
    check: boolean
}

export default class Bai3 extends Component<{}, State> {
    constructor(props: {}) {
        super(props)
        this.state = {
            date: '',
            check: false,
        }
    }

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        this.setState({
            check: true,
        })
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            date: e.target.value,
            check: false,
        })
    }

    render() {
        return (
            <div>
                <h2>Form</h2>
                <form onSubmit={this.handleSubmit}>
                    <label>Date: </label>
                    <input
                        type="date"
                        value={this.state.date}
                        onChange={this.handleChange}
                    />
                    <button type="submit">Submit</button>
                </form>

                {this.state.check && (
                    <p>Bạn đã chọn ngày: {this.state.date}</p>
                )}
            </div>
        )
    }
}
