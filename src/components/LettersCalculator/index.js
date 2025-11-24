// Write your code here.
import {Component} from 'react'
import './index.css'

class LettersCalculator extends Component {
  state = {
    inputText: '',
  }

  onChangeInput = event => {
    this.setState({inputText: event.target.value})
  }

  render() {
    const {inputText} = this.state
    const lettersCount = inputText.length

    return (
      <div className="bg-container">
        <div className="calculator-container">
          <div className="content-section">
            <h1 className="heading">Calculate the Letters you enter</h1>
            <label className="label-text" htmlFor="lettersInput">
              Enter the phrase
            </label>
            <input
              id="lettersInput"
              type="text"
              className="input-box"
              placeholder="Enter the phrase"
              onChange={this.onChangeInput}
            />
            <p className="count-display">No.of letters: {lettersCount}</p>
          </div>

          <img
            src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
            alt="letters calculator"
            className="calculator-image"
          />
        </div>
      </div>
    )
  }
}

export default LettersCalculator
