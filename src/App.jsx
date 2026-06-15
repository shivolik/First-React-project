import React from 'react'
import Card from './components/card'
import card from './components/card';

function App() {
  const jobOpenings = [
    {
      id: 1,
      company: "Google",
      logo: "https://imgs.search.brave.com/BhI4Y3Ah0v_h7lBZNFcBReokr4LEPpnBYLMN2eBQP0U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTMv/NzYwLzk1MS9zbWFs/bC9jb2xvdXJmdWwt/Z29vZ2xlLWxvZ28t/aW4tZGFyay1iYWNr/Z3JvdW5kLWZyZWUt/dmVjdG9yLmpwZw",
      posted: "2 days ago",
      type: "Full Time",
      level: "Junior",
      pay: "$45/hr",
      location: "Mumbai, India",
      role: "Frontend Developer",
    },
    {
      id: 2,
      company: "Meta",
      logo: "https://imgs.search.brave.com/uU0bbL7a8VHe8UstHE4lGkJC5FomSK8_T4mwWSKLtZ4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL2ltYWdlcy82/MWZhZTJkMzk1ZTZj/YTAwMDQ3YjRmMTIu/cG5n",
      posted: "5 days ago",
      type: "Full Time",
      level: "Mid Level",
      pay: "$55/hr",
      location: "Mumbai, India",
      role: "React Developer",
    },
    {
      id: 3,
      company: "Amazon",
      logo: "https://imgs.search.brave.com/Arw_-VusWSlLFSDoyOCqIwDqP0UNNygniVSmVgCpHFk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/aWNvbnNjb3V0LmNv/bS9pY29uL2ZyZWUv/cG5nLTI1Ni9mcmVl/LWFtYXpvbi1pY29u/LXN2Zy1kb3dubG9h/ZC1wbmctMTkxMjA1/OC5wbmc_Zj13ZWJw/Jnc9MTI4",
      posted: "1 day ago",
      type: "Internship",
      level: "Junior",
      pay: "$30/hr",
      location: "Mumbai, India",
      role: "Software Engineer Intern",
    },
    {
      id: 4,
      company: "Netflix",
      logo: "https://imgs.search.brave.com/C17fMebkg4mZPtMBf101w2fwnmYmyt3Ev1jynXd157o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/Mjk3NjQ2ODdlYzc2/YjgyZmIyMWZjZTIu/cG5n",
      posted: "3 days ago",
      type: "Part Time",
      level: "Senior",
      pay: "$70/hr",
      location: "Mumbai, India",
      role: "Backend Engineer",
    },
    {
      id: 5,
      company: "Apple",
      logo: "https://imgs.search.brave.com/XO9SbDmUocGVNtPxeVjzjAP4lhnlSXpkPMmW7Np7JOM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDI5MDQ1/NjAuanBn",
      posted: "6 days ago",
      type: "Full Time",
      level: "Junior",
      pay: "$50/hr",
      location: "Mumbai, India",
      role: "iOS Developer",
    },
    {
      id: 6,
      company: "Microsoft",
      logo: "https://imgs.search.brave.com/yQDQt2FkloIYigzwri4CYYiD4pIZHbJdHEt0-B0gDWo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDYv/ODkyLzY4Mi9zbWFs/bC9taWNyb3NvZnQt/bG9nby1pY29uLWVk/aXRvcmlhbC1mcmVl/LXZlY3Rvci5qcGc",
      posted: "4 days ago",
      type: "Full Time",
      level: "Mid Level",
      pay: "$60/hr",
      location: "Mumbai, India",
      role: "Full Stack Developer",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function(elem){
        return <Card company = {elem.company} role = {elem.role} logo = {elem.logo} location = {elem.location}
        posted = {elem.posted} type = {elem.type} level = {elem.level} pay = {elem.pay}
         />
      })}
    </div>
  )
}

export default App
