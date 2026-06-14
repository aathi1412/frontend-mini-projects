// import { useState } from 'react'
import { ProfileCard } from './components/ProfileCard'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const users = [
    { 
      name: 'SpiderMan', 
      profileImage: "/spiderman.jpg", 
      description: "Spiderman is a superHero.",
      key: 1
    },

    { 
      name: 'MJ', 
      profileImage: "/mj.jpg", 
      description: "Mj is girlFriend of Spiderman.",
      key: 2

    },

    { 
      name: 'Zenitsu', 
      profileImage: "/zenitsu.jpg", 
      description: "Zenitsu is a anime character in demon slayer.",
      key: 3

    },
    { 
      name: 'cats', 
      profileImage: "/cats.jpg", 
      description: "Two adorable cats seating the roof.",
      key: 4

    },
    { 
      name: 'Sasuke', 
      profileImage: "/sasuke.jpg", 
      description: "Sasuke is a anime character in Naruto.",
      key: 5

    },
    { 
      name: 'panda', 
      profileImage: "/panda.jpg", 
      description: "panda is a superHero in kungfu panda movie.",
      key: 6

    }
    
  ];

  return (
    <>
      <div className="container">
      {users.map((user) => {
        return(
          <ProfileCard key={user.key} name={user.name} profileImage={user.profileImage} description={user.description} />
        )
      })}
      </div>
    </>
  )
}

export default App
