//sample data
const items=[
    {name:"Apple",catagory:"Fruit", price:55},
    {name:"Orange", catagory:"Fruit",price:22},
    {name:"Banana", catagory: "Fruit", price:15},
    {name:"Lemon", catagory:"Fruit", price:10},
    {name:"Cabbage", catagory:"Vegetable", price:5}
];

//get the display elements
const input=document.getElementById("searchInput"); //get the input element
const results=document.getElementById("results"); //get the result div


function render(filtered){
    //clear the input 
    results.innerHTML="";
    //if the filtered item length is 0, render no results
    if(filtered.length===0){
        results.innerHTML=`<div class="no-results">No result found</div>`;

        return;
    }

    //go over each elements and create a div element add the result 
    filtered.forEach(item=>{
        //create a div element
        const div=document.createElement("div");
        //add a class
        div.classList.add("item");
        //access the innerHTML and add the items
        div.innerHTML=`<strong>${item.name}</strong><br><br>
                        Catagory:${item.catagory}<br>
                        Price: ${item.price}`;
                        //append to the result
        results.appendChild(div);
    });
}

//initial render
render(items);


//add event listener to the input element
input.addEventListener("input",()=>{
  //get the text 

  const text=input.value.toLowerCase();
  //filter the elements
  const filtered=items.filter(item=>{
    return (item.name.toLowerCase().includes(text)||item.catagory.toLowerCase().includes(text));
  });

  render(filtered);
});