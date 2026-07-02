import React, { useEffect, useState } from 'react'
import Card from './card'

const Pagination = () => {



const limitPage=20
const[count,setCount]=useState(0)
const[store,setStore]=useState([])
    async function fetchData(){
    let data=await fetch("https://randomuser.me/api/?results=200")
    let read=await data.json()
    console.log(read.results);
    setStore(read.results)
}

const TotalPage=store.length
const perPage=Math.ceil(TotalPage/limitPage)
console.log(TotalPage);
console.log(perPage);


let start=count  * limitPage
let end=start + limitPage
console.log(perPage);

// const arr=new Array(10)
// console.log(arr.length);

useEffect(()=>{
    fetchData()
},[])
// console.log(...Array(perPage));
  return (
    <div>

        <div className="page" style={{margin:"10px"}}>
            {
            [...Array(perPage) .keys()].map((item,id )=>
            <span key={id} style={{border:"1px solid", margin:"5px", padding:"7px", cursor:"pointer" }} onClick={()=> setCount(item)
            }>{item}</span>
            )
            
            }
        </div>


        <div style={{display:"flex", flexWrap:"wrap", gap:"10px"}}>
      {
        store.slice(start,end).map((item,id)=>
        
        <Card key={id} item={item}/>
        
        )
      }
    </div>
    </div>
  )
}

export default Pagination
