import React, { useEffect, useState } from 'react'
import Foodresultcard from '../components/Foodresultcard';
import { useSearchParams } from "react-router-dom";

export const Homepage = () => {
    let [meals, setMeal] = useState([])
    let [error, setError ] = useState("")

     let [q, setQ] = useState("")    //  user qurey ke liye
    let [searchparam] = useSearchParams() //searching ke liyee 
    useEffect(() => {
        setQ(searchparam.get("q") ?? "");

    }, [searchparam])
    async function getFetchApi() {
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${q}`);
        response = await response.json();
        console.log(response);
        try{
            if(!response.meals){
                setMeal([])
                setError("no meals ")
            }
            else{
                setMeal(response.meals)
                setError("")
            }
        }
        catch(err){
            setMeal([])
            setError("somthing want wrong")
        }

        setMeal(response.meals ?? []);
       
    }
   
    useEffect(() => {
        getFetchApi()
    }, [q])
    return (
        <>
            <div className='container-fluid'>
                <h3 className='text-center'>{q}</h3>
               {error && <h3 className='text-center mt-3'>{error}</h3>}
                <div className='row'>
                    {
                        meals.map((item, index) => {
                            return <Foodresultcard key={index}
                                Image={item.strMealThumb}
                                Name={item.strMeal}
                                Category={item.strCategory}
                                Youtubelink={item.strYoutube}
                                Description={item.strArea}
                               

                            />

                        })
                    
                    }
                </div>
            </div>
        </>

    )
}
export default Homepage

