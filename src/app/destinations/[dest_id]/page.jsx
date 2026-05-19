import DeleteDestination from "@/components/DeleteDestination";
import EditDestination from "@/components/EditDestination";
import { Calendar, MapPin } from "@gravity-ui/icons";
import Image from "next/image";


const detailsPage = async({params}) => {
    const{dest_id} = await params;
    
    const res = await fetch(`http://localhost:5000/destination/${dest_id}`);
    const destination = await res.json();
    const {
      destinationName,
      country,
      category,
      price,
      duration,
      departureDate,
      imageUrl,
      description,
    } = destination
  return (
    <div className="max-w-7xl mx-auto my-5">
      <div className="flex justify-end gap-3">
        <EditDestination destination={destination} />
        <DeleteDestination destination={destination}></DeleteDestination>
      </div>
      <Image
        src={imageUrl}
        alt="destinations image"
        height={800}
        width={800}
        className="w-full h-100 object-cover"
      />
      <div>
        <div className="flex items-center gap-2 font-medium text-base text-gray-500">
          <MapPin></MapPin>
          <h3>{country}</h3>
        </div>
      </div>
      <div className="flex justify-between">
        <p className="font-bold text-xl">{destinationName}</p>
        <p>
          <span className="font-bold text-2xl text-bold">${price}</span>/Person
        </p>
      </div>
      <div className="flex items-center gap-2 font-medium text-base text-gray-500">
        <Calendar></Calendar>
        <p>{duration}</p>
      </div>
      <div>
        <h1 className="text-2xl mt-10 font-bold">Overview</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default detailsPage