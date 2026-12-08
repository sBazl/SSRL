import "./Landing.css";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import {useNavigate} from 'react-router-dom'


function Landing() {
let VIDEO_URL = "https://svs.gsfc.nasa.gov/vis/a030000/a030000/a030082/viirs_dnb_night_lights_rotating_earth_720p.mp4";
const navigate = useNavigate();

return(   
    <>
    <div>
        <video className="vid" src= {VIDEO_URL} autoPlay loop muted></video>
    </div>
    <div className="content">
        

        <div className="info">
            <Row>
                <Col sm={4}><img className="logo" alt="memesat" src = "https://letsgo2space.com/wp-content/uploads/2022/03/MEMESAT-1.png">
                    </img>
                    <div>
                    <Button className="btn" onClick={() =>navigate('/new-meme') }> Submit Meme</Button>
                    <Button className="btn-right" onClick={() =>navigate('/maker') }> Make Meme</Button>
                    </div>                   
                    
                </Col>
                <Col sm={8}>
                    <h1> MEMESAT-1</h1>
                    <h3> (Mission for Education and Multimedia Engagement Satellite) </h3>
                    <h2>Mission Overview</h2>
                    <p>UGA is working with a local nonprofit, Let's Go to Space, Inc.'s to build its first satellite mission, the Mission for Education and Multimedia Engagement. 
                    This spacecraft will be a 1U amateur radio CubeSat. It's primary mission is to serve as an FM Repeater and to downlink donor submitted memes via UHF SSTV protocol.
                    MEMESat-1 is being created to engage people through outreach and help fund small satellite focused research.
                    Nearly all systems will be custom build by UGA. Besides serving the greater outreach community this project
                    will help our students hone their skills by allowing them to focus on building subsystems from the ground up.</p>
                </Col>
            </Row>
        </div>
    </div> 
    </>
);

}
export default Landing;