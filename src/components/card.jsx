import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
  return (
    <div className="card">
      <div className="top">
        <img
          src={props.logo}
          alt={`${props.company} logo`}
          onError={(e) => {
            e.target.onerror = null
            e.target.src = 'https://logo.clearbit.com/google.com'
          }}
        />
        <button>
          Save
          <Bookmark size={12} />
        </button>
      </div>
      <div className="centre">
        <h3>
          {props.company}<span>{props.posted}</span>
        </h3>
        <h2>{props.role}</h2>
        <div className="tag">
          <h4>{props.type}</h4>
          <h4>{props.level}</h4>
        </div>
      </div>
      <div className="bottom">
        <h3>{props.pay}</h3>
      </div>
      <div className="bottom actions">
        <p>{props.location}</p>
        <button>Apply Now</button>
      </div>
    </div>
  )
}

export default Card
