// Script for map

// Leaflet
document.addEventListener('DOMContentLoaded', function ()
{
    var lat = 51.505;
    var lon = 89.09;

    var map = L.map('map',
        {
            // Wrapping
            worldCopyJump: true
        }
    ).setView([lat, lon], 3);

    // Display
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', 
        {
            maxZoom: 19,
        }).addTo(map);

    // Circle mark
    fetch("data.json")
    .then(response => response.json())
    .then(rsp =>
    {
        rsp.fans.forEach(item => 
            {
                // Data fetch
                lat = item.lat;
                lon = item.lng;
                fansnum = item.fans;
                state = item.state;
                country = item.country;

                // Color logic
                if(fansnum > 20000000)
                    fcol = "red";
                
                else if(fansnum > 10000000)
                    fcol = "#FF8C00";

                else if(fansnum > 5000000)
                    fcol = "#FFD700";

                else
                    fcol = "#32CD32"

                // Marking
                L.circleMarker([lat, lon], 
                {
                    radius: 8,
                    fillColor: fcol,
                    color: "#000",
                    weight: 1,
                    fillOpacity: 0.9
                })
                // Popup when clicked
                .bindPopup(`<b>${state}, ${country}</b><br>Fans: ${fansnum.toLocaleString()}`)
                .addTo(map);
            });
    })
});