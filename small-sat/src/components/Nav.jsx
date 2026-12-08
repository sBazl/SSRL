import "./Nav.css"
import {Link} from 'react-router-dom'

// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

        function Nav() {
           
            return (
                <>
                <div className="nav">
                    <Link to="/" className="nav-item">Home</Link>
                    <Link to="http://www.smallsat.uga.edu/about" className="nav-item">About</Link>
                    <Link to="/all"className="nav-item">Submissions</Link>
                    <Link to ="https://docs.google.com/forms/d/e/1FAIpQLSdyHY86_eDEmpmfucCz8MHRFrSTfcvBVdN4TZ1q5bQgzi1cgA/viewform" className="nav-item">Join Mission</Link>
                    <Link to ="https://gail.uga.edu/commit?search=90072000&desonly=1" className="nav-item">Donate</Link>
                    <Link to ="/maker" className="nav-item">Create</Link>

                    <a href="http://www.smallsat.uga.edu/"><img className="external" alt="ssrl"src="https://letsgo2space.com/wp-content/uploads/2022/03/ssrl-logotype-black1-1.png"></img></a>  
                </div>                 
               </>
            );
        }

        export default Nav;