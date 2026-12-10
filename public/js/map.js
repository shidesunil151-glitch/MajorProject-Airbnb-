mapboxgl.accessToken = mapToken;
    
    const map = new mapboxgl.Map({
        container: 'map', // container ID
        center:listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 12 // starting zoom
    });

    // console.log(coordinates);

const marker = new mapboxgl.Marker({
    color: '#FF0000', // set marker color
    scale: 1.2,
  })
    .setLngLat(listing.geometry.coordinates)
    .setPopup(new mapboxgl.Popup({offset: 15})
    .setHTML(`<h5>${listing.title}</h5><p>Exact Location will be provided after booking.</p>`)
    .setMaxWidth("300px"))
    .addTo(map);
  
   