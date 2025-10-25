import style from './About.module.css'
function About() {


    return <section className={`${style.BgColor} text-white p-5`}>
        <div className="container" >
            <h2 className='text-center text-uppercase fs-1 fw-bold p-5'>About</h2>
            <div className='row justify-content-center fs-5'>
                <div className='col-lg-4'>
                    Freelancer is a free bootstrap theme created by Start Bootstrap. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                </div>
                <div className='col-lg-4 '>
                    You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!
                </div>
            </div>
            <div className='text-center mt-5 '>
            <a className='btn btn-outline-light fs-4 p-3 ' href='#'>Free Download!</a>
            </div>
        </div>
    </section>

}
export default About;