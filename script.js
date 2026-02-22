
// let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`

 async function getweather(city){
    try{
        apikey = `99368b2e48c154053109197bd34385b4`
       let raw = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`);
        
       if(!raw.ok){
        throw new Error("City not found , Try something else.");
       }
       let realdata = await raw.json()
       console.log(realdata)

       if(realdata.main.temp<0){
        console.warn(`Too cold...${realdata.main.temp}`)
       }
       else if(realdata.main.temp>40){
        console.warn(`Too hot out there...${realdata.main.temp}`)
       }
       else{
        console.log(realdata);
       }
    }
       catch(err){
        console.log(err.message);
       }
    }
    getweather("london");


// function getweather(city){     // with .then     
//     let apikey = `99368b2e48c154053109197bd34385b4`;

//     fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`)

//     .then((raw)=> raw.json())
//     .then((result) => {
//         console.log(result);
//     });
    
// }
// getweather("london");