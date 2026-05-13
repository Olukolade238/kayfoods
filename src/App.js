import Header from "./components/Header";
import Banner from "./components/Banner";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

function App() {

  const images = [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1"
  ];

  return (
    <>
      <Header />
      <main>
        <Banner 
          title="Fresh Food Delivered To You" 
          text="Enjoy delicious meals prepared with fresh ingredients and delivered right to your doorstep."
          primaryLabel="Explore Gallery"
          secondaryLabel="Learn More"
        />
        <Gallery images={images} />
      </main>
      <Footer />
    </>
  );
}

export default App;
