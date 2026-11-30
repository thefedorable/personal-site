import {
    Card,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
import { Ride } from "@/lib/objects/Ride";
import { ellipsis } from "@/lib/utils";

interface RideProps {
    ride: Ride;
    landID: number;
    parkID: number;
  }
/**
 * Component for displaying the ride info with an image.
 * @returns JSX for the ride display.
 */
export default function RideCard({ ride, landID, parkID }: RideProps) {
  /**
   * Get the ride time.
   * @returns The ride time as a string.
   */
  const rideTime = (): string =>{
    if (ride.getIsOpen()) {
      if(ride.getWaitTime() === 0){
        return "Open"; 
      } else {
        return ride.getWaitTime() + " min";
      }
    } else {
      return "Closed";
    }
  }


  return (
    <div className="flex flex-row justify-center w-full p-2">
      <Card className="w-full max-w-[325px] h-16 flex flex-row overflow-hidden">        
        {/* Card content on the right side */}
        <div className="w-3/4 sm:w-2/3 flex items-center justify-center">
          <CardHeader className="p-1">
            <CardTitle className="text-base text-center">
              {ellipsis(ride.getName(), 45)}
            </CardTitle>
          </CardHeader>
        </div>

        {/* Wait time content */}
        <div className="w-1/4 sm:w-1/3 relative bg-gray-100 flex flex-col items-center justify-center">
          <h1 className="text-sm">
            Standby
          </h1>
          <p className="text-xs">
            {rideTime()}
          </p>
        </div>
      </Card>
    </div>
  );
}