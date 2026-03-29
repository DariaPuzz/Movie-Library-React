import React from "react";
import "./Search.css";

class Search extends React.Component {
  state = {
    search: "",
  };

  handleKey = (e) => {
    if (e.key === "Enter") {
      this.props.searchMovies(this.state.search);
    }
  };

  handleClick = (e) => {
    this.props.searchMovies(this.state.search)
  }

  render() {
    return (
      <>
        <div className="search">
          <input
            type="search"
            placeholder="Поиск"
            value={this.state.search}
            onChange={(e) => this.setState({ search: e.target.value })}
            onKeyDown={this.handleKey}
          />
          <button className="btn-search" onClick={this.handleClick}>⌕</button>
        </div>

        <div className="radio">
            <input type="radio" name="type" value="all"/> <span>Все</span>
            <input id="all" type="radio" name="type"/> <span>Фильмы</span>
            <input id type="radio" name="type"/> <span>Series</span>
            <input id="games" type="radio" name="type"/> <span>Games</span>
        </div>
      </>
    );
  }
}

export default Search;
