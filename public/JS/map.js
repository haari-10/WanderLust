const map = new mapboxgl.Map({
        accessToken: mapToken,
        container: 'map', // container ID
        style: "mapbox://styles/mapbox/streets-v12",
        center: coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });

    const marker = new mapboxgl.Marker({
    color: '#FF0000', // set marker color
    scale: 1.5        // scale the marker size
  })
  .setLngLat(coordinates)
  .addTo(map);