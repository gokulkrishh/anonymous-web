import { h, Component } from "preact";
import logo from "../header/logo.png";
import close from "./close.png";
import facebook from "./facebook.svg";
import twitter from "./twitter.svg";
import github from "./github.svg";


export default class Intro extends Component { 
  render() {
    const {show} = this.props;
    if (!show) return <div/>;
    return(
      <div className="intro__screen">
        <div className="intro__screen-close">
          <img src={close} onClick={this.props.closeCallback}/>
        </div>
        <div className="intro__screen-container">
          <div className="intro__screen-logo">
            <img alt="logo" src={logo}/>
            <h2 className="custom-title">Anonymous Chat</h2>
            <p>Chat with strangers randomly.</p>
          </div>

          <div className="intro__screen-social">
            <a href="https://twitter.com/intent/tweet?text=A%20preact%20powered%20progressive%20web%20(chat)%20application%20https%3A%2F%2Fanonymouschat.in%20%23pwa%20%23preact%20via%20%40gokulkrishh" target="_blank" rel="noopener" aria-label="Share on Twitter">
              <img alt="twitter" src={twitter} />
            </a>
            <a href="https://github.com/gokulkrishh/anonymous-web" target="_blank" rel="noopener">
              <img className="github-logo" alt="github" src={github} />
            </a>
          </div>
        </div>

        <div className="intro__screen-footer">
          <p>Built with <span>♥</span> by Gokul</p>
        </div>
      </div>
    );
  }
};
