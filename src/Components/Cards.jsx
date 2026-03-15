import React from 'react'

function Cards ({item}) {
    
    
  return (
   <>
   <div className='mt-6 my-6'>
    <div className="card bg-base-150 w-92 p-2 shadow-sm">
  <figure>
    <img className='w-50'
      src={item.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {item.name}
      <div className="badge badge-secondary">{item.category}</div>
    </h2>
    <p>{item.title}</p>
    <div className="card-actions  justify-between">
      <div className="badge badge-outline">${item.price}</div>
      <div className="badge badge-outline cursor-pointer mr-10 bg-pink-500 text-white" >Buy Now</div>
    </div>
  </div>
</div>
   </div>
   </>
  )
}

export default Cards

