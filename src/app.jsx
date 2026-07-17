import React, {useState} from "react";

function aform( ) {
    const [data , setData] = useState({
        name ='',
        age='',
        email='',

    });

    const [errors , seterror] = useState({})
    const [submitted , issubmitted] = useState(false);

    const handleChange = (e) => {
        const {name , value } = e.target;
    

    setData({
        ...data,
       [name] : value
    });

    seterror ({
        ...errors,
         [name] : ''
    })
}

const handleSubmit = (e) => {
    e.preventDefault();
    let validationErrors ={};

    if (data.name.trim()){
         validationErrors = "Name is Required";
    }
    if(data.age.trim()){
        validationErrors = "Age is Required"
    }

    if(data.emailtrim()){
        validationErrors= "Email is Required"

    }
    else  if( data.email.includes('@')){
        validationErrors = "@ is Mandatory"
    }
    if (Object.keys(validationErrors).length>0){
        seterror(validationErrors);
    
    }
    else {
        issubmitted(true);
        console.log("Data ready to send backend",data);
    }

};
return (
    <h2>Property Inquiry</h2>

    { issubmitted ? (
        <h3>Thank you for your inquiry </h3>
    ) :(
        <form onSubmit={handleSubmit}>

        <div style={{ marginBottom: '15px'}}>
        <label style={{display: 'block', marginBottom :'5px'}}> Name: </label>
        <input
          type="text"
          name="name"
          value={data.name}
          onChange={handleChange}
          />
          {errors.name && <div style={{color :'red' , fontSize :'12px', marginTop: '4px'}}> {errors.name}</div>}

        </div>
        

    <div style={{marginBottom : '15px'}}>
        <label style={{display: 'block' , marginBottom : '15px'}}> age:</label>
        <input 
            type="text"
            name="name"
            value={data.age}
            onChange={handleChange}
            />
             {errors.age && <div style={{color :'red' , fontSize :'12px', marginTop: '4px'}}> {errors.age}</div>}
    </div>
        <div style={{marginBottom : '15px'}}>
        <label style={{display: 'block', marginBottom : '15px' }}>Email:</label>
            <input
             type="text"
             name="name"
             value={data.email}
             onChange={handleChange}
             />
       {errors.email && <div style={{color:'red', fontSize :'12px', marginTop: '4px'}}> {errors.email}</div>}
        </div>
        <button type="Submit" style={{padding: '10px 20px', cursor: 'pointer'}}>
        </button>
        </form>
    )
    
    }

 )
}
export default aform;