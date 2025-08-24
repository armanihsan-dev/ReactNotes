import { Component } from 'react';

const withCounter = (WrappedComponent) => {
  return class NewComponent extends Component {
    constructor() {
      super();
      this.state = {
        count: 0,
      };
      this.intervalID = null;
      this.increaseCount = this.increaseCount.bind(this);
    }
    increaseCount() {
      console.log(this);
      this.setState({ count: this.state.count + 1 });
    }
    render() {
      return (
        <WrappedComponent
          hello="world"
          {...this.props}
          count={this.state.count}
          increaseCount={this.state.increaseCount}
        />
      );
    }
  };
};

export default withCounter;
