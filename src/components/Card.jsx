import Arrow from "../assets/right-arrow.svg"

export default function Card(props){
return(
    <div className="card">
        <img src={props.image} alt={props.imagealt} />
        <div className="cardtitle">
            <div className="ctitle">{props.title}</div>
            <div className="cprice"> {props.price}</div>
        </div>
        <div className="carddescription">
            <p className="cdescription">{props.description}</p>
        </div>
        <button className="cardbtn">Order a pickup →</button>
    </div>
)
}