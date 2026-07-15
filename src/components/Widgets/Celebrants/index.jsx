import React from "react";
import SkeletonCeleb from "./Components/SkeletonCeleb";
import CelebrantsInfo from "./Components/Celebrants";
import { useGetCelebrantsQuery } from "./services/celebSlice";

const Celebrants = () => {

const {
        data: celebrants,
        isLoading: fetchingCelebs,
        isError: errorFetching,
        error: errorCelebs,
      } = useGetCelebrantsQuery();
  
      if(!fetchingCelebs) {
            return <CelebrantsInfo data={celebrants}/>
        } else {
          return <SkeletonCeleb/>
        }


};

export default Celebrants;