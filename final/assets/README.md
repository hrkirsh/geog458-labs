# Lab 7: Geo-Narrative

## File roles

- `config.js`: story data and camera choices. Coordinates use `[longitude, latitude]`.
- `index.html`: build sections and run the map.
- `style.css`: presentation, alignment, and responsive behavior.
- `snippets/`: exact code blocks supplied in the lab guide.
- `LICENSE.mapbox.txt`: license for the Mapbox template that inspired this adaptation.

## Datasets 
** indicates that URL requires Mexican VPN to access. If you try to access them directly, the URL will not load. 

- `severedamage.geojson` and `damaged.geojson`: points associated with 
collapsed and damaged buildings, respectively. Filtered by damage type in QGIS and exported as two geojson files. Source: https://cdmx.opendatasoft.com/explore/dataset/edificios-colapsados-cdmx/export/
   - `buffered_severe.geojson` and `buffered_damaged.geojson`: point data buffered in QGIS to produce square polygons associated with collapsed and damaged buildings, respectively. 
- `espacio_publico_new.geojson`: single polygon containing all public spaces in Mexico city. Reprojected in QGIS then exported. Source: https://datos.cdmx.gob.mx/dataset/espacio-publico-de-la-ciudad-de-mexico **
- `gvtacopios.geojson` and `nongvtacopios.geojson`: point data for centros de acopio (gathering spaces) listed by RescateCDMX. Spreadsheet page exported as csv and column names were adjusted to eliminate any spaces. Filtered by name in QGIS, reprojected, then exported as two geojson files. Government managed centers contain centro de acopio in their name. Source: https://docs.google.com/spreadsheets/d/1a-rZqtPUvHn-73sZEb7Epn4R9ouTiMfjPOysB-4hLYA/edit?gid=847546533#gid=847546533
- `deficit.geojson`: reprojected `rezago_esppublico.shp` data, containing each CDMX neighborhood and its associated public space deficit value (feature type `sumaval`). Deficit values are discrete, spanning from 0-6, with 0 being the HIGHEST deficit and 6 being the LOWEST. Source: https://datos.cdmx.gob.mx/dataset/rezago-de-espacio-publico-por-colonia **

## Submission
Title, your main intention, target audience, design (idea) sketch, data, and workflow.

### Project Overview
The Second City is a story map that aims to experiment with conventional modes of damage visualization. Its intention is less to provide practical statisical data and moreso to subvert typical narratives surrounding disaster resilience, such that a disaster's intensity can be understood solely by binary classifcations of infrastructural damage. It is mainly inspired by two journal articles: "The Influence of Urban Morphology on the Resilience of Cities Following an
Earthquake" (Allan et al., 2013) and "The adaptability of public space in Mexico City after an earthquake: a preliminary classification" (Castillo and Moreno, 2016). However, these both predate the 2017 Puebla earthquake, and very related papers have been published since. The target audience is the general public. It captures the disaster very broadly and does not go into too much detail about specific spatial or quantitative dynamics. 

### Challenges 
When I started the project, I wanted to use satellite or public infrastructural data to map how Mexico City's open spaces have changed since 2017. However, this proved to be rather difficult since registered open spaces are not limited to parks and plazas, but also wide streets, sidewalks, and even medians. After searching extensively for data that could work for this, I realized that very few resources even consider the role of public spaces in the context of this specific earthquake. This led me to consider how the earthquake's impact could be understood through the lens of where people were able to gather after it hit, rather than only looking at the buildings in which they could not. 

The project was heavily influenced by our module on narrative and storytelling. After falling down a rabbit hole of reading about earthquake disaster response, I realized that all buildings, even those that were not severely damaged, become "antagonists" in the wake of an earthquake. Even if they are engineered to resist earthquake tremors, it is difficult for people to still feel completely safe in them, especially after an unexpectedly severe quake. 

I will admit that I encountered a wide range of challenges throughout the project. For one, it took me an entire day to realize that my inability to access the CDMX Open Data Portal was not due to my computer being exceptionally slow, but rather because the site blocks all international IPs. This was easily resolved by using a Mexico VPN, but this not only slowed down my computer, making downloads take longer, but mysteriously translated half my websites into Slovak. The other portion of my data is from RescateMX's compiled support spreadsheet. This is really cool, so if you have the chance, here is the link: https://docs.google.com/spreadsheets/d/1a-rZqtPUvHn-73sZEb7Epn4R9ouTiMfjPOysB-4hLYA/edit?gid=847546533#gid=847546533. 

Once I acquired all my data, I loaded it into QGIS to visualize it. This was where the largest challenge began, of deciding what message I actually wanted my StoryMap to convey. I am very used to projects similar to the dashboard, where the majority of my time is spent cleaning the data and coding to improve usability. However, for this project, the most data cleaning I did was splitting latitude and longitude into two separate cells. Instead, the bulk of my time was spent playing around in QGIS to understand what the data really meant, and only then could I decide what story I would be telling. Firstly, I did not do Lab 6 becuase I was originally planning on doing a dashboard, so it took me a little while to get a good grasp of the starter code and all the capabilities of the story map. Then, I drafted and redrafted chapter descriptions, but I found this a bit counterintuitive without fully being able to toggle the map. It is harder than it seems: making your own map based on a story while simultaenously making your own story based on the map. I also spent a while experimenting with the map's colors and symbology. I wanted to experiment with "flipping" the map's focus from the buildings to the public spaces, but I didn't want it to be overly confusing since I didn't want to confuse or overwhelm viewers. Ultimately, the overall learning curve was time consuming, and my final product was not necesarily as polished or technically "complex" as a dashboard could have been. However, on a personal level, I learned so much doing this project. Much of my process looked very different from my typical workflow, but I realize that I need to integrate these "storytelling" steps into all of my future projects, regardless of their medium. While the end result is very far from perfect, I am still proud of it!


References: 
- https://www.platformspace.net/home/from-rubble-to-ruins-post-earthquake-response-and-the-reconstruction-process-in
- https://www.researchgate.net/publication/308858324_The_adaptability_of_public_space_in_Mexico_City_after_an_earthquake_a_preliminary_classification
- https://docs.mapbox.com/mapbox-gl-js/guides/styles/work-with-layers/