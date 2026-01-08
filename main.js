const headerel=document.querySelector("header")
const mainel=document.querySelector("main")
const asideel=document.querySelector("aside")
const homeel=mainel.querySelector("#home")

let allArrOfObj={};
let arrofcart=JSON.parse(localStorage.getItem("cart"))||[];

async function fetchdata(){
    try {
        const response=await fetch("./asset/data.json");
        const data = await response.json();
        // console.log(data)
        renderData(data);
         allArrOfObj=data;
        
    } catch (err) {
        console.error(err)
        
    }
}
fetchdata()



const allpages=mainel.querySelectorAll("section")
const menubar=headerel.querySelector("#menubar")

menubar.addEventListener("click",() => {
    headerel.classList.toggle("h-fit")
})

function showpages(pageid){
    allpages.forEach((page)=>{
        console.log(page)
        page.style.display=pageid===page.id?"block":"none";
    })

}
showpages("home")

function showallpages(){
  allpages.forEach((page)=>{
    page.style.display="block";
  });

}
showallpages()


// NAVIGATE TO HOMEPAGE

const homepage=headerel.querySelector("h1")
homepage.addEventListener("click",()=>{
    window,scrollTo({
      top:0,
      behavior:"smooth"
    })
})

//click to navigate page

const navlist=headerel.querySelectorAll("nav ul li")
navlist.forEach((list)=>{    
list.addEventListener("click",()=>{
    showpages(list.dataset.page);
});


});

// click to cart function

const cartpage=headerel.querySelector("#cart")
cartpage.addEventListener("click",()=>{
    asideel.classList.toggle("!block")

});



const shoppage=mainel.querySelector("#shop")

const shopul=shoppage.querySelector("ul")

function renderData(data){
    shopul.innerHTML=`${Object.keys(data).map((list)=>`
        <li class="capitalize cursor-pointer border-b-2 h-10 rounded border-transparent hover:border-violet-500  hover:text-violet-500" data-key="${list}">
        

        ${list.split("_").join("")}

        </li>

        
        `)
        .join("")}
        `;
        // const firstkey=Object.keys(data)[0];
        // productcard(data[firstkey])


        const arrow=homeel.querySelector("#arrow")
        arrow.addEventListener("click",()=>{
          showpages("shop")
        })



const shopli=shopul.querySelectorAll("li")

shopli.forEach((li) => {
    li.addEventListener("click",()=>{
        productcard(data[li.dataset.key]);
    });
});

}
const cardcontainer=shoppage.querySelector("#cardcontainer")

function productcard(products){
    cardcontainer.innerHTML=`${products.map((card)=>`
        <figure class="border p-2">
        <div class="flex items-center justify-center">
        <img class=" h-[30vh]" src="${card.images[0].url}"/>
        
        </div>
        <figcaption>
        <table class="  w-full [&_td]:p-1">
        <tbody>
         <tr>
            <td>Name:</td>
            <td><p class="line-clamp-1">${card.name}</p></td>
          </tr>
            <tr>
            <td>Brand:</td>
            <td>${card.brand}</td>
          </tr>
            <tr>
            <td>Description:</td>
            <td>
            <p class="line-clamp-1">${card.description}</p>
            </td>
          </tr>
            <tr>
            <td>Price:</td>
            <td>${(card.price*90).toFixed(2)}</td>
          </tr>
          <tr>
            <td>
              <button onclick="handleview(${card.id})" class="outline text-lime-600 w-full hover:text-white hover:bg-lime-600">View</button></td>
            <td>
              <button id="addtocart" data-itemid="${card.id}" class="outline text-lime-600 w-full hover:text-white hover:bg-lime-600">Add To Cart</button></td>
          </tr>
          </tbody>
        </table>
        </figcaption>

        </figure>
        
        `).join("")}`

        const cartbtn=cardcontainer.querySelectorAll("#addtocart")

        cartbtn.forEach((btn)=>{

            btn.addEventListener("click",()=>{
                // console.log()
                const id=btn.dataset.itemid;

                const cartobj=products.find((f)=>f.id==id);

                const existcart=arrofcart.some((item)=>item.id===cartobj.id);

                if(existcart){
                  alert("Already Selected This Item")
                  return;
                }

                arrofcart.push(cartobj);
                addtocartitems(arrofcart)
                localStorage.setItem("cart",JSON.stringify(arrofcart))

            });
        });


}

function handleview(id){
  showpages("view");
  const viewpage=mainel.querySelector("#view article")

  const objtoarr=Object.values(allArrOfObj).flat()

  const foundobj=objtoarr.find((item)=>item.id===id);

  viewpage.innerHTML=`<figure class="w-[500px] font-bold border-2 p-3">
            <div class="flex items-center justify-center">
              <img src="${foundobj.images[0].url}"  class=""alt="">
            </div>
             <div class="flex justify-end gap-3">
            <div class=" flex flex-col items-center">
              <i class="fa-solid fa-heart text-3xl text-red-500 cursor-pointer"></i>
              <p class="text-xl text-red-500">Wishlist</p>
            </div>
            <div>
              <i class="fa-solid fa-share-nodes text-3xl text-sky-500 cursor-pointer"></i>
              <p class="text-xl text-sky-500">Share</p>
            </div>
          </div>
            <figcaption>
            <table class="[&_td]:p-1">
            <tr>
            <td>Name:</td>
            <td><p class="line-clamp-1">${foundobj.name}</p></td>
          </tr>
            <tr>
            <td>Brand:</td>
            <td>${foundobj.brand}</td>
          </tr>
            <tr>
            <td>Description:</td>
            <td>
            <p class="line-clamp-1">${foundobj.description}</p>
            </td>
          </tr>
            <tr>
            <td>Price:</td>
            <td>${(foundobj.price*90).toFixed(2)}</td>
          </tr>
             <tr>
            <td>Availability:</td>
            <td>${foundobj.availability}</td>
          </tr>
             <tr>
            <td>Rating:</td>
            <td>${foundobj.rating}</td>
          </tr>
             <tr>
            <td>Warranty:</td>
            <td>${foundobj.warranty}</td>
          </tr>
           </table>

            </figcaption>
          </figure>`;

}

const cartul=asideel.querySelector("ul");
const number=asideel.querySelector("#number")

function addtocartitems(cartitems){
    cartul.innerHTML=`${cartitems.map((item)=>` <li class="flex items-center justify-between gap-2 p-2">
        <figure class="w-40">
          <img src="${item.images[0].url}" alt="">
        </figure>
          <div class="flex-1">
            <h1 class="line-clamp-1">${item.name}</h1>
            <div class="flex items-center gap-3 mt-2">
              <button onclick="handleincrease(${item.id})"
                class="outline w-5 rounded text-red-600 hover:bg-red-600 hover:text-white rounded"
              >
                +
              </button>
              <span>${item.qty || 1}</span>
              <button onclick="handledecrease(${item.id})"
                class="outline w-5 rounded text-sky-600 hover:bg-sky-600 hover:text-white rounded"
              >
                -
              </button>
            </div>
          </div>
          <div class="">${(item.price * 90 * (item.qty || 1)).toFixed(2)}/-</div>
          <div>
            <button onclick="handledelete(${item.id})"
              class="outline rounded text-red-600 hover:bg-red-600 hover:text-white rounded px-2"
            >
              remove
            </button>
          </div>
        </li>
        `).join("")}`

        totalprice(cartitems)
       number.textContent =`${cartitems.length}`; 
}

addtocartitems(arrofcart)

function handleincrease(id){
    arrofcart=arrofcart.map((item)=>item.id===id?{...item,qty:(item.qty|| 1)+1}:item);
    addtocartitems(arrofcart);
    localStorage.setItem("cart",JSON.stringify(arrofcart));

}


function handledecrease(id){
    arrofcart=arrofcart.map((item)=>item.id===id?{...item,qty:(item.qty|| 1)-1}:item);
    addtocartitems(arrofcart);
    localStorage.setItem("cart",JSON.stringify(arrofcart));

}
function handledelete(id){
    arrofcart=arrofcart.filter((item)=>item.id !== id);
    addtocartitems(arrofcart);
    localStorage.getItem("cart",JSON.stringify(arrofcart))

}
function totalprice(carts) {
  const display = asideel.querySelector("#totalprice")

  const total = carts.reduce((acc, items)=>{
    return acc + items.price*(items.qty || 1)*90
  },0)
  display.textContent=`₹${total.toFixed(2)}/-`
}

const homebtn=homeel.querySelector("#homebtn")
homebtn.addEventListener("click",()=>{
  window,scrollTo({
    top:0,
    behavior:"smooth"
  })
})

const shopdiv=homeel.querySelector("#shopdiv")
const shopbtn=shopdiv.querySelectorAll("button")
shopbtn.forEach((btn)=>{
  btn.addEventListener("click",()=>{
    window,scrollTo({
      top:0,
      behavior:"smooth"
    })
  })
})

const aboutpage=mainel.querySelector("#about")
const aboutbtn=aboutpage.querySelector("#aboutbtn")
aboutbtn.addEventListener("click",()=>{
      window,scrollTo({
      top:0,
      behavior:"smooth"
    })

})

const profilepage=mainel.querySelector("#profile")
const profilebtn=profilepage.querySelector("#profilebtn")
profilebtn.addEventListener("click",()=>{
      window,scrollTo({
      top:0,
      behavior:"smooth"
    })

})