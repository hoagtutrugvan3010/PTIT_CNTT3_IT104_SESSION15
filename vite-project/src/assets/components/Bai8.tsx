import React, { Component } from "react";

type State = {
  count: number;
};

export default class Bai8 extends Component<{}, State> {
  private timerID: React.Timer | undefined;

  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0
    };
  }

  componentDidMount(): void {
    this.timerID = setInterval(() => {
      this.setState((prevState) => ({
        count: (prevState.count + 1) % 11   
      }));
    }, 1000);
  }

  componentWillUnmount(): void {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    return (
      <div>
        <h2>Giá trị bộ đếm: {this.state.count}</h2>
      </div>
    );
  }
}