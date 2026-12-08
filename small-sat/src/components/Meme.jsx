import "./Meme.css"

function Meme(props) {
    return (
        <div className="memeCard">
            <img className="meme-img" alt={props.image} src={props.image}></img>
            {props.author?
            <div className="authorBox">
            <h6> Submitted by {props.author}</h6>
            </div>
            :
            <h6>{props.title}</h6>
            }
            
        </div>

    );
}

export default Meme;