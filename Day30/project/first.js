document.querySelector('button').addEventListener('click',()=>{

    const place = document.getElementById('location').value;
    
    function updateTemp(data){
       const element = document.getElementById('weatherInfo');
       element.innerHTML = `Today's Temperature: ${data.current.temp_c} C ${data.current.condition.text}`;
       const img=document.getElementById("img");
         img.src =`${data.current.condition.icon}`
    }

    const prom = fetch(`http://api.weatherapi.com/v1/current.json?key=0f66422c910d4efe8d2144201252508&q=${place}&aqi=yes`)
    


    prom
    .then(response=>response.json())
    .then(data=> updateTemp(data));



})