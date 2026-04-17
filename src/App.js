import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Zouhri Zakariya",
        bio: "A creative web developer who loves building interactive and beautiful user interfaces. Passionate about React and modern web technologies.",
        imgSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
        profession: "Full Stack Developer"
      },
      shows: false,
      mountedAt: new Date(),
      timeInterval: 0
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      const now = new Date();
      const diff = Math.floor((now - this.state.mountedAt) / 1000);
      this.setState({ timeInterval: diff });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows
    }));
  };

  render() {
    const { person, shows, timeInterval } = this.state;

    return (
      <div className="app-container">
        <header className="app-header">
          <h1>React State Checkpoint</h1>
          <div className="timer-badge">
            Mounted: <span>{timeInterval}s</span> ago
          </div>
        </header>

        <main className="app-main">
          <button 
            className={`toggle-btn ${shows ? 'active' : ''}`} 
            onClick={this.toggleShow}
          >
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <div className="profile-card fade-in">
              <div className="profile-image-container">
                <img src={person.imgSrc} alt={person.fullName} className="profile-image" />
              </div>
              <div className="profile-info">
                <h2 className="full-name">{person.fullName}</h2>
                <h3 className="profession">{person.profession}</h3>
                <p className="bio">{person.bio}</p>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }
}

export default App;
