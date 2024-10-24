import React from "react";

const CardComponent = () => {
  return (
    <div>
      <style>{`
       

        .card-component-container {
          display: grid;
          height: 100vh;
          grid-template-rows: 1fr 50px;
          justify-items: center;
          align-items: center;
          perspective: 2000px;
          padding: 50px;
        }

        .card-component-deck {
          display: flex;
          flex-wrap: nowrap;
          justify-content: space-around;
        }

        .card-component-card-space {
        }

        .card-component-card-space:hover .card-component-card {
          transform: rotateY(-180deg);
        }

        .card-component-card {
          border-radius: 10px;
          height: 300px;
          margin: 10px;
          width: 250px;
          position: relative;
          transform-style: preserve-3d;
          transition: all 0.5s ease;
          border: 1px solid #ddd;
          background-color: #3E8C94;  /* Set the card background color */
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .card-component-card h1 {
          
          text-align: center; /* Center the text */
        }

        .card-component-card p {
          text-align: center; /* Center the text */
          
        }

        .card-component-face {
          border-radius: 10px;
          box-shadow: 4px 4px 7px rgba(0, 0, 0, 0.1);
          padding: 20px;
          position: absolute;
          height: 100%;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center; /* Center text inside face */
        }

        .card-component-face.front {
          z-index: 20;
          backface-visibility: hidden;
          transform: rotateY(0deg);
        }
        .card-component-face.back p {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align:center ; /* Center text inside the back face */
          padding: 0 10px;
        
        }

        .card-component-face.back {
          transform: rotateY(180deg);
          backface-visibility: hidden;
        }
           /* Media Query: Smaller Cards and Font Size for Mobile Devices */
        // @media (max-width: 768px) {
        //   .card-component-card {
        //     height: 250px; /* Reduce card height */
        //     width: 150px; /* Reduce card width */
        //   }

        //   .card-component-card h1 {
        //     font-size: 16px; /* Smaller heading font size */
        //   }

        //   .card-component-card p {
        //     font-size: 8px; /* Smaller paragraph font size */
        //   }

        //   .card-component-face.back p {
        //     padding-left: 10px; /* Reduce padding on smaller screens */
        //   }
        // }

        @media (max-width: 480px) {
         .card-component-container {
          display: grid;
        //   height: 100vh;
        //   grid-template-rows: 1fr 50px;
        //   justify-items: center;
        //   align-items: center;
        //   perspective: 2000px;
          padding: 10px;
        }
        .card-component-deck {
          flex-wrap: wrap;
        }
          .card-component-card {
            height: 250px; /* Further reduce card height */
            width: 170px; /* Further reduce card width */
          }

          .card-component-card h1 {
            font-size: 20px; /* Even smaller heading font size */
          }

          .card-component-card p {
            
            font-size: 11px; /* Even smaller paragraph font size */
          }

          .card-component-face.back p {
            padding-left: 2px; /* Further reduce padding */
            padding: 0px;
          
          }
        }
      `}</style>

      <div className="card-component-container">
        <div className="card-component-deck">
          <div className="card-component-card-space">
            <div className="card-component-card">
              <div className="card-component-face front">
                <h1>Mission Statement</h1>
              </div>
              <div className="card-component-face back">
                <p>
                to deliver outstanding visual content that captures the essence of corporate events, enhancing our clients' brand narratives with creativity, professionalism, and exceptional service.
                </p>
              </div>
            </div>
          </div>
          <div className="card-component-card-space">
            <div className="card-component-card">
              <div className="card-component-face front">
                <h1>Vision Statement</h1>
              </div>
              <div className="card-component-face back">
                <p>
                To be a trusted leader in corporate event storytelling, focus on understanding client vision, delivering quality, ensuring seamless execution, creativity in capturing moments, exceeding expectations, building relationships, and creating compelling event stories
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardComponent;
