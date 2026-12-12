import Hero from "../assets/Hero.png"
import Salad from "../assets/Greek-salad.png"
import Card from "../components/Card"
import Bru from "../assets/Bruschetta.png"
import Lemon from "../assets/Lemon-cheesecake.png"
import TestimonialCard from "../components/TestimonialCard"
import Story from "../assets/Story.png"
import { Link } from "react-router-dom"

export default function Homepage() {
    return (
        <main>
            <section className="hero">
                <div className="hero-inner">
                    <div className="heroleft">
                        <h5>CHICAGO • MEDITERRANEAN CUISINE</h5>
                        <h1>Little Lemon Resturant</h1>
                        <p>Experience the flavours of the Mediterranean, where fresh ingredients, cherished traditions and a modern touch come together. Every dish is made to bring people together and make every visit memorable.</p>
                        <Link to={"/booking"} className="btn">Reserve a Table</Link>
                    </div>
                    <aside className="heroright">
                        <img src={Hero} alt="Delicious Mediterranean Chicken" className="heroimg" />
                    </aside>
                </div>
            </section>
            <section className="specialsec">
                <div className="special">
                    <div className="specialtl">
                        <h5 className="specialtag">FRESH FROM OUR KITCHEN</h5>
                        <h1 className="specialhead">This week's specials</h1>
                    </div>
                    <Link to={"/booking"} className="btn">Reserve a Table</Link>
                </div>
                <div className="specialcards">
                    <Card image={Salad} imagealt="A delicious salad" title="Greek salad" price="$12.99" description="Crisp greens, tomatoes, olives and feta with our house dressing." />
                    <Card image={Bru} imagealt="A delicious bruschetta" title="Bruschetta" price="$8.99" description="Grilled bread topped with ripe tomatoes, basil and olive oil." />
                    <Card image={Lemon} imagealt="A delicious lemon cheesecake" title="Lemon Cheese Cake" price="$6.99" description="A bright, silky lemon dessert finished with a touch of sweetness." />
                </div>
            </section>
            <section className="testimonials">
                <div className="testimonials-inner">
                    <div className="testtl">
                        <h5>KIND WORDS</h5>
                        <h1>What our guests say</h1>
                    </div>
                    <div className="testcards">
                        <TestimonialCard description="“Fresh, flavourful food and such a welcoming atmosphere. We'll definitely be back!”" name="Olivia M." />
                        <TestimonialCard description="“The team made our evening special. The Greek salad was a favourite.”" name="Daniel R." />
                        <TestimonialCard description="“A lovely neighbourhood spot with delicious Mediterranean dishes.”" name="Sophia K." />
                    </div>
                </div>
            </section>
            <section className="story">
                <div className="story-inner">
                    <div className="storyleft">
                        <h5>OUR STORY</h5>
                        <h1>A little taste of the Mediterranean</h1>
                        <p>Little Lemon brings people together over food made with care. Inspired by the flavours and traditions of the Mediterranean, our kitchen pairs familiar favourites with a fresh, modern touch. From a quick lunch to a relaxed dinner with friends, there's always a seat waiting for you.</p>
                        <Link to={"/booking"} className="btn">Reserve a Table</Link>
                    </div>
                    <aside className="storyright">
                        <img src={Story} alt="Delicious Mediterranean Chicken" className="heroimg" />
                    </aside>
                </div>
            </section>
            <section className="table">
                <div className="table-inner">
                    <div className="tableleft">
                        <h1>Your table is waiting</h1>
                        <p>Planning a lunch, dinner or a special get-together? Reserve your table in just a few clicks.</p>
                    </div>
                    <Link to={"/booking"} className="btn" id="tablebtn">Reserve a Table</Link>
                </div>
            </section>
        </main>
    )
}