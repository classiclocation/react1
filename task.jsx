import React from 'react';

class ButtonWithLimit extends React.Component {
  state = {
    clicks: 0
  };

  handleClick = () => {
    this.setState({
      clicks: this.state.clicks + 1
    });
  };

  render() {
    return (
      <button
        type="button"
        onClick={this.handleClick}
        disabled={this.state.clicks >= this.props.limit}
      >
        Clicks: {this.state.clicks}
      </button>
    );
  }
}

export default ButtonWithLimit;
