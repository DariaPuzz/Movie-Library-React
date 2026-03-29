import './Movie.css';

function Movie(props){
    const {Title, Year, imdbID, Type, Poster} = props;
    return (
        <div className="card">
            {
                Poster == 'N/A' ? <div class="no-image"></div> : <img src={Poster} alt=""></img>
            }

            
            
            <div>
                <h3>{Title}</h3>
                <p>{Year} <span>{Type}</span></p>
            </div>
        </div>
    )
}

export default Movie