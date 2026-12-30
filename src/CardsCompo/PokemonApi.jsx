import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const PokemonApi = () => {

    const [search ,setSearch] =useState("")
    const [data , setData] = useState(null)
    const [loading , setLoading] = useState(false)
    const [error , setError] = useState('')
    const [img , setImg] = useState('')

const fatchPOkem = async (PokemonName) => {
    if(!PokemonName) return;

    try{
        setLoading(true)
        // setError('')
        setData(null)


        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${PokemonName}`)

        setData(response.data.name)
        setImg(response.data.sprites.front_default)
        setError('pokemon is not found')

    }catch(error){
        console.log(error)
         setData(null)
        setImg('')
        setError('pokemon is not found')
    

    }finally{
setLoading(false)
    }
}

useEffect(() => {
    if (data){
         fatchPOkem(data)
    }
    
}, [data])

const handleSubmit = (e) => {
    e.preventDefault()

    if(!search.trim()){
setError('Please enter a pokemon name')

    }
    setData(search.trim())
}


  return (
   <>
   <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100'>\
    Welcome to the Pokemon API
    <form onSubmit={handleSubmit} className='flex flex-col items-center justify-center gap-4'>
        <input value={search} onChange ={(e)=>setSearch(e.target.value)} type="text" placeholder='Enter Pokemon Name' className='px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'/>
    <button
            onClick={() => setData("pikachu")}
            className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-yellow-500"
          >
            Pikachu
          </button>
        <button type='submit' className='px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500'>Search</button>
    </form>
    <loading className='mt-4 text-gray-500'>{loading && 'Loading...'}</loading>
    <error className='mt-4 text-red-500'>{error && error}</error>
    {
        img&& !data && (
            <div className='mt-4'>
                <img src={img} alt={data} className='w-32 h-32 object-contain'/>
            </div>
        )
    }
        
    </div> 


   </>
  )
}

export default PokemonApi
