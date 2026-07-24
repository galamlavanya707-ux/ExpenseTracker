import profile from './assets/lavanya.jpg.jpeg'

function Card(){
    return(
        <div className="card">
            <img src={profile} alt="profile picture" width="300"></img>
            <h2>BroCode</h2>
            <p>I love react</p>
        </div>
    );
}
export default Card;
