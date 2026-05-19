import { MapPin,Calendar, ArrowUpRight, } from "@gravity-ui/icons";
import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";


const DestinationView = ({destination}) => {
    const { _id,imageUrl, destinationName, country, duration,price} = destination;
  return (
    <div>
      <Image
        src={imageUrl}
        alt={"image"}
        height={400}
        width={400}
        className="mx-auto"
      ></Image>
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
      <Button variant="ghost" className={'text-cyan-400'}>
        <ArrowUpRight></ArrowUpRight>
        <Link href={`/destinations/${_id}`}>Book Now</Link>
      </Button>
    </div>
  );
}

export default DestinationView;