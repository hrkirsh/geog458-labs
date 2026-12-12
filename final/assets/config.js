// Lab 7: Write your geographic story here.
// Configuration structure inspired by https://github.com/mapbox/storytelling
var config = {
    accessToken: 'pk.eyJ1IjoiaHJraXJzaCIsImEiOiJjbWg1OTJ3NnIwM2p3MmxvZThnNGp6b3htIn0.mZMPWlVv49G_2YIZjqy6hA', // Use your own public pk. token.
    style: 'mapbox://styles/hrkirsh/cmxe0b087001801rb3dum0pi9',
    showMarkers: true,
    markerColor: '#147d72',
    transitionDuration: 2000, // Milliseconds; try 4000 for a slower flight.
    title: 'The Second City',
    subtitle: '',
    byline: 'Hannah Kirshbaum · GEOG 458',
    footer: 'Sources: CDMX Open Data Portal, CDMX Open Data Soft',
    legend: {
        damaged:   { label: 'Damaged buildings',   shape: 'square', color: '#9A9999', size: 10 },
        collapsed: { label: 'Collapsed buildings', shape: 'square', color: '#727272', size: 14 },
        spaces:    { label: 'Public spaces',       shape: 'square', color: '#444444' },
        gvt:       { label: 'Government acopio',   shape: 'circle', color: '#E34800' },
        nongvt:    { label: 'Informal acopio',     shape: 'circle', color: '#ED930B' },
        deficit:   { label: 'Public space deficit', shape: 'ramp',
                     colors: ['#f2f0f7', '#dadaeb', '#bcbddc', '#9e9ac8', '#756bb1', '#54278f'],
                     low: 'Low', high: 'High' }
    },
    // The Seattle coordinates below are examples. Replace them for your own story.
    chapters: [
        {
            id: 'context',
            label: 'context',
            alignment: 'full',
            title: 'Background',
            description: ['On September 19, 1985, an 8.2-magnitude earthquake devastated Mexico City, destroying hundreds of buildings and killing thousands. ' 
                + '\n\n' +
                "Thirty two years later, on September 19, 2017, residents gathered to participate in a city-wide earthquake drill. Just hours later, the city was struck by another major earthquake. " + 
                '\n\n' + 
                "The 2017 Puebla earthquake exposed gaps in Mexico City's efforts to enforce the seismic building regulations written after 1985. " +
                "In its aftermath, the city reaffirmed its commitment to strengthening infrastructure. While necessary, is structural integrity the only feature of a resilient city?" 
            ],
            location: {
                center: [-99.1332, 19.4326], 
                zoom: 11, 
                pitch: 0, 
                bearing:0
            }
        },
        {
            id: 'ch1',
            label: 'map',
            alignment: 'right', // left, right, center, or full
            title: '',
            image: '', // Optional local path, e.g. ./images/context.jpg
            imageAlt: '', // Describe the image when you add one.
            description: "While building damage maps illustrate the physical impact of an earthquake, they give little insight into the spaces and networks that enable recovery. " +
            "Perhaps an important aspect of building a 'resilient' city is understanding how disasters reshape the ways in which urban spaces function and communities engage. ", 
            location: {
                center: [-99.1596, 19.4119], // [longitude, latitude]
                zoom: 13.7,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'easeTo', // flyTo, easeTo, or jumpTo (Step 2)
            onChapterEnter: [{layer: 'open-spaces', opacity: 0}, 
                {layer: 'gvt_acopios', opacity: 0}, 
                {layer: 'non_gvt_acopios', opacity: 0}, 
                {layer: 'deficit', opacity:0}
            ], // Optional existing-layer opacity changes (Step 2)
            onChapterExit: [], 
            legend: ['damaged', 'collapsed']
        },
        {
            id: 'ch2',
            label: 'ch2',
            alignment: 'right',
            title: 'Beyond the Buildings',
            image: '',
            imageAlt: '',
            description: "In the wake of the earthquake, open spaces became 'second cities': places where urban life reorganizes itself in reponse to a disaster ." +
            "As people fled damaged buildings, or those they feared would collapse, open spaces served as areas of refuge, gathering, and recovery. " +
            "In a park, plaza, or even sidewalk, those affected could recieve a range of resources: medical care, food, and even mental health support.",
            location: {
                center: [-99.1596, 19.4119],
                zoom: 13.7,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'open-spaces', opacity: 1, duration: 2000}, 
                {layer: 'gvt_acopios', opacity: 0}, 
                {layer: 'non_gvt_acopios', opacity: 0}, 
                {layer: 'deficit', opacity: 0}
            ],
            onChapterExit: [], 
            legend: ['damaged', 'collapsed', 'spaces']
        },
        {
            id: 'ch3',
            label: 'ch3',
            alignment: 'left',
            explore: true,
            title: 'Mapping mobility and community',
            image: '',
            imageAlt: '',
            description: "Can we get a glimpse into where Mexico City residents gathered? " + 
            "Looking at the location of centros de acopio, or gathering centers, is one way. " +
            "While Mexico City operates 30 official centers, RescateMX, a crowdsourced initiative, documented over 220 informal gathering centers, mainly in public spaces, after the earthquake. " +
            "Such data not only gives insight into how residents organized spatially to respond to the emergency, but also how community members mobilized to provide for each other.", 
            location: {
                center: [-99.1596, 19.4119],
                zoom: 12,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [{layer: 'non_gvt_acopios', opacity: 1, duration: 2000}, 
                {layer: 'gvt_acopios', opacity: 1, duration: 2000}, 
                {layer: 'deficit', opacity: 0}, 
                {layer: 'open-spaces', opacity: 1, duration: 2000}
            ],
            onChapterExit: [], 
            legend: ['damaged', 'collapsed', 'spaces', 'gvt', 'nongvt']
        },
        {
            id: 'ch4',
            label: 'ch4',
            alignment: 'full',
            title: '',
            image: '',
            imageAlt: '',
            description: "Access to public space varies considerably across Mexico City. " + 
            "Neighborhoods with fewer public spaces may have fewer opportunities for refuge and recovery, " +
            "regardless of their location within established seismic-risk zones. ",
            location: {
                center: [-99.1332, 19.4326],
                zoom: 9,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'easeTo',
            onChapterEnter: [{layer: 'gvt_acopios', opacity: 0}, 
                {layer: 'non_gvt_acopios', opacity: 0}, 
                {layer: 'open-spaces', opacity: 0}, 
                {layer: 'deficit', opacity:1}],
            onChapterExit: [], 
            legend: ['deficit']
        },

        {
            id: 'ch5',
            label: 'ch5',
            alignment: 'left',
            title: '',
            image: '../data/damage_map.png',
            imageAlt: '',
            description: "Many of these areas, such as the Southeast portion of Mexico City, fall outside of the typical earthquake damage zones. " +
            "A damage map or risk model may frame public space investment as unnecessary in these areas. However, we see that the built environment must not just enable communities" +
            " to withstand the impacts of the most probable events, but also remain resillient in the face of the least expected ones.", 
            location: {
                center: [-99.37104, 19.38880],
                zoom: 9.5,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'easeTo',
            onChapterEnter: [{layer: 'gvt_acopios', opacity: 0}, 
                {layer: 'non_gvt_acopios', opacity: 0}, 
                {layer: 'open-spaces', opacity: 0}, 
                {layer: 'deficit', opacity:1}],
            onChapterExit: [], 
            legend: ['deficit']
        }
    ]
};
