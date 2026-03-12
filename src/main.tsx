// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Authcontext } from './Authcontent.tsx'
import { ProfileContext } from './Profile.tsx'


createRoot(document.getElementById('root')!).render(
  <ProfileContext.Provider value={{ role: "Manager", tribe: "Tribe1", clan: "Clan1", x: "X1" }}>
    <Authcontext.Provider value={{user: {
      firstName: 'Noberth',
      lastName: 'Nikombo',
      email: 'noberth.nikombolwe@nikadi.com',
      organization: 'Nikadi Org'
  }}}>
    <App />
  </Authcontext.Provider>
</ProfileContext.Provider>
)