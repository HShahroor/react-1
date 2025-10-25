import style from './Portfolio.module.css'
import cabin from './../../assets/images/cabin.webp'
import cake from './../../assets/images/cake.webp'
import circus from './../../assets/images/circus.webp'
import game from './../../assets/images/game.webp'
import safe from './../../assets/images/safe.webp'
import submarine from './../../assets/images/submarine.webp'
function Portfolio (){

    return <section className='p-5'>
        <div className="container" >
            <h2 className={` ${style.textcolor} text-center text-uppercase fs-1 fw-bold p-5`} >Portfolio</h2>
            <div className="row justify-content-center ">
                                <div className="col-md-6 col-lg-4 mb-5">
                    <img className="img-fluid rounded" src={cabin} />
                </div>
                <div className="col-md-6 col-lg-4 mb-5">
                    <img className="img-fluid rounded" src={cake} />
                </div>
                                <div className="col-md-6 col-lg-4 mb-5">
                    <img className="img-fluid rounded" src={circus} />
                </div>
                                <div className="col-md-6 col-lg-4 mb-5">
                    <img className="img-fluid rounded" src={game} />
                </div>
                        <div className="col-md-6 col-lg-4 mb-5">
                    <img className="img-fluid rounded" src={safe} />
                </div>
                <div className="col-md-6 col-lg-4 mb-5">
                    <img className="img-fluid rounded" src={submarine} />
                </div>

            </div>

        </div>

    </section>

}
export default Portfolio;