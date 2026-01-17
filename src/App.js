import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Ada Lovelace",
        bio: "First computer programmer, mathematician, visionary.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
        profession: "Mathematician & Programmer",
      },
      shows: false,
      mountedTime: 0,
    };
  }

  // Lifecycle method: runs after component mounts
  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  // Cleanup when component unmounts
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // Toggle button handler
  toggleProfile = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { Person, shows, mountedTime } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>React Class Component Checkpoint</h1>
        <button onClick={this.toggleProfile}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={Person.imgSrc}
              alt={Person.fullName}
              style={{ width: "200px", borderRadius: "10px" }}
            />
            <h2>{Person.fullName}</h2>
            <p><strong>Profession:</strong> {Person.profession}</p>
            <p>{Person.bio}</p>
          </div>
        )}

        <h3>⏱ Component mounted since: {mountedTime} seconds</h3>
      </div>
    );
  }
}

export default App;
