import {useRef,useState} from "react";
import "./Header.css";
function Add() {

    function scrollRight(){
              document.getElementById("slider1")
              .scrollBy({left:400,behavior:"smooth"})
              }

    function scrollLeft(){
              document.getElementById("slider1")
              .scrollBy({left:-400,behavior:"smooth"})
              }

              

    function scrollRightt(){
              document.getElementById("slider2")
              .scrollBy({left:400,behavior:"smooth"})
              }

    function scrollLeftt(){
              document.getElementById("slider2")
              .scrollBy({left:-400,behavior:"smooth"})
              }

    function scrollRighttt(){
              document.getElementById("slider3")
              .scrollBy({left:400,behavior:"smooth"})
              }

    function scrollLefttt(){
              document.getElementById("slider3")
              .scrollBy({left:-400,behavior:"smooth"})
              }

    const sliderRef= useRef(null);
    const [active,setactive]=useState(0);

    const scrollToSlide=(index) =>{
        const cardwidth=550;
        sliderRef.current.scrollTo({left:index *cardwidth, behavior:"smooth"});
        setactive(index);    
    };    

    return (
        <>

        <div className="containe">
            <div id="mycarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#mycarousel" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#mycarousel" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#mycarousel" data-bs-slide-to="2" ></button>
                    <button type="button" data-bs-target="#mycarousel" data-bs-slide-to="3" ></button>
                    <button type="button" data-bs-target="#mycarousel" data-bs-slide-to="3" ></button>
                    <button type="button" data-bs-target="#mycarousel" data-bs-slide-to="4" ></button>
                    <button type="button" data-bs-target="#mycarousel" data-bs-slide-to="5" ></button>
                    <button type="button" data-bs-target="#mycarousel" data-bs-slide-to="6" ></button>
                    <button type="button" data-bs-target="#mycarousel" data-bs-slide-to="7" ></button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/files/8000X3000_Horizontal_-_Moodshot-06_1024x@2x.jpg?v=1764849805" className="d-block w-100"/>
                    </div>

                     <div className="carousel-item">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/files/tiramisu_desktop_1024x@2x.jpg?v=1764760921" className="d-block w-100"/>
                    </div>

                    <div className="carousel-item">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/files/cheesecake_with_mango_sauce_desktop_c0a30e1f-fca4-49ff-840f-1e7308821b3f_1024x@2x.jpg?v=1764760921" className="d-block w-100"/>
                    </div>

                    <div className="carousel-item">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/files/Muffin_desktop_1024x@2x.jpg?v=1764760921" className="d-block w-100"/>
                    </div>

                    <div className="carousel-item">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/files/brownie_desktop_1024x@2x.jpg?v=1764760921" className="d-block w-100"/>
                    </div>

                    <div className="carousel-item">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/files/8000X3000_Horizontal_-_Moodshot-03_1024x@2x.jpg?v=1764849985" className="d-block w-100"/>
                    </div>

                    <div className="carousel-item">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/files/8000X3000_Horizontal_-_Moodshot-08_1024x@2x.jpg?v=1764849806" className="d-block w-100"/>
                    </div>

                    <div className="carousel-item">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/files/8000X3000_Horizontal_-_Moodshot-07_1024x@2x.jpg?v=1764931532" className="d-block w-100"/>
                    </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#mycarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                    
                </button>

                <button className="carousel-control-next" type="button" data-bs-target="#mycarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                    
                </button>
            </div>
        </div>

        <section className="trendprod">
            <div className="container">
                <p className="title">
                    <span className="pink"><b>What's</b></span>
                    <span className="brown"><b>New ?</b></span>
                </p>

                <div className="slider-container">

                <button className="arrow left" onClick={scrollLeft}>❮</button>

                <div className="product-slider" id="slider1">
                
                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Tiramisu_Cheesecake_414x@2x.png?v=1764762258" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Tiramisu</h2>
                            <p className="wrd">Cheesecake</p>
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Classic_Cheesecake_with_Mango_Sauce_414x@2x.png?v=1764762258" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Classic with Mango Sauce </h2>
                            <p className="wrd">Cheesecake</p>
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Blueberry_Crumble_Muffin_414x@2x.png?v=1764762259" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Blueberry Crumble</h2>
                            <p className="wrd">Muffin</p>
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Choco_Walnut_Brownie_414x@2x.png?v=1764762258" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Choco Walnut</h2>
                            <p className="wrd">Brownie</p>
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                     <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Saffron_Gelato_414x@2x.png?v=1764762258" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Saffron</h2>
                            <p className="wrd">Gelato</p>
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>
                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Biscoff_Cheesecake_Gelato_414x@2x.png?v=1764762258" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Biscoff Cheesecake</h2>
                            <p className="wrd">Gelato</p>
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Strawberry_Cream_Gelato_414x@2x.png?v=1764762258" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Strawberry & Cream</h2>
                            <p className="wrd">Gelato</p>
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>
                    
                
                </div>

                <button className="arrow right" onClick={scrollRight}>❯</button>

                </div>

                
            </div>
        </section>

        <section className="trendprodd">
            <div className="container">
                <p className="title">
                    <span className="pink"><b>Shop by</b></span>
                    <span className="brown"><b>Range</b></span>
                </p>

                <div className="slider-container">

                <button className="arrow left" onClick={scrollLeftt}>❮</button>

                <div className="product-slider" id="slider2">
                
                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Snickers-Caramel-Sundae_414x@2x.png?v=1698414156" className="carimg" height="300" width="300"/>
                        </div>
                        
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/add-ons_40ad4690-9eeb-46fe-b929-a1619ea181b9_414x@2x.png?v=1698414157" className="carimg" height="300" width="300"/>
                        </div>
                        
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Variety-Pack_4c80af1b-2b50-44ae-8564-2b39d1fcf8c3_414x@2x.png?v=1698414156" className="carimg" height="300" width="300"/>
                        </div>
                        
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Winter-Launch_ffebc6f0-f94d-4a3b-b11e-8ccbfeb06265_414x@2x.png?v=1698414156" className="carimg" height="300" width="300"/>
                        </div>
                        
                        
                    </div>

                     <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/SCOOPS_d9897fbb-eccc-4995-af2f-a41db70e9c65_414x@2x.png?v=1698414156" className="carimg" height="300" width="300"/>
                        </div>
                        
                        
                    </div>
                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/BEVERAGE_95b0dcd1-b12e-4947-87ae-d17feaf2889b_414x@2x.png?v=1698414157" className="carimg" height="300" width="300"/>
                        </div>
                        
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Arctic-IC-Pizza_c82eef5c-e769-485e-a97b-906ff0fe1ab7_414x@2x.png?v=1698414157" className="carimg" height="300" width="300"/>
                        </div>
                        
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Cakes_08fe6ba3-ff60-4e01-abda-db35cfca8171_414x@2x.png?v=1698414156" className="carimg" height="300" width="300"/>
                        </div>
                        
                        
                    </div>
                    
                
                </div>

                <button className="arrow right" onClick={scrollRightt}>❯</button>

                </div>

                
            </div>
        </section>


        <section className="trendprod">
            <div className="container">
                <div className="title">
                    <h2 className="pink"><b>All Time</b></h2>
                    <h2 className="brown"><b>Favorites</b></h2>
                </div>

                <div className="slider-container">

                <button className="arrow left" onClick={scrollLefttt}>❮</button>

                <div className="product-slider" id="slider3">
                
                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Website-BlackCurrant_414x@2x.png?v=1722322356" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Black currant</h2>
                            
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Homepage_product_r1-01_414x@2x.png?v=1681714415" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Very Berry Strawberry</h2>
                            
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/CottonCandy--450ml---1043sq_414x@2x.png?v=1698056994" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Cotton Candy</h2>
                            
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/MississippiMud-450ml---1043sq_414x@2x.png?v=1698057067" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Mississippi Mud</h2>
                            
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                     
                    
                
                </div>

                <button className="arrow right" onClick={scrollRighttt}>❯</button>

                </div>

                
            </div>
        </section>


        <section className="trendprod">
            <div className="container">
                <div className="title">
                    <span><img src="https://cdn.shopify.com/s/files/1/0624/7065/2146/files/BR_Icon_1520d453-9aa4-4480-894f-2d8a87c9f4e8.png?v=1681383797" height="25" width="65" className="px-2 mb-1"/></span>
                    <span className="pink"><b>Inside</b></span>
                    <span className="brown"><b>Scoop</b></span>
                </div>

                <div className="carousel-wrapper">

                    <div className="range" ref={sliderRef}>
                        <div className="card">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/articles/mount-everst-sundae-cropped-1653647615_04bae524-fa77-495a-bb54-8a65aa3b0ed1_x260_crop_center@2x.jpg?v=1659946040" height="300" width="500"className="icream"/>
                        <h3 className="colring">Here Are 7 Delicacies To Satiate Those Summer Cravings Before The Season Comes To A Close</h3>
                        <p>The Mount Everest Sundae is the tallest Sundae ever so make sure you go with a bunch of friends because this is loaded with ice creams you can’t ha...</p>
                        <h6 className="colring"><a href="https://www.whatshot.in/mumbai/here-are-7-delicacies-to-satiate-those-summer-cravings-before-the-season-comes-to-a-close-c-36061" Target="_blank">Read More..</a></h6>
                        </div>
                    

                    
                        <div className="card">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/articles/Hersheys-Chocolate-Overload-min_x260_crop_center@2x.webp?v=1683525528" height="300" width="500"className="icream"/>
                        <h3 className="colring">5 new ice cream flavours to elevate your dessert menu this summer</h3>
                        <p>Two things you relished as a kid are coming together. Baskin Robbins teamed up with Hershey’s for a divine summer collaboration.</p>
                        <h6 className="colring"><a href="https://www.lifestyleasia.com/ind/food-drink/five-new-ice-cream-flavours-to-elevate-your-dessert-keventers-hersheys-menu-this-summer/" Target="_blank">Read More..</a></h6>
                        </div>
                    

                    
                        <div className="card">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/articles/Baskin-Robbins-Happyness-Gift-Pack-1-768x614_x260_crop_center@2x.jpg?v=1644927840" height="300" width="500"className="icream"/>
                        <h3 className="colring">This Thanksgiving Day, surprise your loved ones with these 5 gifts</h3>
                        <p>Be it for your guests, friends, and family, or simply to adorn your home for the holidays, here are 5 gifts that can be perfect for everyone.</p>
                        <h6 className="colring"><a href="https://www.apnnews.com/this-thanksgiving-day-surprise-your-loved-ones-with-these-5-gifts/" Target="_blank">Read More..</a></h6>
                        </div>
                    

                    
                        <div className="card">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/articles/3_x260_crop_center@2x.png?v=1644928298" height="300" width="500"className="icream"/>
                        <h3 className="colring">Celebrating the festive season with good food and love: Here's what to pick for your loved ones</h3>
                        <p>Here is a detailed guide for foodies who are searching for gift options for Diwali, Dhanteras and Bhaidooj.</p>
                        <h6 className="colring"><a href="https://recipes.timesofindia.com/articles/features/celebrating-the-festive-season-with-good-food-and-love-heres-what-to-pick-for-your-loved-ones/articleshow/87452559.cms" Target="_blank">Read More..</a></h6>
                        </div>
                    

                    
                        <div className="card">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/articles/Artwork-N-2_x260_crop_center@2x.jpg?v=1660041732" height="300" width="500"className="icream"/>
                        <h3 className="colring">Which Ice Cream Suits Your BFF?</h3>
                        <p>Celebrating our crazy, unlike-anyone-else friends this Friendship Day! The day we all enjoyed as kids is finally here…Friendship Day! Think friends...</p>
                        <h6 className="colring"><a href="https://www.whatshot.in/delhi-ncr" Target="_blank">Read More..</a></h6>
                        </div>
                    
                    

                    
                        <div className="card">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/articles/Vegan_3_x260_crop_center@2x.jpg?v=1662465526" height="300" width="500"className="icream"/>
                        <h3 className="colring">Here Are 7 Delicacies To Satiate Those Summer Cravings Before The Season Comes To A Close</h3>
                        <p>The Mount Everest Sundae is the tallest Sundae ever so make sure you go with a bunch of friends because this is loaded with ice creams you can’t ha...</p>
                        <h6 className="colring"><a href="" Target="_blank">Read More..</a></h6>
                        </div>
                    

                    
                        <div className="card">
                        <img src="https://baskinrobbinsindia.com/cdn/shop/articles/Winter-SM-Launch_R2-02_x260_crop_center@2x.jpg?v=1669199310" height="300" width="500"className="icream"/>
                        <h3 className="colring">The More The Desserts, The Merrier You Are!</h3>
                        <p>We all know the more, the merrier. But is there such a thing as having too many choices? In life, perhaps. 
                             At Baskin Robbins? No way!  Famous for ...</p>
                        <h6 className="colring" Target="_blank" ><a href="">Read More..</a></h6>
                        </div>   
                    </div>
              
                </div>
            
            <div className="dots">
                {[0,1,2,3,4,5].map((i)=>(
                    <span 
                    key={i}
                    className={active===i? "dot active" : "dot"}
                    onClick={()=>scrollToSlide(i)}></span>

                ))}
            </div>    

            </div>
        </section>


        <div className="final">
           <div className="row">
            <div className="col-xs-4 col-sm-4 col-md-4 col-lg-4 spacing">
            <ul>
                <li className="ist">Home</li>
                <li className="ist">About Us</li>
                <li className="ist">Our Stores</li>
                <li className="ist">Blog Us</li>
            </ul>
            </div>

            
            <div className="col-xs-4 col-sm-4 col-md-4 col-lg-4 spacing1">
            <ul>
                <li className="ist">Contact Us</li>
                <li className="ist">Frnchise Enquiry</li>
                <li className="ist">Privacy Policy</li>
                <li className="ist">Terms & Condition</li>
            </ul>
            </div>

            <div className="col-xs-4 col-sm-4 col-md-4 col-lg-4 spacing2">
            <ul>
                <li className="ist">Subscribe to Newsletter</li>
                <div className="fill1">
                    
                    <span><input  className="form-control fill" type="email"id="mail_id" name="mail" placeholder="Enter Your Email"/></span>
                    <span><button type="button" className="btn btn-md click">Submit</button></span>
                </div>
            </ul>
            </div>
            </div>
        

        <div className="row">
            <div className="col-xs-4 col-sm-4 col-md-4 col-lg-4 las">
                 <p>Copyright | Baskins Robbins India</p>
            </div>

            <div className="col-xs-4 col-sm-4 col-md-4 col-lg-4 las1">
                 <span><a href="www.youtube.com/@BaskinRobbinsIn"><i className="bi bi-youtube ico" ></i></a></span>
                 <span><i className="bi bi-instagram ico"></i></span>
                 <span><i className="bi bi-twitter ico"></i></span>
                 <span><i className="bi bi-facebook ico"></i></span>
            </div>

            <div className="col-xs-4 col-sm-4 col-md-4 col-lg-4 las2">
                 <p>Sitemap</p>
            </div> 
        </div>
        </div>

         
          
        </>
        
    )
}
export default Add;