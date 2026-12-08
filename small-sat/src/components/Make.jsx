import { useState} from 'react';
import axios from "axios";
import Meme from "./Meme"
import Form from 'react-bootstrap/Form';
import Col from 'react-bootstrap/Col';
import {useNavigate} from 'react-router-dom'

import "./Gallery.css"


function Make() {
    
     const [author, setAuthor] = useState("");
     const [templateID, setTemplateID] = useState();
     const [text0, setText0] = useState("");
     const [text1, setText1] = useState("");


    
     const navigate = useNavigate();

   
    async function generate (templateID, text0, text1,e) {
        e.preventDefault();
        if (templateID) {
            let customUrl = (`https://api.memegen.link/images/${templateID}/${text0}/${text1}`);
            console.log(`NEW MEMEEEEE!!! ${customUrl}`);   
            upload(customUrl)
            
        }
    }
    async function upload (url) {
        //new meme obj
        let newMeme = {
            image: url,
            author: author
        }

        await axios.post("https://plyxiw7uqk.execute-api.us-east-2.amazonaws.com/memes/new/meme", newMeme)
            .then((res) => {        
                navigate('/all')
                console.log('NEW MEMEEEEE!!!');        
            })
            .catch((err) => {
            console.log('Cannot add meme');
            });

    }

    return(
        <>
        <h3 className="galTitle"> Make Your Own Meme
        </h3>

        <p style={{color: "white"}}>Click a template to submit</p>
        
        <form className='gen-form' onSubmit={(e) => generate(templateID,text0,text1,e)}>
            <Form.Group as={Col}>
                <Form.Control  className="user" type="text" placeholder="Enter Your Name" onChange={(e) => setAuthor(e.target.value)}/>
                <Form.Control  className="user" type="text" placeholder="First Caption" onChange={(e) => setText0(e.target.value)}/>
                <Form.Control  className="user" type="text" placeholder="Second Caption" onChange={(e) => setText1(e.target.value)}/>
            </Form.Group>    
            <div className="gallery">
            <button type="submit" onClick = {() => {setTemplateID("spongebob")}}><Meme className="generator" image= "https://i.imgflip.com/4/1otk96.jpg" title = "Mocking Spongebob"  ></Meme></button>
            <button type="submit" onClick = {() => setTemplateID("db")}><Meme gen="generator" image= "https://i.imgflip.com/4/1ur9b0.jpg" title = "Distracted Boyfriend"  ></Meme></button>
            <button type="submit" onClick = {() => setTemplateID("mordor")}><Meme gen="generator" image= "https://i.imgflip.com/4/1bij.jpg" title = "One Does Not Simply" ></Meme> </button>
            <button type="submit" onClick = {() => setTemplateID("disastergirl")}><Meme gen="generator" image= "https://i.imgflip.com/4/23ls.jpg" title = "Disaster Girl" ></Meme> </button>
        </div>
        </form>
        
        </>
       
    );
}

export default Make;