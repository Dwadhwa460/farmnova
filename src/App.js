import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Leaf, Package, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function FarmNova() {
  const products = [
    { name: "Black Chana", price: "₹120 / kg" },
    { name: "Kalonji (Nigella Seeds)", price: "₹250 / kg" },
    { name: "Bajra", price: "₹80 / kg" },
    { name: "Jowar", price: "₹90 / kg" },
    { name: "Flax Seeds", price: "₹180 / kg" },
  ];

  return (
    <div className="min-h-screen bg-green-50">
      <header className="bg-green-700 text-white p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">FARMNOVA</h1>
        <nav className="space-x-4">
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-10 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Healthy & Natural Food Products</h2>
        <p className="text-lg mb-6">Direct from farms to your home</p>
        <Button>Shop Now</Button>
      </motion.section>

      <section id="products" className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
        {products.map((p, i) => (
          <Card key={i} className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <Package className="mb-2" />
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="text-green-700 font-bold">{p.price}</p>
              <Button className="mt-4 w-full">
                <ShoppingCart className="mr-2" /> Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>

      <section id="about" className="bg-white p-10 text-center">
        <Leaf className="mx-auto mb-2" />
        <h2 className="text-3xl font-bold">About FarmNova</h2>
        <p className="max-w-xl mx-auto mt-4">
          FarmNova brings you premium quality grains, pulses and seeds directly
          from Indian farms. 100% natural, chemical-free and healthy.
        </p>
      </section>

      <section className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <Star className="mx-auto" />
            <h3 className="font-bold">Premium Quality</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Leaf className="mx-auto" />
            <h3 className="font-bold">100% Natural</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Package className="mx-auto" />
            <h3 className="font-bold">Pan India Delivery</h3>
          </CardContent>
        </Card>
      </section>

      <footer id="contact" className="bg-green-700 text-white p-6 text-center">
        <p>Contact: +91-XXXXXXXXXX | Email: farmnova@gmail.com</p>
        <p>© 2026 FarmNova. All rights reserved.</p>
      </footer>
    </div>
  );
}
