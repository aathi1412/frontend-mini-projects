import './profileCard.css';

export function ProfileCard({  name, profileImage, description}){
    return(
        <div  className='profile-container'>
            
            <div className='profile-image-container'>
                <img className="profile-images" src={profileImage} />
            </div>

            <div className='profile-name-container'>
                <span className='profile-name'>{name}</span>
            </div>

            <div className='profile-description-container'>
                <span className='profile-description'>{description}</span>
            </div>

        </div>
    )
}