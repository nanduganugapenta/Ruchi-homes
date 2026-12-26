import './Facilities.css'
const facilities = [
  ["📶", "Free Wi-Fi", "Stay connected anytime."],
  ["📹", "24/7 CCTV", "Security and peace of mind."],
  ["🍱", "Food Available", "Enjoy convenient food facilities."],
  ["🧺", "Laundry", "Easy laundry facilities."]
];
function Facilities(){
  return(
      <section className="facilities section" id="facilities">
        <div className="section-heading">
          <p className="section-label">LIVE BETTER</p>
          <h2>Our Facilities</h2>
          <p>Everything you need for comfortable living.</p>
        </div>

        <div className="facility-grid">
          {facilities.map((item) => (
            <div className="facility-card" key={item[1]}>
              <div className="facility-icon">{item[0]}</div>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </div>
          ))}
        </div>
      </section>
    
  )
}
export default Facilities