


const products = [ 

  //  MEN  

  { id: 1, name: "Sweater", category: "men", brand: "H&M", price: 1499, rating: 4.2, inStock: true, eco: true, bestseller: true, images: ["https://image.hm.com/assets/hm/14/4f/144f74708578ee05834784ca1df35fc1309b7f53.jpg?imwidth=1536"] }, 

  { id: 2, name: "T-Shirt & Pant", category: "men", brand: "Adidas", price: 799, rating: 3.8, inStock: true, eco: false, bestseller: false, images: ["https://assets.myntassets.com/w_360,q_50,,dpr_2,fl_progressive,f_webp/assets/images/21496814/2024/1/24/7c0748e4-eca3-4019-8aed-8a71b9e8a7331706078586102ADIDASPureCottonBrandLogoT-shirt1.jpg"] }, 

  { id: 3, name: "Formal Shirt", category: "men", brand: "Zara", price: 1200, rating: 4.5, inStock: true, eco: true, bestseller: true, images: ["https://trezz.in/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-25-at-2.02.55-PM.jpeg"] }, 

  { id: 4, name: "Jeans", category: "men", brand: "Levis", price: 1999, rating: 4.1, inStock: true, eco: false, bestseller: true, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbN-BMwnvPbS-VNb91bz1zkmHnYhF1TK1A7g&s"] }, 

  { id: 5, name: "Hoodie", category: "men", brand: "Nike", price: 1800, rating: 4.3, inStock: true, eco: true, bestseller: false, images: ["https://i.ebayimg.com/images/g/ty0AAOSw4bZgBfa5/s-l400.jpg"] }, 

  { id: 6, name: "Shorts", category: "men", brand: "Puma", price: 900, rating: 3.9, inStock: true, eco: false, bestseller: false, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4n6e6IXOcBVS7TxVO1S7Eppg7K8UckE-sgA&s"] }, 

  { id: 7, name: "Leather Jacket", category: "men", brand: "Levi's", price: 3999, rating: 4.6, inStock: false, eco: true, bestseller: true, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgRRFWW8tBcgq7aHJ1XbWevmhuIWPwChqVrw&s"] }, 

  { id: 8, name: "Sports Track Pant", category: "men", brand: "Reebok", price: 1100, rating: 4.0, inStock: true, eco: false, bestseller: false, images: ["https://chkokko.com/cdn/shop/products/3H8A8118_1ff461f4-4916-433d-9066-53ecae2b616d.jpg?v=1752478979"] }, 

  { id: 9, name: "Polo T-Shirt", category: "men", brand: "Tommy Hilfiger", price: 1500, rating: 4.2, inStock: true, eco: true, bestseller: true, images: ["https://levi.in/cdn/shop/files/747000142_05_Styleshot.jpg?v=1734715822"] }, 

 

  //  WOMEN  

  { id: 10, name: "Summer Dress", category: "women", brand: "H&M", price: 1299, rating: 4.3, inStock: true, eco: true, bestseller: true, images: ["https://www.oldmarigold.com/cdn/shop/files/91CFA5B2-C9EA-47B3-B2C1-B7CB75CC022F.png?v=1727020625&width=800"] }, 

  { id: 11, name: "Jeans & Top", category: "women", brand: "Levis", price: 1799, rating: 4.1, inStock: true, eco: false, bestseller: false, images: ["https://i.pinimg.com/474x/b4/fa/36/b4fa362c503c72c6f2ca36270d777884.jpg"] }, 

  { id: 12, name: "Party wear saree", category: "women", brand: "Zara", price: 899, rating: 4.0, inStock: true, eco: true, bestseller: false, images: ["https://suvidhafashion.com/cdn/shop/files/44.png?v=1757924170&width=500"] }, 

  { id: 13, name: "Anarkali suit", category: "women", brand: "Forever 21", price: 699, rating: 3.9, inStock: true, eco: false, bestseller: false, images: ["https://assets.panashindia.com/media/catalog/product/3/3/3365sl04-1104.jpg"] }, 

  { id: 14, name: "Maxi dress", category: "women", brand: "Adidas", price: 1499, rating: 4.2, inStock: false, eco: true, bestseller: true, images: ["https://lirp.cdn-website.com/90804a52/dms3rep/multi/opt/Mommy-and-Me-Dresses-Fabriclore-94-640w.jpg"] }, 

  { id: 15, name: "skirt", category: "women", brand: "H&M", price: 1599, rating: 4.4, inStock: true, eco: true, bestseller: true, images: ["https://5.imimg.com/data5/SELLER/Default/2022/2/AD/ZZ/GG/130504455/women-printed-long-skirts-500x500.jpg"] }, 

  { id: 16, name: "Casual Shirt", category: "women", brand: "Nike", price: 799, rating: 3.8, inStock: true, eco: false, bestseller: false, images: ["https://5.imimg.com/data5/SELLER/Default/2022/12/WP/KD/ND/181659218/women-casual-shirt.jpeg"] }, 

  { id: 17, name: "party wear dress", category: "women", brand: "Zara", price: 3999, rating: 4.5, inStock: true, eco: true, bestseller: true, images: ["https://www.bullionknot.com/cdn/shop/files/Cindrella_Blush.jpg?v=1764875271&width=1200"] }, 

  { id: 18, name: "2 piece Blazer set", category: "women", brand: "Puma", price: 999, rating: 4.0, inStock: true, eco: false, bestseller: false, images: ["https://m.media-amazon.com/images/I/81tD-niQC5L._AC_UY1100_.jpg"] }, 

 

  //ACCESSORIES  

  { id: 19, name: "Wrist Watch", category: "accessories", brand: "Fossil", price: 4999, rating: 4.6, inStock: true, eco: false, bestseller: true, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRjOlYk1eLl9pfMkovw5OlSI4Hz2vhkCPDgw&s"] }, 

  { id: 20, name: "Sunglasses", category: "accessories", brand: "Ray-Ban", price: 3499, rating: 4.5, inStock: true, eco: true, bestseller: true, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRazuRkQGlCf-qM4NRowXmYvtak9Ww0gypQvQ&s"] }, 

  { id: 21, name: "Belt", category: "accessories", brand: "Gucci", price: 2999, rating: 4.2, inStock: true, eco: false, bestseller: false, images: ["https://rukminim2.flixcart.com/image/480/580/belt/g/7/s/l-gsm-1-gucci-original-imae22ctuumbsa7w.jpeg?q=90"] }, 

  { id: 22, name: "Cap", category: "accessories", brand: "Nike", price: 799, rating: 4.0, inStock: true, eco: true, bestseller: false, images: ["https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/115f3964-bb98-4fd0-b4ee-b93c83dccb18/U+NK+CLUB+CAP+U+FB+SB+S24+L.png"] }, 

  { id: 23, name: "Wallet", category: "accessories", brand: "Levi's", price: 999, rating: 4.1, inStock: true, eco: false, bestseller: false, images: ["https://images.jdmagicbox.com/quickquotes/images_main/levi-s-men-s-genuine-leather-4-card-slots-wallet-blue-163284973-e85e4.jpg"] }, 

  { id: 24, name: "Necklace", category: "accessories", brand: "Swarovski", price: 5999, rating: 4.7, inStock: true, eco: true, bestseller: true, images: ["https://www.cdnensemble.xyz/pub/media/catalog/product/cache/391a5e1abf666a8c41861a6cd6227bf9/2/6/26923ds70-1.jpg"] }, 

  { id: 25, name: "Bracelet", category: "accessories", brand: "Pandora", price: 3999, rating: 4.4, inStock: true, eco: true, bestseller: false, images: ["https://m.media-amazon.com/images/I/515Bd7jn2lL._AC_UY1100_.jpg"] }, 

  { id: 26, name: "Earrings", category: "accessories", brand: "Claire's", price: 699, rating: 3.9, inStock: true, eco: false, bestseller: false, images: ["https://cdn.mall.adeptmind.ai/https%3A%2F%2Fwww.claires.com%2Fdw%2Fimage%2Fv2%2FBBTK_PRD%2Fon%2Fdemandware.static%2F-%2FSites-master-catalog%2Fdefault%2Fdwc8aaf9ab%2Fimages%2Fhi-res%2F60828_2.jpg_large.webp"] }, 

  { id: 27, name: "Backpack", category: "accessories", brand: "Herschel", price: 2999, rating: 4.3, inStock: true, eco: true, bestseller: true, images: ["https://m.media-amazon.com/images/I/71Nu3EA7zYL._AC_UY1100_.jpg"] }, 

 

  // FOOTWEAR 

  { id: 28, name: "Running Shoes", category: "footwear", brand: "Nike", price: 4999, rating: 4.5, inStock: true, eco: true, bestseller: true, images: ["https://static.nike.com/a/images/f_auto/dpr_3.0,cs_srgb/h_448,c_limit/db189abe-b044-45c9-aa37-446e29d95e89/fast-pack-family-running-shoes.jpg"] }, 

  { id: 29, name: "Casual Sneakers", category: "footwear", brand: "Adidas", price: 3999, rating: 4.2, inStock: true, eco: false, bestseller: true, images: ["https://images-static.nykaa.com/media/catalog/product/4/e/4ea9cceSimbhaWhite_1.jpg?tr=w-500"] }, 

  { id: 30, name: "Formal Shoes", category: "footwear", brand: "Clarks", price: 4499, rating: 4.3, inStock: true, eco: false, bestseller: false, images: ["https://rukminim2.flixcart.com/image/480/640/xif0q/shoe/b/f/o/10-p-2108-10-provogue-tan-original-imah47wy43xggd3v.jpeg?q=90"] }, 

  { id: 31, name: "Sandals", category: "footwear", brand: "Birkenstock", price: 2999, rating: 4.1, inStock: true, eco: true, bestseller: false, images: ["https://www.birkenstock.in/cdn/shop/files/1029240.png?v=1740146426"] }, 

  { id: 32, name: "Heels", category: "footwear", brand: "Zara", price: 3599, rating: 4.0, inStock: true, eco: false, bestseller: false, images: ["https://heelsindia.com/cdn/shop/files/28.jpg?v=1752817887&width=2048"] }, 

  { id: 33, name: "Loafers", category: "footwear", brand: "H&M", price: 3299, rating: 4.2, inStock: true, eco: true, bestseller: true, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSFBZS-DlgRyc5-vDNhHLrhhJE_4hlu8B59Q&s"] }, 

  { id: 34, name: "Boots", category: "footwear", brand: "Timberland", price: 5999, rating: 4.6, inStock: false, eco: true, bestseller: true, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpRsTNBXdVqPh1HajyzixAPiR1FYPPh7N24w&s"] }, 

  { id: 35, name: "Flip Flops", category: "footwear", brand: "Puma", price: 999, rating: 3.8, inStock: true, eco: false, bestseller: false, images: ["https://rukminim2.flixcart.com/image/480/640/xif0q/sandal/w/n/a/-original-imagvksge65gqtmg.jpeg?q=90"] }, 

  { id: 36, name: "Sports Shoes", category: "footwear", brand: "Reebok", price: 4299, rating: 4.3, inStock: true, eco: true, bestseller: true, images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVcFe9Vm5DMNJA6obAFfw7cthgLizlsuDN2g&s"] }, 

]; 

 

export default products; 