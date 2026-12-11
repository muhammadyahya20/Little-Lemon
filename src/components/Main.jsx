import Hero from "../assets/little-lemon-og.png"
import Salad from "../assets/Greek-salad.png"
import Card from "../components/Card"
import Bru from "../assets/Bruschetta.png"
import Lemon from "../assets/Lemon-cheesecake.png"
import TestimonialCard from "./TestimonialCard"

export default function Main() {
    return (
        <main>
            <section className="hero">
                <div className="hero-inner">
                    <div className="heroleft">
                        <h5>CHICAGO • MEDITERRANEAN CUISINE</h5>
                        <h1>Little Lemon Resturant</h1>
                        <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist. Join us for fresh ingredients, bold flavours and a warm welcome.</p>
                        <button className="herobtn">Reserve a table</button>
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
                    <button className="specialbtn">View Full Menu</button>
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
        </main>
    )
}