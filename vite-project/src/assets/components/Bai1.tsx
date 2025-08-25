import React, { Component } from 'react';

type State = {
    user: {
        email: string;
    }
};

export default class Bai1 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            user: {
                email: ''
            }
        };
    }
    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            user:{email:e.target.value}
        });
    };
    handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.preventDefault();
        console.log(this.state.user.email);
        alert(`Email submitted: ${this.state.user.email}`);
    };

    render() {
        return (
            <div>
                <h2>Form</h2>
                <form>
                    <label>Email: </label>
                    <input
                        type="email"
                        placeholder="nva@gmail.com"
                        value={this.state.user.email}
                        onChange={this.handleChange}
                    />
                    <button onClick={this.handleClick}>Submit</button>
                </form>
            </div>
        );
    }
}
