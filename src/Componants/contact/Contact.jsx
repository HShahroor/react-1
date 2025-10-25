import style from './Contact.module.css'

function Contact() {
    return <section className="p-5">
        <h2 className={`${style.textcolor} text-center text-uppercase fs-1 fw-bold p-5`}>Contact Me</h2>
        <div className='d-flex justify-content-center'>
            <form className='d-flex flex-column w-50 justify-content-center  '>
                <div className="mb-3">
                    <label for="exampleFormControlInput1" className="form-label text-secondary fs-5">Full Name</label>
                    <input type="text" className="form-control border-0 border-bottom rounded-0 shadow-none" id="exampleFormControlInput1"  />
                </div>
                <div className="mb-3">
                    <label for="exampleFormControlInput1" className="form-label text-secondary fs-5">Email address</label>
                    <input type="email" className="form-control border-0 border-bottom rounded-0 shadow-none" id="exampleFormControlInput1"  />
                </div>
                <div className="mb-3">
                    <label for="exampleFormControlInput1" className="form-label text-secondary fs-5">Phone Number</label>
                    <input type="number" className="form-control border-0 border-bottom rounded-0 shadow-none" id="exampleFormControlInput1"  />
                </div>
                <div className="mb-3 ">
                    <label for="exampleFormControlTextarea1" className="form-label text-secondary fs-5">Message</label>
                    <textarea className="form-control border-0 border-bottom rounded-0 shadow-none" id="exampleFormControlTextarea1" rows="3"></textarea>
                </div>
                <button className={`${style.BgColor} btn me-auto text-white p-3 fs-5`} id="submitButton" type="submit">Send</button>
            </form>
        </div>

    </section>
}

export default Contact;
