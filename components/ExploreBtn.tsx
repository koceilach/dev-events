'use client';

import Image from "next/image";

const ExploreBtn = () => {
  return (
<button type="button" id="explore-btn" className=" mt-7 mx-auto" onClick={() => console.log('CLICK')}>
    <a  href="#events" className="mx-auto flex items-center gap-2">
        Explore Events
        <Image src="/icons/arrow-down.svg" alt="Arrow-down" width={24} height={24}/>
    </a>
    
</button>  

)
}

export default ExploreBtn