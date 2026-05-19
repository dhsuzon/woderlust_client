import DestinationView from "@/components/DestinationView";



const destinationAllPage = async() => {
const des_res = await fetch(`http://localhost:5000/destination`);
const allDestinations = await des_res.json();

  return (
    <div className="max-w-7xl mx-auto my-4 space-y-8">
        <h1 className="text-4xl font-bold">All Destinations</h1>
       <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-4">
        {
            allDestinations.map(destination=><DestinationView destination={destination} key={destination._id}></DestinationView>)
        }
       </div>
    </div>
  )
}

export default destinationAllPage