import { useState,useEffect} from 'react';
import axios from "axios";
import Meme from "./Meme"
import Button from 'react-bootstrap/Button';
import {useNavigate} from 'react-router-dom'

import "./Gallery.css"


function Gallery() {
    
     const [allMemes, setMemes] = useState([]);
     const navigate = useNavigate();

    
    //effect with no dependencies--- gets memes from db
      useEffect(() => 
      {

        axios.get('https://plyxiw7uqk.execute-api.us-east-2.amazonaws.com/memes/memes')
         .then((res) => {
            setMemes(res.data);
        })
        .catch((err) => {
            console.log(`EFetching ${err}`);
        });
        
      }, [allMemes]  
      )

    const collection = allMemes.map((meme) => 
    <Meme key = {meme._id} image= {meme.image} author = {meme.author} id = {meme._id} ></Meme>
    );

    return(
        <>
        <h3 className="galTitle"> Space Meme Gallery</h3>
        <Button className="btn" onClick={() =>navigate('/new-meme') }> Upload Meme</Button>
        <Button className="btn btn-right" onClick={() =>navigate('/maker') }> Make Meme</Button>

        <div className="gallery">
            {/* if no memes show submission button else display all memes */}
            {collection.length === 0? 
            <>
                <h4 className="empty"> No memes yet!</h4>
            </>
            
            : collection}        
        </div>

        
        </>
       
    );
}

export default Gallery;