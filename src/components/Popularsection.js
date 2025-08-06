//   <!--Popular Section-->

import one from "../assets/images/c1.jpg"
import two from "../assets/images/c2.jpg"
import three from "../assets/images/c3.jpg"
import four from "../assets/images/c4.jpg"
import five from"../assets/images/c5.jpg"
import six from "../assets/images/c6.jpg"
import seven from "../assets/images/c7.jpg"
import eight from"../assets/images/c8.jpg"


function Popularsection()
{
    return(

      

        <div class="popular">
        <h1 class="popular__title">Most Popular</h1>
        <p>Pick the best fit</p>

        <div class="popular__container">

        <div class="course-card">
            <img src={one} alt="c1"></img>
            <h3>2025 Python Data Visualisazation Masterclass</h3>
            <p>Col Steele</p>
            <p>4.9 ⭐⭐⭐⭐</p>
            <p>Rs.449 <del>1999</del></p>
        </div>

        <div class="course-card">
            <img src={two} alt="c2"></img>
            <h3>Web Development Bootcamp 2024 | Advance</h3>
            <p>Col Steele</p>
            <p>3.2 ⭐⭐⭐</p>
            <p>Rs.449 <del>1999</del></p>
        </div>

        <div class="course-card">
            <img src={three} alt="c3"></img>
            <h3>Master UI/UX Designing With Figma</h3>
            <p>Col Steele</p>
            <p>4.8 ⭐⭐⭐⭐</p>
            <p>Rs.449 <del>1999</del></p>
        </div>

        <div class="course-card">
            <img src={four} alt="c4"></img>
            <h3>Basic Advance Java Core Training</h3>
            <p>Col Steele</p>
            <p>4.8 ⭐⭐⭐⭐</p>
            <p>Rs.449 <del>1999</del></p>
        </div>

        <div class="course-card">
            <img src={five} alt="c5"></img>
            <h3>Basic to Advance java Core Training</h3>
            <p>Col Steele</p>
            <p>4.8 ⭐⭐⭐⭐</p>
            <p>Rs.449 <del>1999</del></p>
        </div>

        <div class="course-card">
            <img src={six} alt="c6"></img>
            <h3>Master UI/UX Desiging with Figma</h3>
            <p>Col Steele</p>
            <p>4.8 ⭐⭐⭐⭐</p>
            <p>Rs.449 <del>1999</del></p>
        </div>

         <div class="course-card">
            <img src={seven} alt="c7"></img>
            <h3>Master UI/UX Desiging with Figma</h3>
            <p>Col Steele</p>
            <p>4.8 ⭐⭐⭐⭐</p>
            <p>Rs.449 <del>1999</del></p>
        </div>

         <div class="course-card">
            <img src={eight} alt="c8"></img>
            <h3>Master UI/UX Desiging with Figma</h3>
            <p>Col Steele</p>
            <p>4.8 ⭐⭐⭐⭐</p>
            <p>Rs.449 <del>1999</del></p>
        </div>
      

    </div>

    </div>
    )
}

export default Popularsection