import { useContext } from "react"
import { Authcontext } from "../Authcontent"
import { ProfileContext } from "../Profile"


function Dashboard(){
    const authContextdata = useContext(Authcontext)
    const profileContextdata = useContext(ProfileContext)
  return (
    <div className="Dashboard">
      <h1>Dashboard</h1>
      <p>Hello, {authContextdata?.user.firstName} {authContextdata?.user.lastName}</p>
      <p>Role: {profileContextdata?.role}</p>
      <p>Tribe: {profileContextdata?.tribe}</p>
      <p>Clan: {profileContextdata?.clan}</p>
      <p>X: {profileContextdata?.x}</p>


    </div>
  )
}

export default Dashboard