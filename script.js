// // ===============================
// // LOAD DATA
// // ===============================

// function loadData(callback){

//     d3.csv("data/rent_updated.csv")
//     .then(function(data){

//         data.forEach(d=>{
//             d.price = +d.price;
//             d.year = +d.year;
//         });


//         // Only San Francisco city listings
//         data = data.filter(d =>
//             d.city &&
//             d.city.toLowerCase() === "san francisco"
//         );
//         callback(data);
//     })
//     .catch(error=>{
//         console.error("CSV Error:", error);
//     });

// }



// // ===============================
// // SCENE 1
// // Average Rent in San Francisco Over Time
// // ===============================

// function drawScene1(){

// loadData(function(data){


// const avgRent = Array.from(

// d3.rollup(

// data,

// v=>d3.mean(v,d=>d.price),

// d=>d.year

// ),

// ([year,rent])=>({

// year:+year,

// rent

// })

// )

// .sort((a,b)=>a.year-b.year);



// d3.select("#chart").html("");



// const margin={
// top:70,
// right:40,
// bottom:60,
// left:80
// };


// const width=900-margin.left-margin.right;

// const height=500-margin.top-margin.bottom;



// const svg=d3.select("#chart")
// .append("svg")
// .attr(
// "width",
// width+margin.left+margin.right
// )
// .attr(
// "height",
// height+margin.top+margin.bottom
// );



// const g=svg.append("g")
// .attr(
// "transform",
// `translate(${margin.left},${margin.top})`
// );



// svg.append("text")
// .attr("x",margin.left)
// .attr("y",30)
// .attr("font-size","24px")
// .attr("font-weight","bold")
// .text(
// "Average Rent in San Francisco Over Time"
// );



// const x=d3.scaleLinear()

// .domain(
// d3.extent(avgRent,d=>d.year)
// )

// .range([0,width]);



// const y=d3.scaleLinear()

// .domain([
// 0,
// d3.max(avgRent,d=>d.rent)
// ])

// .nice()

// .range([height,0]);



// const line=d3.line()

// .x(d=>x(d.year))

// .y(d=>y(d.rent));



// g.append("path")

// .datum(avgRent)

// .attr("fill","none")

// .attr("stroke","steelblue")

// .attr("stroke-width",3)

// .attr("d",line);



// g.selectAll("circle")

// .data(avgRent)

// .enter()

// .append("circle")

// .attr("cx",d=>x(d.year))

// .attr("cy",d=>y(d.rent))

// .attr("r",4)

// .attr("fill","steelblue");

// // --------------------------------------------------
// // Annotation: Dot-com Bubble Burst (March 2000)
// // --------------------------------------------------

// // Find the average rent in 2000
// const dotCom = avgRent.find(d => d.year === 2001);

// if (dotCom) {

//     // Arrow line
//     g.append("line")
//         .attr("x1", x(2000.5))
//         .attr("y1", y(dotCom.rent + 500))
//         .attr("x2", x(dotCom.year))
//         .attr("y2", y(dotCom.rent))
//         .attr("stroke", "black")
//         .attr("stroke-width", 1.5);

//     // Annotation title
//     g.append("text")
//         .attr("x", x(2000))
//         .attr("y", y(dotCom.rent + 1000))
//         .attr("font-size", "13px")
//         .attr("font-weight", "bold")
//         .text("Dot-com bubble burst in March 2020 begins affecting rental market");

//     // Annotation body
//     g.append("text")
//         .attr("x", x(2000))
//         .attr("y", y(dotCom.rent + 800))
//         .attr("font-size", "12px")
//         .text("A recession followed for about");

//     g.append("text")
//         .attr("x", x(2000))
//         .attr("y", y(dotCom.rent + 650))
//         .attr("font-size", "12px")
//         .text("two years, reducing housing demand");
    
//     g.append("text")
//         .attr("x", x(2000))
//         .attr("y", y(dotCom.rent + 500))
//         .attr("font-size", "12px")
//         .text("due to higher unemployment rate.");
// }

// // --------------------------------------------------
// // Annotation: Housing Bubble Burst (March 2000)
// // --------------------------------------------------

// // Find the average rent in 2000
// const housing = avgRent.find(d => d.year === 2007);

// if (housing) {

//     // Arrow line
//     g.append("line")
//         .attr("x1", x(2007))
//         .attr("y1", y(housing.rent - 900))
//         .attr("x2", x(housing.year))
//         .attr("y2", y(housing.rent))
//         .attr("stroke", "black")
//         .attr("stroke-width", 1.5);

//     // Annotation title
//     g.append("text")
//         .attr("x", x(2007))
//         .attr("y", y(housing.rent - 1000))
//         .attr("font-size", "13px")
//         .attr("font-weight", "bold")
//         .text("Housing bubble burst in December 2007 begins affecting rental market");

//     // Annotation body
//     g.append("text")
//         .attr("x", x(2007))
//         .attr("y", y(housing.rent - 1200))
//         .attr("font-size", "12px")
//         .text("A recession followed for about");

//     g.append("text")
//         .attr("x", x(2007))
//         .attr("y", y(housing.rent - 1350))
//         .attr("font-size", "12px")
//         .text("two years, reducing housing demand");
    
//     g.append("text")
//         .attr("x", x(2007))
//         .attr("y", y(housing.rent - 1500))
//         .attr("font-size", "12px")
//         .text("due to higher unemployment rate.");
// }

// // --------------------------------------------------
// // Annotation: Slowing Growth
// // --------------------------------------------------

// // Find the average rent 
// const tech = avgRent.find(d => d.year === 2015);

// if (tech) {

//     // Arrow line
//     g.append("line")
//         .attr("x1", x(2015))
//         .attr("y1", y(tech.rent - 900))
//         .attr("x2", x(tech.year))
//         .attr("y2", y(tech.rent))
//         .attr("stroke", "black")
//         .attr("stroke-width", 1.5);

//     // Annotation title
//     g.append("text")
//         .attr("x", x(2015))
//         .attr("y", y(tech.rent - 1000))
//         .attr("font-size", "13px")
//         .attr("font-weight", "bold")
//         .text("Global market, especially tech startups, start cooling off after rapid growth");

//     // Annotation body
//     g.append("text")
//         .attr("x", x(2015))
//         .attr("y", y(tech.rent - 1200))
//         .attr("font-size", "12px")
//         .text("A recession followed for about");

//     g.append("text")
//         .attr("x", x(2015))
//         .attr("y", y(tech.rent - 1350))
//         .attr("font-size", "12px")
//         .text("two years, reducing housing demand");
    
//     g.append("text")
//         .attr("x", x(2015))
//         .attr("y", y(tech.rent - 1500))
//         .attr("font-size", "12px")
//         .text("due to higher unemployment rate.");
// }


// g.append("g")

// .attr(
// "transform",
// `translate(0,${height})`
// )

// .call(
// d3.axisBottom(x)
// .tickFormat(d3.format("d"))
// );



// g.append("g")

// .call(
// d3.axisLeft(y)
// .tickFormat(d=>"$"+d3.format(",")(d))
// );



// g.append("text")

// .attr("x",width/2)

// .attr("y",height+45)

// .attr("text-anchor","middle")

// .text("Year");



// g.append("text")

// .attr("transform","rotate(-90)")

// .attr("x",-height/2)

// .attr("y",-55)

// .attr("text-anchor","middle")

// .text("Average Rent");


// });

// }



// // ===============================
// // SCENE 2
// // Average Rent of Selected SF Neighborhoods Over Time
// // ===============================

// function drawScene2(){

// loadData(function(data){

//     // Selected neighborhoods for narrative comparison
//     const selectedNeighborhoods = [
//         "pacific heights",
//         "financial district",
//         "soma",
//         "mission district",
//         "ingleside",
//         "inner sunset"
//     ];

//     // City-wide average rent (same as Scene 1)
//     const avgRent = Array.from(

//         d3.rollup(

//             data,

//             v => d3.mean(v, d => d.price),

//             d => d.year

//         ),

//         ([year, rent]) => ({

//             year: +year,

//             rent

//         })

//     ).sort((a, b) => a.year - b.year);


//     // Filter only selected neighborhoods
//     const filtered = data.filter(d =>
//         selectedNeighborhoods.includes(
//             d.nhood.toLowerCase()
//         )
//     );


//     // Average rent by year and neighborhood
//     const neighborhoodTime = Array.from(

//         d3.rollup(

//             filtered,

//             v => d3.mean(v, d => d.price),

//             d => d.year,

//             d => d.nhood

//         ),

//         ([year, neighborhoods]) => ({

//             year: +year,

//             values: Array.from(

//                 neighborhoods,

//                 ([nhood, rent]) => ({

//                     nhood,

//                     rent

//                 })

//             )

//         })

//     ).sort((a, b) => a.year - b.year);


//     const series = selectedNeighborhoods.map(nhood => ({

//         nhood,

//         values: neighborhoodTime.map(d => {

//             const found = d.values.find(
//                 v => v.nhood === nhood
//             );

//             return {

//                 year: d.year,

//                 rent: found ? found.rent : null

//             };

//         })

//     }));


//     d3.select("#chart").html("");


//     const margin = {
//         top: 70,
//         right: 180,
//         bottom: 60,
//         left: 80
//     };

//     const width = 900 - margin.left - margin.right;
//     const height = 500 - margin.top - margin.bottom;


//     const svg = d3.select("#chart")
//         .append("svg")
//         .attr("width", width + margin.left + margin.right)
//         .attr("height", height + margin.top + margin.bottom);


//     const g = svg.append("g")
//         .attr(
//             "transform",
//             `translate(${margin.left},${margin.top})`
//         );


//     svg.append("text")
//         .attr("x", margin.left)
//         .attr("y", 30)
//         .attr("font-size", "24px")
//         .attr("font-weight", "bold")
//         .text("Scene 2: Average Rent by SF Neighborhood Over Time");


//     svg.append("text")
//         .attr("x", margin.left)
//         .attr("y", 55)
//         .attr("font-size", "14px")
//         .text("Neighborhoods compared against the San Francisco average.");


//     const x = d3.scaleLinear()
//         .domain(d3.extent(avgRent, d => d.year))
//         .range([0, width]);


//     const maxNeighborhood = d3.max(
//         series,
//         s => d3.max(
//             s.values,
//             d => d.rent
//         )
//     );

//     const maxAverage = d3.max(
//         avgRent,
//         d => d.rent
//     );

//     const y = d3.scaleLinear()
//         .domain([
//             0,
//             Math.max(maxNeighborhood, maxAverage)
//         ])
//         .nice()
//         .range([height, 0]);


//     const color = d3.scaleOrdinal()
//         .domain(selectedNeighborhoods)
//         .range(d3.schemeTableau10);


//     const line = d3.line()
//         .defined(d => d.rent != null)
//         .x(d => x(d.year))
//         .y(d => y(d.rent));


//     // --------------------------------------------------
//     // SF Average Line (Scene 1)
//     // --------------------------------------------------

//     g.append("path")
//         .datum(avgRent)
//         .attr("fill", "none")
//         .attr("stroke", "black")
//         .attr("stroke-width", 4)
//         .attr("stroke-dasharray", "8,4")
//         .attr("d", line);


//     g.selectAll(".avg-dot")
//         .data(avgRent)
//         .enter()
//         .append("circle")
//         .attr("class", "avg-dot")
//         .attr("cx", d => x(d.year))
//         .attr("cy", d => y(d.rent))
//         .attr("r", 4)
//         .attr("fill", "black");


//     // --------------------------------------------------
//     // Neighborhood Lines
//     // --------------------------------------------------

//     g.selectAll(".line")
//         .data(series)
//         .enter()
//         .append("path")
//         .attr("fill", "none")
//         .attr("stroke", d => color(d.nhood))
//         .attr("stroke-width", 3)
//         .attr("d", d => line(d.values));


//     // Neighborhood dots

//     series.forEach(s => {

//         g.selectAll("." + s.nhood.replace(/\s/g, ""))
//             .data(s.values.filter(d => d.rent != null))
//             .enter()
//             .append("circle")
//             .attr("cx", d => x(d.year))
//             .attr("cy", d => y(d.rent))
//             .attr("r", 3)
//             .attr("fill", color(s.nhood));

//     });


//     // --------------------------------------------------
//     // Axes
//     // --------------------------------------------------

//     g.append("g")
//         .attr(
//             "transform",
//             `translate(0,${height})`
//         )
//         .call(
//             d3.axisBottom(x)
//                 .tickFormat(d3.format("d"))
//         );


//     g.append("g")
//         .call(
//             d3.axisLeft(y)
//                 .tickFormat(d => "$" + d3.format(",")(d))
//         );


//     // Axis Labels

//     g.append("text")
//         .attr("x", width / 2)
//         .attr("y", height + 45)
//         .attr("text-anchor", "middle")
//         .text("Year");


//     g.append("text")
//         .attr("transform", "rotate(-90)")
//         .attr("x", -height / 2)
//         .attr("y", -55)
//         .attr("text-anchor", "middle")
//         .text("Average Rent");


//     // --------------------------------------------------
//     // Annotation: Dot-com Bubble Burst (March 2000)
//     // --------------------------------------------------

//     // Find the average rent in 2000
//     const dotCom = avgRent.find(d => d.year === 2001);

//     if (dotCom) {

//         // Arrow line
//         g.append("line")
//             .attr("x1", x(2001))
//             .attr("y1", 0)
//             .attr("x2", x(2001))
//             .attr("y2", height)
//             .attr("stroke", "black")
//             .attr("stroke-width", 1.5)
//             .attr("stroke-dasharray", "5,5");

//         // Annotation title
//         g.append("text")
//             .attr("x", x(2001.5))
//             .attr("y", y(dotCom.rent + 3000))
//             .attr("font-size", "13px")
//             .attr("font-weight", "bold")
//             .text("Dot-com bubble burst");

//         g.append("text")
//             .attr("x", x(2001.5))
//             .attr("y", y(dotCom.rent + 2800))
//             .attr("font-size", "13px")
//             .attr("font-weight", "bold")
//             .text("in March 2000");
//     }

//     // --------------------------------------------------
//     // Annotation: Housing Bubble Burst (March 2000)
//     // --------------------------------------------------

//     // Find the average rent in 2000
//     const housing = avgRent.find(d => d.year === 2007);

//     if (housing) {

//         // Arrow line
//         g.append("line")
//             .attr("x1", x(2007))
//             .attr("y1", 0)
//             .attr("x2", x(2007))
//             .attr("y2", height)
//             .attr("stroke", "black")
//             .attr("stroke-width", 1.5)
//             .attr("stroke-dasharray", "5,5");

//         // Annotation title
//         g.append("text")
//             .attr("x", x(2007.5))
//             .attr("y", y(housing.rent - 2000))
//             .attr("font-size", "13px")
//             .attr("font-weight", "bold")
//             .text("Housing bubble burst");
//         g.append("text")
//             .attr("x", x(2007.5))
//             .attr("y", y(housing.rent - 2200))
//             .attr("font-size", "13px")
//             .attr("font-weight", "bold")
//             .text("in December 2007");
//     }

//     // --------------------------------------------------
//     // Annotation: Slowing Growth
//     // --------------------------------------------------

//     // Find the average rent 
//     const tech = avgRent.find(d => d.year === 2015);

//     if (tech) {

//         // Arrow line
//         g.append("line")
//             .attr("x1", x(2015))
//             .attr("y1", 0)
//             .attr("x2", x(2015))
//             .attr("y2", height)
//             .attr("stroke", "black")
//             .attr("stroke-width", 1.5)
//             .attr("stroke-dasharray", "5,5");

//         // Annotation title
//         g.append("text")
//             .attr("x", x(2015.5))
//             .attr("y", y(tech.rent - 2000))
//             .attr("font-size", "13px")
//             .attr("font-weight", "bold")
//             .text("Global market start");
        
//         g.append("text")
//             .attr("x", x(2015.5))
//             .attr("y", y(tech.rent - 2200))
//             .attr("font-size", "13px")
//             .attr("font-weight", "bold")
//             .text("cooling off after");
        
//         g.append("text")
//             .attr("x", x(2015.5))
//             .attr("y", y(tech.rent - 2400))
//             .attr("font-size", "13px")
//             .attr("font-weight", "bold")
//             .text("rapid growth");
//     }
//     // --------------------------------------------------
//     // Legend
//     // --------------------------------------------------

//     const legend = svg.append("g")
//         .attr(
//             "transform",
//             `translate(${margin.left + width + 20},${margin.top})`
//         );


//     selectedNeighborhoods.forEach((nhood, i) => {

//         const row = legend.append("g")
//             .attr(
//                 "transform",
//                 `translate(0,${i * 25})`
//             );

//         row.append("rect")
//             .attr("width", 14)
//             .attr("height", 14)
//             .attr("fill", color(nhood));

//         row.append("text")
//             .attr("x", 20)
//             .attr("y", 12)
//             .attr("font-size", "13px")
//             .text(
//                 nhood.replace(/\b\w/g, c => c.toUpperCase())
//             );

//     });


//     // SF Average legend

//     const avgRow = legend.append("g")
//         .attr(
//             "transform",
//             `translate(0,${selectedNeighborhoods.length * 25})`
//         );

//     avgRow.append("line")
//         .attr("x1", 0)
//         .attr("x2", 14)
//         .attr("y1", 7)
//         .attr("y2", 7)
//         .attr("stroke", "black")
//         .attr("stroke-width", 4)
//         .attr("stroke-dasharray", "8,4");

//     avgRow.append("text")
//         .attr("x", 20)
//         .attr("y", 12)
//         .attr("font-size", "13px")
//         .text("SF Average");

// });



// }

// ===============================
// GLOBAL PARAMETERS
// ===============================

let selectedLocation = "average";
let selectedYear = 2005;

const START_YEAR = 2000;
const END_YEAR = 2018;


// ===============================
// LOAD DATA
// ===============================

function loadData(callback){

    d3.csv("data/rent_updated.csv")
    .then(function(data){

        data.forEach(d=>{
            d.price = +d.price;
            d.year = +d.year;
        });


        // Only San Francisco city listings
        data = data.filter(d =>
            d.city &&
            d.city.toLowerCase() === "san francisco"
        );


        callback(data);

    })
    .catch(error=>{
        console.error("CSV Error:", error);
    });

}



// ===============================
// SCENE 1
// Average Rent in San Francisco Over Time
// ===============================

function drawScene1(){

loadData(function(data){


const avgRent = Array.from(

    d3.rollup(

        data,

        v=>d3.mean(v,d=>d.price),

        d=>d.year

    ),

    ([year,rent])=>({

        year:+year,

        rent

    })

)

.sort((a,b)=>a.year-b.year);



d3.select("#chart").html("");



const margin={
    top:70,
    right:40,
    bottom:60,
    left:80
};


const width=900-margin.left-margin.right;

const height=500-margin.top-margin.bottom;



const svg=d3.select("#chart")

.append("svg")

.attr(
    "width",
    width+margin.left+margin.right
)

.attr(
    "height",
    height+margin.top+margin.bottom
);



const g=svg.append("g")

.attr(
    "transform",
    `translate(${margin.left},${margin.top})`
);





svg.append("text")

.attr("x",margin.left)

.attr("y",30)

.attr("font-size","24px")

.attr("font-weight","bold")

.text(
"Average Rent in San Francisco Over Time"
);





const x=d3.scaleLinear()

.domain(
    d3.extent(avgRent,d=>d.year)
)

.range([0,width]);




const y=d3.scaleLinear()

.domain([

    0,

    d3.max(avgRent,d=>d.rent)

])

.nice()

.range([height,0]);





const line=d3.line()

.x(d=>x(d.year))

.y(d=>y(d.rent));





g.append("path")

.datum(avgRent)

.attr("fill","none")

.attr("stroke","steelblue")

.attr("stroke-width",3)

.attr("d",line);





g.selectAll("circle")

.data(avgRent)

.enter()

.append("circle")

.attr("cx",d=>x(d.year))

.attr("cy",d=>y(d.rent))

.attr("r",4)

.attr("fill","steelblue");





// ===============================
// ANNOTATIONS
// ===============================


// Dot-com Bubble

const dotCom =
avgRent.find(d=>d.year===2001);


if(dotCom){

g.append("line")

.attr("x1",x(2001))

.attr("y1",0)

.attr("x2",x(2001))

.attr("y2",height)

.attr("stroke","black")

.attr("stroke-dasharray","5,5");



g.append("text")

.attr("x",x(2001)+10)

.attr("y",40)

.attr("font-size","13px")

.attr("font-weight","bold")

.text(
"Dot-com recession impact"
);

}



// Housing Bubble

const housing =
avgRent.find(d=>d.year===2007);



if(housing){

g.append("line")

.attr("x1",x(2007))

.attr("y1",0)

.attr("x2",x(2007))

.attr("y2",height)

.attr("stroke","black")

.attr("stroke-dasharray","5,5");



g.append("text")

.attr("x",x(2007)+10)

.attr("y",70)

.attr("font-size","13px")

.attr("font-weight","bold")

.text(
"Housing market crash"
);

}




// Tech growth slowdown

const tech =
avgRent.find(d=>d.year===2015);



if(tech){

g.append("line")

.attr("x1",x(2015))

.attr("y1",0)

.attr("x2",x(2015))

.attr("y2",height)

.attr("stroke","black")

.attr("stroke-dasharray","5,5");



g.append("text")

.attr("x",x(2015)+10)

.attr("y",100)

.attr("font-size","13px")

.attr("font-weight","bold")

.text(
"Growth begins slowing"
);

}





// ===============================
// AXES
// ===============================


g.append("g")

.attr(
"transform",
`translate(0,${height})`
)

.call(
d3.axisBottom(x)
.tickFormat(d3.format("d"))
);



g.append("g")

.call(
d3.axisLeft(y)
.tickFormat(
d=>"$"+d3.format(",")(d)
)
);




g.append("text")

.attr("x",width/2)

.attr("y",height+45)

.attr("text-anchor","middle")

.text("Year");




g.append("text")

.attr("transform","rotate(-90)")

.attr("x",-height/2)

.attr("y",-55)

.attr("text-anchor","middle")

.text("Average Rent");



});

}

// ===============================
// SCENE 2
// Average Rent of Selected SF Neighborhoods Over Time
// ===============================

function drawScene2(){

loadData(function(data){


    const selectedNeighborhoods = [

        "pacific heights",
        "financial district",
        "soma",
        "mission district",
        "ingleside",
        "inner sunset"

    ];



    // SF Average

    const avgRent = Array.from(

        d3.rollup(

            data,

            v=>d3.mean(v,d=>d.price),

            d=>d.year

        ),

        ([year,rent])=>({

            year:+year,

            rent

        })

    )

    .sort((a,b)=>a.year-b.year);




    // Neighborhood filter

    const filtered = data.filter(d=>

        selectedNeighborhoods.includes(
            d.nhood.toLowerCase()
        )

    );





    const neighborhoodTime = Array.from(

        d3.rollup(

            filtered,

            v=>d3.mean(v,d=>d.price),

            d=>d.year,

            d=>d.nhood

        ),


        ([year,values])=>({

            year:+year,

            values:Array.from(

                values,

                ([nhood,rent])=>({

                    nhood,

                    rent

                })

            )

        })

    )

    .sort((a,b)=>a.year-b.year);





    const series =
    selectedNeighborhoods.map(nhood=>({

        nhood,

        values:neighborhoodTime.map(d=>{

            const found=d.values.find(
                v=>v.nhood===nhood
            );


            return {

                year:d.year,

                rent:found?
                    found.rent:
                    null

            };

        })

    }));





    d3.select("#chart")
        .html("");




    const margin={

        top:70,

        right:180,

        bottom:60,

        left:80

    };



    const width=900-margin.left-margin.right;

    const height=500-margin.top-margin.bottom;





    const svg=d3.select("#chart")

        .append("svg")

        .attr(
            "width",
            width+margin.left+margin.right
        )

        .attr(
            "height",
            height+margin.top+margin.bottom
        );





    const g=svg.append("g")

        .attr(
            "transform",
            `translate(${margin.left},${margin.top})`
        );





    svg.append("text")

        .attr("x",margin.left)

        .attr("y",30)

        .attr("font-size","24px")

        .attr("font-weight","bold")

        .text(
        "Scene 2: Average Rent by SF Neighborhood Over Time"
        );





    svg.append("text")

        .attr("x",margin.left)

        .attr("y",55)

        .attr("font-size","14px")

        .text(
        "Neighborhoods compared against San Francisco average."
        );





    const x=d3.scaleLinear()

        .domain(
            d3.extent(avgRent,d=>d.year)
        )

        .range([0,width]);





    const maxRent=d3.max(

        series,

        s=>d3.max(
            s.values,
            d=>d.rent
        )

    );



    const y=d3.scaleLinear()

        .domain([

            0,

            Math.max(
                maxRent,
                d3.max(avgRent,d=>d.rent)
            )

        ])

        .nice()

        .range([height,0]);






    const color=d3.scaleOrdinal()

        .domain(selectedNeighborhoods)

        .range(d3.schemeTableau10);






    const line=d3.line()

        .defined(d=>d.rent!=null)

        .x(d=>x(d.year))

        .y(d=>y(d.rent));





    // SF average line

    g.append("path")

        .datum(avgRent)

        .attr("fill","none")

        .attr("stroke","black")

        .attr("stroke-width",4)

        .attr("stroke-dasharray","8,4")

        .attr("d",line);






    // Neighborhood lines


    g.selectAll(".neighborhood-line")

        .data(series)

        .enter()

        .append("path")

        .attr("fill","none")

        .attr(
            "stroke",
            d=>color(d.nhood)
        )

        .attr(
            "stroke-width",
            3
        )

        .attr(
            "d",
            d=>line(d.values)
        );







    // Axes


    g.append("g")

        .attr(
            "transform",
            `translate(0,${height})`
        )

        .call(

            d3.axisBottom(x)

            .tickFormat(d3.format("d"))

        );




    g.append("g")

        .call(

            d3.axisLeft(y)

            .tickFormat(
                d=>"$"+d3.format(",")(d)
            )

        );





    g.append("text")

        .attr("x",width/2)

        .attr("y",height+45)

        .attr("text-anchor","middle")

        .text("Year");





    g.append("text")

        .attr("transform","rotate(-90)")

        .attr("x",-height/2)

        .attr("y",-55)

        .attr("text-anchor","middle")

        .text("Average Rent");








    // ===============================
    // EVENT ANNOTATIONS
    // ===============================


    [
        {
            year:2001,
            label:"Dot-com recession"
        },

        {
            year:2007,
            label:"Housing bubble burst"
        },

        {
            year:2015,
            label:"Tech growth slows"
        }

    ]

    .forEach(event=>{


        g.append("line")

            .attr(
                "x1",
                x(event.year)
            )

            .attr(
                "x2",
                x(event.year)
            )

            .attr(
                "y1",
                0
            )

            .attr(
                "y2",
                height
            )

            .attr(
                "stroke",
                "black"
            )

            .attr(
                "stroke-dasharray",
                "5,5"
            );



        g.append("text")

            .attr(
                "x",
                x(event.year)+5
            )

            .attr(
                "y",
                20
            )

            .attr(
                "font-size",
                "12px"
            )

            .attr(
                "font-weight",
                "bold"
            )

            .text(event.label);


    });







    // ===============================
    // LEGEND
    // ===============================


    const legend=svg.append("g")

        .attr(

            "transform",

            `translate(${margin.left+width+20},${margin.top})`

        );





    selectedNeighborhoods.forEach((nhood,i)=>{


        const row=legend.append("g")

            .attr(
                "transform",
                `translate(0,${i*25})`
            );



        row.append("rect")

            .attr("width",14)

            .attr("height",14)

            .attr(
                "fill",
                color(nhood)
            );



        row.append("text")

            .attr("x",20)

            .attr("y",12)

            .attr("font-size","13px")

            .text(
                nhood.replace(
                    /\b\w/g,
                    c=>c.toUpperCase()
                )
            );


    });





    const avgLegend=legend.append("g")

        .attr(
            "transform",
            `translate(0,${selectedNeighborhoods.length*25})`
        );



    avgLegend.append("line")

        .attr("x1",0)

        .attr("x2",14)

        .attr("y1",7)

        .attr("y2",7)

        .attr("stroke","black")

        .attr("stroke-width",4)

        .attr("stroke-dasharray","8,4");



    avgLegend.append("text")

        .attr("x",20)

        .attr("y",12)

        .attr("font-size","13px")

        .text("SF Average");



});

}

// ===============================
// LINEAR REGRESSION FUNCTION
// ===============================

function linearRegression(data){

    const n = data.length;


    const sumX = d3.sum(data,d=>d.year);

    const sumY = d3.sum(data,d=>d.rent);


    const sumXY = d3.sum(
        data,
        d=>d.year*d.rent
    );


    const sumXX = d3.sum(
        data,
        d=>d.year*d.year
    );


    const slope =
    (
        n*sumXY - sumX*sumY
    )
    /
    (
        n*sumXX - sumX*sumX
    );


    const intercept =
    (
        sumY - slope*sumX
    )
    /
    n;



    return {

        slope,

        intercept

    };

}





// ===============================
// SCENE 3
// Interactive Historical + Prediction
// SF Average vs Selected Neighborhood
// ===============================

function drawScene3(){

loadData(function(data){


d3.select("#chart")
.html("");



// ===============================
// SF AVERAGE DATA
// ===============================

const sfData = Array.from(

    d3.rollup(

        data,

        v => d3.mean(v,d=>d.price),

        d => d.year

    ),

    ([year,rent]) => ({

        year:+year,

        rent

    })

)

.filter(d =>
    d.year >= START_YEAR &&
    d.year <= END_YEAR
)

.sort((a,b)=>a.year-b.year);





// ===============================
// SELECTED NEIGHBORHOOD DATA
// ===============================

const neighborhoodData = Array.from(

    d3.rollup(

        data.filter(d =>
            d.nhood &&
            d.nhood.toLowerCase() === selectedLocation
        ),

        v => d3.mean(v,d=>d.price),

        d => d.year

    ),

    ([year,rent]) => ({

        year:+year,

        rent

    })

)

.filter(d =>
    d.year >= START_YEAR &&
    d.year <= END_YEAR
)

.sort((a,b)=>a.year-b.year);





// ===============================
// SPLIT HISTORICAL DATA
// ===============================

const sfHistorical =
sfData.filter(d =>
    d.year <= selectedYear
);


const neighborhoodHistorical =
neighborhoodData.filter(d =>
    d.year <= selectedYear
);





// ===============================
// REGRESSION PREDICTIONS
// ===============================

const sfRegression =
linearRegression(sfHistorical);


const neighborhoodRegression =
linearRegression(neighborhoodHistorical);




const sfPrediction =
d3.range(
    selectedYear,
    END_YEAR+1
)

.map(year=>({

    year,

    rent:
    sfRegression.slope * year +
    sfRegression.intercept

}));




const neighborhoodPrediction =
d3.range(
    selectedYear,
    END_YEAR+1
)

.map(year=>({

    year,

    rent:
    neighborhoodRegression.slope * year +
    neighborhoodRegression.intercept

}));







// ===============================
// SVG SETUP
// ===============================


const margin={

    top:80,
    right:80,
    bottom:60,
    left:80

};


const width =
900-margin.left-margin.right;


const height =
500-margin.top-margin.bottom;



const svg =
d3.select("#chart")

.append("svg")

.attr(
"width",
width+margin.left+margin.right
)

.attr(
"height",
height+margin.top+margin.bottom
);



const g =
svg.append("g")

.attr(
"transform",
`translate(${margin.left},${margin.top})`
);






svg.append("text")

.attr("x",margin.left)

.attr("y",30)

.attr("font-size","24px")

.attr("font-weight","bold")

.text(
"Scene 3: Neighborhood Rent Compared With SF Average"
);




svg.append("text")

.attr("x",margin.left)

.attr("y",55)

.attr("font-size","14px")

.text(
"Historical rent is shown as solid lines. Future values are predicted using historical trends."
);






// ===============================
// SCALES
// ===============================


const x =
d3.scaleLinear()

.domain([
START_YEAR,
END_YEAR
])

.range([
0,
width
]);




const maxRent =
d3.max(

[
    ...sfHistorical,
    ...sfPrediction,
    ...neighborhoodHistorical,
    ...neighborhoodPrediction
],

d=>d.rent

);



const y =
d3.scaleLinear()

.domain([
0,
maxRent
])

.nice()

.range([
height,
0
]);




const line =
d3.line()

.x(d=>x(d.year))

.y(d=>y(d.rent));







// ===============================
// SF AVERAGE
// ===============================


// Historical

g.append("path")

.datum(sfHistorical)

.attr("fill","none")

.attr("stroke","black")

.attr("stroke-width",4)

.attr("d",line);



// Prediction

g.append("path")

.datum(sfPrediction)

.attr("fill","none")

.attr("stroke","black")

.attr("stroke-width",3)

.attr("stroke-dasharray","8,5")

.attr("d",line);








// ===============================
// NEIGHBORHOOD
// ===============================


// Historical

g.append("path")

.datum(neighborhoodHistorical)

.attr("fill","none")

.attr("stroke","steelblue")

.attr("stroke-width",4)

.attr("d",line);




// Prediction

g.append("path")

.datum(neighborhoodPrediction)

.attr("fill","none")

.attr("stroke","steelblue")

.attr("stroke-width",3)

.attr("stroke-dasharray","8,5")

.attr("d",line);







// ===============================
// SELECTED YEAR MARKER
// ===============================


g.append("line")

.attr("x1",x(selectedYear))

.attr("x2",x(selectedYear))

.attr("y1",0)

.attr("y2",height)

.attr("stroke","gray")

.attr("stroke-dasharray","5,5");




g.append("text")

.attr("x",x(selectedYear)+5)

.attr("y",50)

.attr("font-size","13px")

.attr("font-weight","bold")

.text(
"Prediction starts: "+selectedYear
);







// ===============================
// AXES
// ===============================


g.append("g")

.attr(
"transform",
`translate(0,${height})`
)

.call(

d3.axisBottom(x)

.tickFormat(d3.format("d"))

);




g.append("g")

.call(

d3.axisLeft(y)

.tickFormat(
d=>"$"+d3.format(",")(d)
)

);






g.append("text")

.attr("x",width/2)

.attr("y",height+45)

.attr("text-anchor","middle")

.text("Year");




g.append("text")

.attr("transform","rotate(-90)")

.attr("x",-height/2)

.attr("y",-55)

.attr("text-anchor","middle")

.text("Average Rent");


// ===============================
// EVENT ANNOTATIONS
// ===============================


[
    {
        year:2001,
        label:"Dot-com recession"
    },

    {
        year:2007,
        label:"Housing bubble burst"
    },

    {
        year:2015,
        label:"Tech growth slows"
    }

]

.forEach(event=>{


    g.append("line")

        .attr(
            "x1",
            x(event.year)
        )

        .attr(
            "x2",
            x(event.year)
        )

        .attr(
            "y1",
            0
        )

        .attr(
            "y2",
            height
        )

        .attr(
            "stroke",
            "black"
        )

        .attr(
            "stroke-dasharray",
            "5,5"
        );



    g.append("text")

        .attr(
            "x",
            x(event.year)+5
        )

        .attr(
            "y",
            20
        )

        .attr(
            "font-size",
            "12px"
        )

        .attr(
            "font-weight",
            "bold"
        )

        .text(event.label);


});




// ===============================
// LEGEND
// ===============================


const legend =
svg.append("g")

.attr(
"transform",
`translate(${margin.left},${margin.top})`
);



legend.append("line")

.attr("x1",0)

.attr("x2",25)

.attr("stroke","black")

.attr("stroke-width",4);


legend.append("text")

.attr("x",35)

.attr("y",5)

.text("SF Average");




legend.append("line")

.attr("x1",150)

.attr("x2",175)

.attr("stroke","steelblue")

.attr("stroke-width",4);



legend.append("text")

.attr("x",185)

.attr("y",5)

.text(
selectedLocation.replace(/\b\w/g,c=>c.toUpperCase())
);




legend.append("line")

.attr("x1",330)

.attr("x2",360)

.attr("stroke","black")

.attr("stroke-width",3)

.attr("stroke-dasharray","8,5");



legend.append("text")

.attr("x",370)

.attr("y",5)

.text("Prediction");



});

}







// ===============================
// TRIGGERS
// ===============================


function initializeControls(){



const locations=[

    {
        value:"average",
        label:"San Francisco Average"
    },

    {
        value:"pacific heights",
        label:"Pacific Heights"
    },

    {
        value:"financial district",
        label:"Financial District"
    },

    {
        value:"soma",
        label:"SOMA"
    },

    {
        value:"mission district",
        label:"Mission District"
    },

    {
        value:"ingleside",
        label:"Ingleside"
    },

    {
        value:"inner sunset",
        label:"Inner Sunset"
    }

];





const dropdown =
    d3.select("#locationSelect");



    // Clear existing options

    dropdown.html("");



    locations.forEach(location=>{


        dropdown.append("option")

        .attr(
            "value",
            location.value
        )

        .text(
            location.label
        );


    });




    dropdown.on("change", function(){


        selectedLocation = this.value;


        drawScene3();


    });






    const slider =
    d3.select("#yearSlider");



    slider.on("input", function(){


        selectedYear = +this.value;



        d3.select("#yearLabel")

        .text(selectedYear);



        drawScene3();


    });



}





// ===============================
// SCENE BUTTONS
// ===============================





document.addEventListener("DOMContentLoaded", function(){

    initializeControls();

    drawScene1();

});