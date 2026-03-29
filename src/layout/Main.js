import React from "react";
import './Main.css';
import MovieList from "../components/MovieList";
import Preloader from "../components/Preloader";
import Search from "../components/Search";

class Main extends React.Component{
    state = {
        movies: []
    }

    componentDidMount(){
        fetch ('https://www.omdbapi.com/?apikey=f00118ae&s=matrix').then(response => response.json()).then(data => this.setState({movies: data.Search}))
    }

    searchMovies = (film) => {
        fetch (`https://www.omdbapi.com/?apikey=f00118ae&s=${film.toLowerCase()}`).then(response => response.json()).then(data => this.setState({movies: data.Search}))
    }

    render(){
        return(
            <div className="main">
                <div className="wrap">
                    <Search searchMovies={this.searchMovies} />
                    {this.state.movies.length ? <MovieList  movies={this.state.movies}/> : <Preloader />}
                </div>
            </div>
        )
    }
}

export default Main;