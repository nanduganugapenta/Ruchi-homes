import './Rooms.css'
const rooms = [
  {
    name: "Single Sharing Room",
    description: "Spacious and comfortable room for Single resident.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvb6SuNa0sD0OQxUN_Ip_iCEa9c6scOjClYxX4PnUQ9w&s=10",
    tag: "Premium",
    acSharing:"Single sharing With Ac is ₹20000",
    nonAc:"Single sharing Without AC is Not Available",
    advance:" Advance ₹3000",
    eb:"Electric Bill have to pay Seprate",
    food:"3 Times food with morning tea and Weekly Twice chicken",
    parking:"Bike parking available",
    gresyer:"Water heater available",
    
  },
  {
    name: "2 Sharing Room",
    description: "Spacious and comfortable room for two residents.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-OPXFDxGuApnt4K-Mn6WHuPda1F-9ryyYbmiXF6Uqew&s=10",
    tag: "Premium",
    acSharing:"Two sharing With Ac is ₹10000",
    nonAc:"Two sharing Without AC is Not Available",
    advance:" Advance ₹3000",
    eb:"Electric Bill have to pay Seprate",
    food:"3 Times food with morning tea and Weekly Twice chicken",
    parking:"Bike parking available",
    gresyer:"Water heater available",
  },
  {
    name: "3 Sharing Room",
    description: "A perfect balance of comfort and affordability.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCf1m1nWYUFKWAkwXs54sRMIIeHdd9Ku41k9XdiNqkxg&s=10",
    tag: "Popular",
    acSharing:"Three sharing With Ac is ₹8000",
    nonAc:"Three sharing Without AC is₹7000",
    advance:" Advance ₹3000",
    eb:"Electric Bill have to pay Seprate",
    food:"3 Times food with morning tea and Weekly Twice chicken",
    parking:"Bike parking available",
    gresyer:"Water heater available"
  },
  {
    name: "4 Sharing Room",
    description: "Friendly shared accommodation with all essentials.",
    image:
      "https://i.pinimg.com/736x/5a/dd/53/5add535eddf214cf2253b266d293eed2.jpg",
    tag: "Comfort",
    acSharing:"Four sharing With AC is ₹7500",
    nonAc:"Four sharing Without AC is₹6500",
    advance:" Advance ₹3000",
    eb:"Electric Bill have to pay Seprate",
    food:"3 Times food with morning tea and Weekly Twice chicken",
    parking:"Bike parking available",
    gresyer:"Water heater available"
  },
  {
    name: "5 Sharing Room",
    description: "Friendly shared accommodation with all essentials.",
    image:
      "https://i.pinimg.com/736x/ae/c3/90/aec390d2d377e0411cbe5b14ea2ba711.jpg",
    tag: "Comfort",
    acSharing:"5 sharing With AC is ₹7000",
    nonAc:"5 sharing Without AC is₹6000",
    advance:" Advance ₹3000",
    eb:"Electric Bill have to pay Seprate",
    food:"3 Times food with morning tea and Weekly Twice chicken",
    parking:"Bike parking available",
    gresyer:"Water heater available",
  },
  {
    name: "6&7 Sharing Room",
    description: "Friendly shared accommodation with all essentials.",
    image:
      "https://i.pinimg.com/1200x/32/95/51/3295519fe0cb5faf36426f32206b9440.jpg",
    tag: "Comfort",
    acSharing:"6&7 sharing With AC is Not available",
    nonAc:"6&7 sharing Without AC is₹6000",
    advance:" Advance ₹3000",
    eb:"Electric Bill have to pay Seprate",
    food:"3 Times food with morning tea and Weekly Twice chicken",
    parking:"Bike parking available",
    gresyer:"Water heater available",
  }
];

function Rooms(){
    const phone = "917993043029";
  
return(
  <>
  <section className="rooms section" id="rooms">
        <div className="section-heading">
          <p className="section-label">OUR ACCOMMODATION</p>
          <h2>Choose Your Room</h2>
          <p>
            Comfortable spaces designed for your
            everyday living.
          </p>
        </div>

        <div className="room-grid">
          {rooms.map((room) => (
            <div className="room-card" key={room.name}>
              <div className="room-image">
                <img src={room.image} alt={room.name} />
                <span className="room-tag">{room.tag}</span>
              </div>

              <div className="room-info">
                <h3>{room.name}</h3>
                <p>{room.description}</p>

                 <a
                  href={`https://wa.me/${phone}?text=${encodeURIComponent(
                    `Hello Ruchi Homes, I am interested in the ${room.name}. Please share availability.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enquire Now →
                </a> 
                
                <details>
                  <summary>click here</summary>
                  <ul>
                    <li>{room.acSharing}</li>
                    <li>{room.nonAc}</li>
                    <li>{room.advance}</li>
                    <li>{room.eb}</li>
                    <li>{room.food}</li>
                    <li>{room.parking}</li>
                    <li>{room.gresyer}</li>
                  </ul>
                </details>
              </div>
            </div>
          ))}
        </div>
      </section>
  </>
)
}
export default Rooms