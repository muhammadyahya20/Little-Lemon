import Hero from "../assets/little-lemon-og.png"

export default function Main(){
return(
    <main>
        <section className="hero">
            <div className="heroleft">
            <h5>CHICAGO • MEDITERRANEAN CUISINE</h5>
            <h1>Little Lemon</h1>
            <h5>Chicago</h5>
            <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist. Join us for fresh ingredients, bold flavours and a warm welcome.</p>
            <button className="herobtn">Reserve a table</button>
            </div>
            <aside className="heroright">
                <img src={Hero} alt="Delicious Mediterranean Chicken" className="heroimg"/>
            </aside>
        </section>
        <section className="specialsec">
            <div className="special">
            <div className="specialtl">
                <h5>FRESH FROM OUR KITCHEN</h5>
                <h2>This week's specials</h2>
            </div>
            <button>View Full Menu</button>
            </div>
        </section>
    </main>
)
}