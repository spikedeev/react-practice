import './style.css'

const UserProfile = (props) => {

    const {name, email, avatar, bio} = props;

    return (
<div className="user-card">
      <div className="avatar-wrapper">
        <img 
          src={avatar} 
          alt={`${name} avatar`} 
          className="avatar"
        />
      </div>

      <h2 className="name">{name}</h2>
      
      <p className="bio">
        {bio || 'Пока ничего о себе не рассказал...'}
      </p>

      {email && (
        <a 
          href={`mailto:${email}`}
          className="email-link"
        >
          <span className="email-icon">✉</span>
          {email}
        </a>
      )}
    </div>
    )

}

export default UserProfile;