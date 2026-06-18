import React from 'react'

export const Foodresultcard = (props) => {
  return (
    <>
    <div className='col-xl-3 col-lg-3 col-md-3 col-sm-2'>

    <div className="card">
  <img src={props.Image} className="card-img-top" alt="image"></img>
  <div className="card-body">
   
     <h3 className="card-text">{props.Name}</h3>
    <h5 className="card-title">{props.Description}</h5>
    {/* <p className="card-text">{props.Name}</p> */}
    <p className="card-text">{props.Category}</p>
    <a href={props. Youtubelink} className="btn btn-primary" target='-blank'> Full racipe vedio</a>

  </div>
</div>
</div>
    </>
  )
}
export default Foodresultcard;
