import { Component } from 'react';
import withCounter from './withCounter';

class HoverCounter extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
    this.intervalID = null;
    this.increaseCount = this.increaseCount.bind(this);
  }
  componentDidMount() {
    console.log('component did mount run');
  }
  componentDidUpdate() {
    console.log('component did update');
  }
  componentWillUnmount() {
    console.log('component unmounted');
    clearInterval(this.intervalID);
  }
  increaseCount() {
    console.log(this);
    this.setState({ count: this.state.count - 1 });
  }

  render() {
    console.log('rendered run');
    const { name } = this.props;

    return (
      <>
        <h1>{name}</h1>

        <h1
          className="bg-green-200 p-4 text-center text-2xl"
          onMouseEnter={() => this.state.increaseCount}
        >
          {this.state.count}
        </h1>
      </>
    );
  }
}

export default withCounter(HoverCounter);
