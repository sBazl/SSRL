// import {Link,useNavigate} from 'react-router-dom'
import { Button } from "react-bootstrap";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import axios from "axios";
import { useState} from 'react';
import {useNavigate} from 'react-router-dom'


import "./Submit.css"


function Submit() {
    //handle user input w/ lamda handlers
    const [file, setFile] = useState();
    const [url, setUrl] = useState("");
    const [author, setAuthor] = useState("");
    const [error, setError] = useState(false);
    const navigate = useNavigate();
    const [useURL, setUseURl] = useState(true)


    //form submisison---post req

    async function upload (e) {
        e.preventDefault();
        //create url for local file
        if (file != null) {
            let generatedURL = URL.createObjectURL(file);
            setUrl(generatedURL)

        } else if (url === ""){
            setError(true);
        }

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
        <div className="meme-container">
        <Row>
                <Col sm={4}><img className="logo midCol" alt="memesat" src = "https://letsgo2space.com/wp-content/uploads/2022/03/MEMESAT-1.png">
                    </img>                   
                </Col>
                <Col sm={8}>
                <form className="newForm" onSubmit={upload}>
                    {error? <p className ="err"><b>Error:</b> No image file/url recieved</p>:""}
                    <h2 className ="title"> Upload A Meme To Space</h2>
                    <br></br>
                    <img className="example" alt="exMeme" src="https://i.imgflip.com/80zyxt.jpg"></img>
                    <div className ="inputs">
                        <br></br>
                        <p> Note: Uploads are optimized for web images/URLs</p>
                        <Row className="mb-3 inputRow">
                            <Form.Group as={Col} controlId="formUser">
                                <Form.Control type="text" placeholder="Enter Your Name" onChange={(e) => setAuthor(e.target.value)}/>
                            </Form.Group>

                            <Form.Group as={Col} controlId="formGridPassword">
                                 <Form.Check // prettier-ignore
                                    type="switch"
                                    id="useURL"
                                    label="Use Url"
                                    checked = {useURL}
                                    onChange={(e) => setUseURl(!useURL)}
                                />
                             </Form.Group>
                         </Row>
                                       
                        <div>
                            {useURL? <Form.Control id="userURL"type="text" placeholder="Enter URL" onChange={(e) => setUrl(e.target.value)}/> 
                            : <input className="meme-input" id="memeIn"type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])}></input>
                            }                        
                        </div>
                        
                    </div>
                    <Button type="submit"> Submit</Button>
                </form>
                </Col>
            </Row>
            </div>
        </>


    );
}

export default Submit;