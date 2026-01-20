import ExploreBtn from "@/components/ExploreBtn"
import Eventcard from "@/components/Eventcard"  
import {events} from "@/lib/constants"

const page = () => {
  return (
    <section >
      <h1 className="text-center" >The Hub For Every Dev <br /> Event you cant Miss</h1>
      <p className="text-center mt-5">Hackathons, Meetups, and Confernces, All in One Place</p>
        <div className="mt-6 flex justify-center">
        <ExploreBtn />
        </div>


        <div className="mt-20 space-y-7 ">
          <h3>Featured Events</h3>

          <ul className="events list-none">
            {events.map((event) => (
              <li key={event.title}>
              <  Eventcard {...event}/> {/* ...event it spread all the event propreties */}

              </li>
            ))}
          </ul>
        </div>
    </section>
  )
}

export default page