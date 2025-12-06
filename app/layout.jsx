export const metadata = {
  title: "Shop Maggi Online - Quick Meals, Recipes & Bundles | MaggiMart",
  description: "Discover Maggi products, unique recipes, and exclusive bundles at MaggiMart. Perfect for busy individuals, students, and families craving quick, delicious meals.",
  keywords: ["Maggi online store", "quick meal delivery", "Maggi recipes", "buy Maggi noodles", "family meal bundles", "student meal kits", "Maggi sauces and spices", "fast meal solutions", "Maggi discounts", "same-day food delivery"]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Baloo+Bhaina+2:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}