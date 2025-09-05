import React from 'react'

const Validation = (data,setError) => {
      const errr ={}
    if(data.FirstName.length < 6){
      errr.FirstName="must br 6 character needed"
    }else if(!data.email.include("@")){
      errr.email="Enter valid email"
    console.log(errr);
    
    }
    setError(errr)

}
export default Validation