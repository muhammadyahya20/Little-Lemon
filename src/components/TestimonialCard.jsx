export default function TestimonialCard(props){
return(
    <div className="testimonialcard">
        <p className="testimonialstars">★★★★★</p>
        <p className="testimonialdescription">{props.description}</p>
        <p className="testimonialname">{props.name}</p>
    </div>
)
}