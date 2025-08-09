import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App userData={{"name":"raniiiii","emailId":"swanithpidugu@gmail.com","phoneNo":"937562927","projects":[{"title":"wlaskd","description":"asd","technologies":["React"],"repoLink":"asda","_id":"689710a375f37ad95493ccbf"}],"resume":"","experiences":[{"companyName":"sri venkateswara university college of engineering","logo":"","role":"asd","description":"xcnsd","technologies":["Angular"],"duration":"2months","_id":"689710a375f37ad95493ccc0"}],"techStacks":["React"],"contactDetails":["www.github.com"],"codingProfiles":["www.leetcode.com"],"certifications":["ssdf"],"achievements":[{"title":"sdf","description":"sdf","_id":"689710a375f37ad95493ccc1"}],"about":"sdf","profilePhoto":"http://res.cloudinary.com/dgthxi1sd/image/upload/v1754726711/evolumin/q2kul57wywddm7rhblla.png","_id":"689710a375f37ad95493ccbe"}} />
  </StrictMode>,
)
