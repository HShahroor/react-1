import style from './Hero.module.css'
import avataaars from './../../assets/images/avataaars.svg'
function Hero(){ 

    return <section className={`${style.BgColor}  p-5 text-white text-center`}>
         <img className="img-fluid w-25" src={avataaars} />
<h1 className={`${style.fs0} text-uppercase fw-bold fs0`}>Start Bootstrap</h1>
<p className='fs-4'>Graphic Artist - Web Designer - Illustrator</p>
</section>
}

export default Hero;