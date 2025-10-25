import style from './Footer.module.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebookF, faTwitter, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { faBasketballBall } from '@fortawesome/free-solid-svg-icons'

function Footer() {

    return <footer className={`${style.BgColor} text-white p-5`}>
        <div className='container'>
            <div className='row justify-content-center text-center'>
                <div className='col-lg-4'>
                    <h4 className='text-uppercase fw-bold'>Location</h4>
                    <p>
                        2215 John Daniel Drive
                        <br />
                        Clark, MO 65243
                    </p>
                </div>
                <div className='col-lg-4'>
                    <h4 className='text-uppercase fw-bold'>Around the Web</h4>
                    <div className='d-flex justify-content-center '>
                        <FontAwesomeIcon className={`${style.socialicon} border rounded-circle p-2 mx-2`} icon={faFacebookF} size='2x' />
                        <FontAwesomeIcon className={`${style.socialicon} border rounded-circle p-2 mx-2`} icon={faTwitter} size='2x' />
                        <FontAwesomeIcon className={`${style.socialicon} border rounded-circle p-2 mx-2`} icon={faLinkedinIn} size='2x' />
                        <FontAwesomeIcon className={`${style.socialicon} border rounded-circle p-2 mx-2`} icon={faBasketballBall} size='2x' />
                    </div>
                </div>
                <div className='col-lg-4'>
                    <h4 className='text-uppercase fw-bold'>About Freelancer</h4>
                    <p>
                        Freelance is a free to use, MIT licensed Bootstrap theme created by
                        <a href="http://startbootstrap.com">Start Bootstrap</a>
                    </p>
                </div>
            </div>
        </div>

    </footer>
}
export default Footer;
