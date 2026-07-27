import { useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import "./About.css";



const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

function About() {
  // 👉 Tooltip state (stores name + position + visibility)
  const [tooltip, setTooltip] = useState({
    name: "",
    x: 0,
    y: 0,
    visible: false
  });

  function scrollRighttt(){
              document.getElementById("slider3")
              .scrollBy({left:400,behavior:"smooth"})
              }

    function scrollLefttt(){
              document.getElementById("slider3")
              .scrollBy({left:-400,behavior:"smooth"})
              }

  return (
    <>
    <div className="backimg">
      <h1>Who We Are !?</h1>
      <div className="row">
        
        {/* 🌍 MAP SECTION */}
        <div className="col-xs-12 col-sm-6 col-md-8 col-lg-8">
          <div className="map-container">
            <ComposableMap>
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      style={{
                        default: {
                          fill: "rgb(255, 255, 255)",
                          outline: "none"
                        },
                        hover: {
                          fill: "#fa0b6f",
                          outline: "none"
                        },
                        pressed: {
                          fill: "#ffffff",
                          outline: "none"
                        }
                      }}

                      // 👉 SHOW TOOLTIP
                      onMouseEnter={(e) => {
                        setTooltip({
                          name: geo.properties.name,
                          x: e.clientX,
                          y: e.clientY,
                          visible: true
                        });
                      }}

                      // 👉 HIDE TOOLTIP
                      onMouseLeave={() => {
                        setTooltip({ ...tooltip, visible: false });
                      }}
                    />
                  ))
                }
              </Geographies>
            </ComposableMap>

            {/* 👉 TOOLTIP UI */}
            {tooltip.visible && (
              <div
                className="map-tooltip"
                style={{
                  top: tooltip.y - 40,
                  left: tooltip.x
                }}
              >
                {tooltip.name}
              </div>
            )}
          </div>
        </div>

        
        <div className="col-xs-12 col-sm-6 col-md-4 col-lg-4">
          <div className="txts">
            <p>
             We may have started out in North America, but today, Baskin Robbins is
              present in over 50 countries around the world, with almost 7000 stores worldwide. 
              You might be pleasantly surprised to find us in places you never expected!
            </p>
            <p>
             Baskin Robbins is one of the world’s largest ice cream chains globally.
              Our exciting menu with includes universal favorites like the delicious 
              Mississippi Mud and Mint Milk Chocolate along with local favorite flavors 
              like Honey Nut Crunch and Alphonso Mango.
            </p>
            <p>
              No matter where you go, you will find unparalleled quality and variety in every Baskin Robbins store.
            </p>
          </div>
        </div>

      </div>
    </div>
    <div className="hd">
            <p  className="hd1"><span>Dig Into</span></p><p className="hd2"><span>Our History</span></p>

    </div>
        <div className="row">
          <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
            <img src="https://baskinrobbinsindia.com/cdn/shop/files/OG_Store_1024x@2x.png?v=1681453559" height="400" width="700" className="im1"/>
          </div>
          <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
            <h6 className="hsix">We’ve been serving Happyness in a cup (or on a cone!) since 1945.
               So grab a spoon and dig deeper into our history- there’s a treasure trove of
                innovation and creativity waiting for you!</h6>
              <img src="https://baskinrobbinsindia.com/cdn/shop/files/Robbin_8723f605-95c7-4f3b-9de8-bf954d306090_1024x@2x.png?v=1681453564" className="pho" height="500" width="400"/>
          </div>
        </div>

        <div className="bg1">
          <div className="bg2">
            <p className="bg3"><b>About</b></p>
            <img className="bg4"src="https://cdn.shopify.com/s/files/1/0624/7065/2146/files/BR_Icon_1520d453-9aa4-4480-894f-2d8a87c9f4e8.png?v=1681383797" height="45" width="100"/>
            <p className="bg3">India</p>
          </div>
          <img src="https://baskinrobbinsindia.com/cdn/shop/files/India_Map_1920x.png?v=1681449906"height="800" width="900" className="pho1"/>
        </div>

        <div className="prr">
          <p>Brought to India in 1993, Baskin Robbins has cemented its place as India’s much
             loved ice cream brand.We constantly endeavor to maintain highest standards
              of quality. Baskin Robbins today operates more than 800+ exclusive Ice Cream 
              Parlours across over 230 cities, making it amongst the largest exclusive ice cream retail 
              chains in India.Its portfolio of 31 high quality international and Indian flavors 
              are made with cows milk and are 100% vegetarian. These represent diverse taste 
              profiles and cater to the needs of millions of customers.</p>

          <p>Baskin Robbins was brought to India through a joint venture with the 
            Graviss Group- a pioneer in the F&B industry in India. Founded by
             Mr. I.K. Ghai in 1945, the Group currently owns and manages Baskin 
             Robbins India, The Brooklyn Creamery, The InterContinental Hotel on
              Marine Drive, Mayfair Banquets, and Zaffran- a chain of modern Indian
               dining restaurants- amongst other sub-brands.</p>
        </div>

        <div className="backimg">
          <div className="sp my-100">
                    <div><span className="brown"><b>What Makes</b></span>
                    <span className="whi"><b>Us Special !?</b></span></div>
          </div>
          <div className="container">
          <div className="row">
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-4 cont" >
              <img src="https://baskinrobbinsindia.com/cdn/shop/files/Veg_x110@2x.png?v=1681288558" height="130" weight="130"/>
              <p>100%</p>
              <p>vegetarian</p>
            </div>
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-4 cont" >
              <img src="https://baskinrobbinsindia.com/cdn/shop/files/Cow_x110@2x.png?v=1681288643" height="130" weight="130"/>
              <p>Made With</p>
              <p>Cow Milk</p>
            </div>
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-4 cont" >
              <img src="https://baskinrobbinsindia.com/cdn/shop/files/BR_x110@2x.png?v=1681288559" height="130" weight="130"/>
              <p>Over 31 Premium,</p>
              <p>international flavours and toppings</p>
            </div>

          </div>

          <div className="row">
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-4 cont" >
              <img src="https://baskinrobbinsindia.com/cdn/shop/files/Ingredients_x110@2x.png?v=1681288558" height="130" weight="130"/>
              <p>Rich Ingridients.</p>
              <p>Premium Quality.</p>
            </div>
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-4 cont" >
              <img src="https://baskinrobbinsindia.com/cdn/shop/files/Cone_x110@2x.png?v=1681288643" height="130" weight="130"/>
              <p>Outstanding Product</p>
              <p>Innovations</p>
            </div>
            <div className="col-xs-12 col-sm-6 col-md-4 col-lg-4 cont" >
              <img src="https://baskinrobbinsindia.com/cdn/shop/files/Store_x110@2x.png?v=1681288558" height="130" weight="130"/>
              <p>Largest Icecream</p>
              <p>Retails chain</p>
            </div>

          </div>


          </div>
        </div>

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
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/CnC_414x@2x.png?v=1681194846" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Cookies 'N Cream</h2>
                            
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Vanilla_414x@2x.png?v=1681194846" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Classic Vannila</h2>
                            
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Dark_Choco_414x@2x.png?v=1681194846" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Three cheers Chocolate</h2>
                            
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Black_Current_414x@2x.png?v=1681194846" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Black Current</h2>
                            
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                    <div className="product-card">
                        
                        <div className="car">
                            <img src="https://baskinrobbinsindia.com/cdn/shop/files/Hazelnut_414x@2x.png?v=1681194846" className="carimg" height="300" width="300"/>
                        </div>
                        <h2 className="boldwrd">Hazelnut Rocher</h2>
                            
                            <button type="Button" className="btn btn-md order">Order Now</button>
                        
                    </div>

                     
                    
                
                </div>

                <button className="arrow right" onClick={scrollRighttt}>❯</button>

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
  );
}

export default About;