import { Component } from 'react';
import withCounter from './withCounter';

class ClickCounter extends Component {
  // componentDidMount() {
  //   console.log('component did mount run');
  // }
  // componentDidUpdate() {
  //   console.log('component did update');
  // }
  // componentWillUnmount() {
  //   console.log('component unmounted');
  //   clearInterval(this.intervalID);
  // }

  render() {
    console.log(this.props);

    return (
      <>
        <h1>{this.props.name}</h1>

        <h1
          className="bg-sky-200 p-4 text-center text-2xl"
          onClick={this.props.increaseCount}
        >
          {this.props.count}
        </h1>
      </>
    );
  }
}

export default withCounter(ClickCounter);
