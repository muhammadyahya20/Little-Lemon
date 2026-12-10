import Arrow from "../assets/right-arrow.svg"

function Card(props){
return(
    <div className="card">
        <img src={props.image} alt={props.imagealt} />
        <div className="cardtitle">
            {props.title}{props.price}
        </div>
        <div className="carddescription">
            <p>{props.description}</p>
        </div>
        <button className="cardbtn">Order a pickup <img src={Arrow} alt="right pointing arrow" /></button>
    </div>
)
}