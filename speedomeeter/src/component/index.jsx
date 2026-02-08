import {Component} from 'react'

import './index.css'

class Speedometer extends Component {
  state = {speed: 0}

  incAccelerate = () => {
    const {speed} = this.state
    console.log(speed)
    if (speed < 200) {
      this.setState(prevState => ({speed: prevState.speed + 10}))
    }
  }

  applyBreaks = () => {
    const {speed} = this.state
    console.log(speed)
    if (speed > 0) {
      this.setState(prevState => ({speed: prevState.speed - 10}))
    }
  }

  render() {
    const {speed} = this.state
    return (
      <div className="bg-container">
        <div className="context-container">
          <h1 className="heading">SPEEDOMETER</h1>
          <img
            className="image"
            src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png "
            alt="speedometer"
          />
          <h1 className="speed-paragraph">Speed is {speed}mph</h1>
          <p className="paragraph">Min Limit is 0mph, Max Limit is 200mph</p>
          <div>
            <button
              className="button1"
              type="button"
              onClick={this.incAccelerate}
            >
              Accelerate
            </button>
            <button
              className="button2"
              type="button"
              onClick={this.applyBreaks}
            >
              Apply Brake
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Speedometer
