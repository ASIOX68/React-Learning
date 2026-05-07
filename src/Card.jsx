import profilePic from './assets/profilePicImg.jpg'

function Card(){

    return(
        <div className="card">
            <img src={profilePic} className='cardImg' alt="profile picture"></img>
            <h2>EZEZ</h2>
            <p>Je suis EZEZ, Dévelopeur web et j'apprend le REACT</p>
        </div>
    );
}

export default Card