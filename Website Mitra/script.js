const WA_NUMBER = '6281911150529';

const MENU = [
    { id: 'kari', cat: 'ramen', rec: true, name: 'Kari Ramen', price: 20000, img: 'Assets/Kari Ramen.webp',
        desc: 'Kuah kari gurih dan pekat dengan rempah pilihan khas Jepang, rasa kuat yang menggugah selera.' },
    { id: 'shio', cat: 'ramen', rec: true, name: 'Shio Ramen', price: 15000, img: 'Assets/Shio Ramen.webp',
        desc: 'Kuah kaldu katsuobushi yang umami ringan namun penuh rasa alami.' },
    { id: 'miso', cat: 'ramen', rec: false, name: 'Miso Kurimi Ramen', price: 20000, img: 'Assets/Miso Kurimi Ramen.webp',
        desc: 'Kuah miso creamy dengan cita rasa gurih yang dalam, harum dan penuh umami.' },
    { id: 'vulcano', cat: 'ramen', rec: false, name: 'Vulcano Kurimi Ramen', price: 20000, img: 'Assets/Vulcano Kurimi Ramen.webp',
        desc: 'Kuah creamy nano nano yang kaya rasa, dengan sensasi gurih pedas yang menggoda.' },
    { id: 'paitan', cat: 'ramen', rec: false, name: 'Tori Paitan Ramen', price: 25000, img: 'Assets/Tori Paitan Ramen.webp',
        desc: 'Kuah creamy putih dari kaldu ayam yang kaya rasa, lembut dan gurih hingga tetes terakhir.' },
    { id: 'tantan', cat: 'ramen', rec: false, name: 'Tantan Ramen', price: 25000, img: 'Assets/Tantan Ramen.webp',
        desc: 'Kuah creamy pedas beraroma wijen dan kacang, dengan sensasi gurih dan sedikit pedas yang nagih.' },
    { id: 'gekikara', cat: 'ramen', rec: false, name: 'Gekikara Ramen', price: 25000, img: 'Assets/Gekikara Ramen.webp',
        desc: 'Kuah pedas nendang dengan racikan bumbu khas Jepang yang membakar lidah dan bikin ketagihan!' },
    { id: 'lava', cat: 'ramen', rec: false, name: 'Lava Chizu Ramen', price: 25000, img: 'Assets/Chizu Hit N Hot.webp',
        desc: 'Kuah pedas gurih dengan lelehan keju mozzarella yang creamy dan menggoda.' },
    { id: 'dry-classic-reg', cat: 'ramen', rec: false, name: 'Papas Classic Dry Ramen', price: 15000, img: 'Assets/papas Classic Ramen.webp',
        desc: 'Dry ramen asin gurih perpaduan rasa ayam dan katsuobushi. (Gratis Es Teh Tawar)' },
    { id: 'dry-miso-reg', cat: 'ramen', rec: false, name: 'Papas Butter Miso Ramen', price: 20000, img: 'Assets/Papas Butter Miso Ramen.webp',
        desc: 'Dry ramen asin gurih dengan aroma butter miso yang khas. (Gratis Es Teh Tawar)' },
    { id: 'dry-redhot-reg', cat: 'ramen', rec: false, name: 'Red Hot Chilli Pepper Ramen', price: 20000, img: 'Assets/Red Hot Chilli Pepper Ramen.webp',
        desc: 'Dry ramen dengan chilli oil pedas gurih berpadu sentuhan Sichuan style. (Gratis Es Teh Tawar)' },
    { id: 'dry-matah-reg', cat: 'ramen', rec: false, name: 'Matah Olio Ramen', price: 25000, img: 'Assets/Matah Olio Ramen.webp',
        desc: 'Dry ramen sambal matah segar dengan sentuhan bumbu aglio olio. (Gratis Es Teh Tawar)' },
    { id: 'dry-chizu-reg', cat: 'ramen', rec: false, name: 'Chizu Hit N Hot', price: 25000, img: 'Assets/Chizu Hit N Hot.webp',
        desc: 'Dry ramen pedas gurih berbalut saus keju yang creamy dan ngeju. (Gratis Es Teh Tawar)' },
    { id: 'indo-bus', cat: 'indomie', rec: false, name: 'Indomie Bus/Gor', price: 8000, img: 'Assets/Indomie Rebus.png',
        desc: 'Indomie rebus atau goreng, 1 bungkus.' },
    { id: 'indo-bus-dobel', cat: 'indomie', rec: false, name: 'Indomie Bus/Gor (Dobel)', price: 15000, img: 'Assets/Indomie Goreng.png',
        desc: 'Indomie rebus atau goreng, 2 bungkus.' },
    { id: 'indo-telor', cat: 'indomie', rec: false, name: 'Indomie Telor', price: 12000, img: 'Assets/Indomie+Telor.png',
        desc: 'Indomie rebus atau goreng plus telur.' },
    { id: 'indo-miegornastel', cat: 'indomie', rec: false, name: 'Miegornastel', price: 15000, img: 'Assets/Indomie Goreng-Nasi-Telor.png',
        desc: 'Indomie goreng, nasi putih, dan telur.' },
    { id: 'indo-magelangan', cat: 'indomie', rec: false, name: 'Magelangan Godog', price: 15000, img: 'Assets/Mie Godog.jpeg',
        desc: 'Nasi dan mie godog berkuah kental, telur, sawi, tomat.' },
    { id: 'indo-tektek-ayam', cat: 'indomie', rec: false, name: 'Mie Tektek (Ayam)', price: 15000, img: 'Assets/Mie Tektek.jpeg',
        desc: 'Indomie goreng tektek, telur, kol, sawi, suwiran ayam.' },
    { id: 'indo-tektek-sapi', cat: 'indomie', rec: false, name: 'Mie Tektek (Sapi)', price: 15000, img: 'Assets/Mie Tektek.jpeg',
        desc: 'Indomie goreng tektek, telur, kol, sawi, irisan sapi.' },
    { id: 'indo-get', cat: 'indomie', rec: false, name: 'Mie Get Cirebon', price: 15000, img: 'Assets/Mie Get Cirebon.jpeg',
        desc: 'Indomie kuah kental ala Cirebon, bakso, sawi.' },
    { id: 'indo-banglades', cat: 'indomie', rec: false, name: 'Mie Banglades', price: 15000, img: 'Assets/Mie Bangladesh.jpeg',
        desc: 'Indomie kuah pedas, telur setengah matang, keju leleh.' },
    { id: 'indo-geprek', cat: 'indomie', rec: false, name: 'Mie Geprek', price: 18000, img: 'Assets/Mie Geprek.jpeg',
        desc: 'Indomie dengan ayam geprek sambal pedas.' },
    { id: 'indo-katsu', cat: 'indomie', rec: false, name: 'Mie Katsu', price: 18000, img: 'Assets/Mie Katsu.jpeg',
        desc: 'Indomie dengan ayam katsu renyah.' },
    { id: 'snack-jamur', cat: 'snack', rec: false, name: 'Jamur Crispy', price: 7000, img: 'Assets/Jamur Crispy.jpg.jpeg',
        desc: 'Jamur tiram goreng tepung, saus sambal.' },
    { id: 'snack-enoki', cat: 'snack', rec: false, name: 'Enoki Crispy', price: 10000, img: 'Assets/Enoki Crispy.jpg.jpeg',
        desc: 'Jamur enoki goreng tepung garing, saus sambal.' },
    { id: 'snack-fries', cat: 'snack', rec: false, name: 'French Fries', price: 8000, img: 'Assets/French Fries.jpg.jpeg',
        desc: 'Kentang goreng renyah, saus sambal.' },
    { id: 'snack-fries-mayo', cat: 'snack', rec: false, name: 'French Fries Saos Mayo', price: 10000, img: 'Assets/French Fries Saos keju atau mayo.jpg.jpeg',
        desc: 'Kentang goreng renyah dengan saus mayo.' },
    { id: 'snack-fries-keju', cat: 'snack', rec: false, name: 'French Fries Saos Keju', price: 12000, img: 'Assets/French Fries Saos keju atau mayo.jpg.jpeg',
        desc: 'Kentang goreng renyah dengan saus keju.' },
    { id: 'snack-potato-plater', cat: 'snack', rec: false, name: 'Mix Potato Plater', price: 25000, img: 'Assets/Mix Potato Plater.jpg.jpeg',
        desc: 'French fries, waffle fries, dan curly fries, saus sambal dan mayo.' },
    { id: 'snack-sosis-bakso', cat: 'snack', rec: false, name: 'Sosis/Bakso Bakar', price: 12000, img: 'Assets/Sosis-Baso Bakar.jpg.jpeg',
        desc: 'Sosis atau bakso bakar saus manis pedas.' },
    { id: 'snack-karage-katsu', cat: 'snack', rec: false, name: 'Karage/Katsu', price: 12000, img: 'Assets/Karage atau Katsu.jpg.jpeg',
        desc: 'Ayam goreng tepung karage atau katsu, selada, mayo.' },
    { id: 'snack-edamame', cat: 'snack', rec: false, name: 'Edamame', price: 12000, img: 'Assets/Edamame.jpg.jpeg',
        desc: 'Kacang edamame rebus, taburan garam.' },
    { id: 'snack-korokke', cat: 'snack', rec: false, name: 'Korokke', price: 15000, img: 'Assets/Korokke.jpg.jpeg',
        desc: 'Kroket kentang dan daging, tepung panko, saus sambal.' },
    { id: 'snack-ebi-furai', cat: 'snack', rec: false, name: 'Ebi Furai', price: 15000, img: 'Assets/Ebi Furai.jpg.jpeg',
        desc: 'Udang goreng tepung panko, kol iris, saus mayo.' },
    { id: 'snack-yakitori', cat: 'snack', rec: false, name: 'Chikin Yakitori', price: 15000, img: 'Assets/Chiken Yakitori.jpg.jpeg',
        desc: 'Sate ayam bakar saus yakitori manis gurih.' },
    { id: 'snack-gyoza', cat: 'snack', rec: false, name: 'Gyoza/Dimsum', price: 15000, img: 'Assets/Gyoza atau Dinsum.jpg.jpeg',
        desc: 'Pangsit isi daging dan sayuran, saus cocol.' },
    { id: 'snack-okonomiyaki', cat: 'snack', rec: false, name: 'Okonomiyaki', price: 15000, img: 'Assets/Okonomiyaki.jpg.jpeg',
        desc: 'Pancake kol berlapis saus okonomi, mayo, dan katsuobushi.' },
    { id: 'nasi-tori-gyudon', cat: 'nasi', rec: false, name: 'Tori Gyudon', price: 15000, img: 'Assets/Tori Gyudon.webp',
        desc: 'Nasi hangat dengan potongan ayam, bawang bombay, saus gyudon gurih, taburan daun bawang, dan nori.' },
    { id: 'nasi-tori-yakiniku', cat: 'nasi', rec: false, name: 'Tori Yakiniku', price: 15000, img: 'Assets/Tori Yakiniku.webp',
        desc: 'Nasi hangat dengan potongan ayam, bawang bombay, saus yakiniku manis gurih, daun bawang, dan nori.' },
    { id: 'nasi-tori-teriyaki', cat: 'nasi', rec: false, name: 'Tori Teriyaki Don', price: 15000, img: 'Assets/Tori Teriyaki Don.webp',
        desc: 'Nasi hangat dengan potongan ayam berlapis saus teriyaki autentik, daun bawang, dan nori.' },
    { id: 'nasi-tori-blackpepper', cat: 'nasi', rec: false, name: 'Tori Blackpepper Don', price: 15000, img: 'Assets/Tori Blackpepper Don.webp',
        desc: 'Nasi hangat dengan ayam tumis saus lada hitam (blackpepper), daun bawang, dan nori.' },
    { id: 'nasi-oyakodon', cat: 'nasi', rec: false, name: 'Oyakodon', price: 18000, img: 'Assets/Oyakodon.webp',
        desc: 'Nasi hangat dengan katsu/karage, telur lembut, bawang bombay, kaldu dashi, dan kecap asin khas Jepang.' },
    { id: 'nasi-sambal-bawang', cat: 'nasi', rec: false, name: 'Karage/Katsu Sambal Bawang', price: 18000, img: 'Assets/Karage Sambal Bawang.webp',
        desc: 'Nasi dengan pilihan ayam karage atau katsu renyah, siraman sambal bawang pedas, daun bawang, dan nori.' },
    { id: 'nasi-sambal-matah', cat: 'nasi', rec: false, name: 'Karage/Katsu Sambal Matah', price: 18000, img: 'Assets/Karage Sambal Matah.webp',
        desc: 'Nasi dengan pilihan ayam karage atau katsu renyah, topping sambal matah segar, daun bawang, dan nori.' },
    { id: 'nasi-katsu-curry', cat: 'nasi', rec: false, name: 'Katsu Curry Don', price: 20000, img: 'Assets/Katsu Curry Don.webp',
        desc: 'Nasi dengan ayam katsu renyah yang disiram saus kari Jepang kental, daun bawang, dan nori.' },
    { id: 'nasi-karage-saltedegg', cat: 'nasi', rec: false, name: 'Karage Salted Egg', price: 20000, img: 'Assets/Karage Salted Egg.webp',
        desc: 'Nasi dengan ayam karage renyah berbalut saus telur asin (salted egg) creamy, daun bawang, dan nori.' },
    { id: 'nasi-mentai-don', cat: 'nasi', rec: false, name: 'Karage/Katsu Mentai Don', price: 20000, img: 'Assets/Karage Mentai Don.webp',
        desc: 'Nasi dengan pilihan ayam karage atau katsu, saus mentai gurih panggang, daun bawang, dan nori.' },
    { id: 'nasi-hot-lava-chizu', cat: 'nasi', rec: false, name: 'Karage/Katsu Hot Lava Chizu Don', price: 20000, img: 'Assets/Karage Hot Lava Chizu Don.webp',
        desc: 'Nasi dengan pilihan ayam karage atau katsu, perpaduan saus pedas lava dan keju (chizu), daun bawang, dan nori.' },
    { id: 'nasi-telor-jepang', cat: 'nasi', rec: false, name: 'Nasi Telor Jepang', price: 12000, img: 'Assets/nasi telor jepang.webp',
        desc: 'Nasi hangat dengan telur setengah matang lembut dan racikan bumbu khas Jepang.' },
    { id: 'nasi-telor-jepang-dobel', cat: 'nasi', rec: false, name: 'Nasi Telor Jepang (Dobel)', price: 15000, img: 'Assets/nasi telor jepang.webp',
        desc: 'Nasi hangat dengan porsi telur ganda setengah matang lembut dan racikan bumbu khas Jepang.' },
    { id: 'nasi-orak-arik', cat: 'nasi', rec: false, name: 'Nasi Orak Arik Jepang', price: 15000, img: 'Assets/Nasi Orak Arik Jepang.webp',
        desc: 'Nasi dengan telur orak-arik gurih, potongan sosis/bakso, ayam suwir, dan sayuran.' },
    { id: 'nasi-omlet-mie', cat: 'nasi', rec: false, name: 'Nasi Omlet Mie Jepang', price: 15000, img: 'Assets/Nasi Omlet Mie Jepang.webp',
        desc: 'Nasi hangat dengan topping omlet mie, saus sambal, mayones, dan saus khas Jepang.' },
    { id: 'nasi-goreng-telor', cat: 'nasi', rec: false, name: 'Nasi Goreng Telor Jepang', price: 15000, img: 'Assets/Nasi Goreng Telor Jepang.webp',
        desc: 'Nasi goreng bumbu shoyu Jepang dengan campuran sosis/bakso, telur, dan sayuran.' },
    { id: 'nasi-fuyunghai-ayam', cat: 'nasi', rec: false, name: 'Ricebowl Fuyunghai (Ayam)', price: 15000, img: 'Assets/Ricebowl Fuyunghai.webp',
        desc: 'Nasi hangat dengan fuyunghai ayam renyah dan siraman saus asam manis spesial.' },
    { id: 'nasi-fuyunghai-udang', cat: 'nasi', rec: false, name: 'Ricebowl Fuyunghai (+ Udang)', price: 18000, img: 'Assets/Ricebowl Fuyunghai.webp',
        desc: 'Nasi hangat dengan fuyunghai isian ayam dan udang, disiram saus asam manis spesial.' },
    { id: 'nasi-beef-gyudon', cat: 'nasi', rec: false, name: 'Beef Gyudon', price: 25000, img: 'Assets/Beef Gyudon.webp',
        desc: 'Nasi dengan irisan daging sapi (beef), bawang bombay, saus gyudon gurih, daun bawang, dan nori.' },
    { id: 'nasi-beef-yakiniku', cat: 'nasi', rec: false, name: 'Beef Yakiniku Don', price: 25000, img: 'Assets/Beef Yakiniku Don.webp',
        desc: 'Nasi dengan irisan daging sapi yakiniku, saus yakiniku manis gurih, daun bawang, dan nori.' },
    { id: 'nasi-beef-teriyaki', cat: 'nasi', rec: false, name: 'Beef Teriyaki Don', price: 25000, img: 'Assets/Beef Teriyaki Don.webp',
        desc: 'Nasi dengan irisan daging sapi teriyaki, saus teriyaki autentik, daun bawang, dan nori.' },
    { id: 'nasi-beef-blackpepper', cat: 'nasi', rec: false, name: 'Beef Blackpepper Don', price: 25000, img: 'Assets/Beef Blackpepper Don.webp',
        desc: 'Nasi dengan irisan daging sapi saus lada hitam (blackpepper), daun bawang, dan nori.' },
    { id: 'nasi-beef-bulgogi', cat: 'nasi', rec: false, name: 'Beef Bulgogi Don', price: 25000, img: 'Assets/Beef Bulgogi Don.webp',
        desc: 'Nasi dengan irisan daging sapi bulgogi berbumbu manis gurih, daun bawang, dan nori.' },
    { id: 'nasi-beef-hot-rica', cat: 'nasi', rec: false, name: 'Beef Hot Rica Don', price: 25000, img: 'Assets/Beef Hot Rica Don.webp',
        desc: 'Nasi dengan irisan daging sapi pedas saus hot rica, taburan daun bawang, dan nori.' },
    { id: 'nasi-beef-patty-curry', cat: 'nasi', rec: false, name: 'Beef Patty Curry Don', price: 25000, img: 'Assets/Beef Patty Curry Don.webp',
        desc: 'Nasi dengan daging beef patty tebal berbalut saus kari Jepang kental, daun bawang, dan nori.' },
    { id: 'nasi-beef-patty-mentai', cat: 'nasi', rec: false, name: 'Beef Patty Mentai Don', price: 25000, img: 'Assets/Beef Patty Mentai Don.webp',
        desc: 'Nasi dengan daging beef patty tebal, siraman saus mentai gurih, daun bawang, dan nori.' },
    { id: 'nasi-beef-patty-gekikara', cat: 'nasi', rec: false, name: 'Beef Patty Gekikara Don', price: 25000, img: 'Assets/Beef Patty Mentai Don.webp',
        desc: 'Nasi dengan daging beef patty tebal dan saus pedas gekikara Jepang, daun bawang, dan nori.' },
    { id: 'nasi-beef-patty-chizu', cat: 'nasi', rec: false, name: 'Beef Patty Lava Chizu Don', price: 25000, img: 'Assets/Beef Patty Lava Chizu Don.webp',
        desc: 'Nasi dengan daging beef patty tebal berbalut saus keju pedas lava chizu, daun bawang, dan nori.' },
    { id: 'minum-luwak-panas', cat: 'minum', rec: false, name: 'Luwak White Coffee (Panas)', price: 5000, img: 'Assets/Luwak White Coffee (Panas).jpg.jpeg',
        desc: 'Kopi putih instan dengan aroma harum dan rasa lembut yang pas dinikmati hangat.' },
    { id: 'minum-luwak-es', cat: 'minum', rec: false, name: 'Luwak White Coffee (Es)', price: 7000, img: 'Assets/Luwak White Coffee (Es).jpg.jpeg',
        desc: 'Kopi putih creamy disajikan dingin dengan es batu yang menyegarkan.' },
    { id: 'minum-kapal-liong', cat: 'minum', rec: false, name: 'Kapal Api / Liong', price: 5000, img: 'Assets/Kapal Api.jpg.jpeg',
        desc: 'Kopi tubruk klasik dengan aroma kuat dan cita rasa kopi Nusantara yang mantap.' },
    { id: 'minum-indocoffee', cat: 'minum', rec: false, name: 'Indocoffee Mix', price: 4000, img: 'Assets/Indocoffee Mix.jpg.jpeg',
        desc: 'Perpaduan pas antara kopi, gula, dan krimer dengan rasa manis yang ringan.' },
    { id: 'minum-capucino-panas', cat: 'minum', rec: false, name: 'Capucino (Panas)', price: 5000, img: 'Assets/Luwak White Coffee (Panas).jpg.jpeg',
        desc: 'Kopi cappuccino hangat dengan busa lembut dan rasa creamy yang nikmat.' },
    { id: 'minum-capucino-es', cat: 'minum', rec: false, name: 'Capucino (Es)', price: 8000, img: 'Assets/Luwak White Coffee (Es).jpg.jpeg',
        desc: 'Es cappuccino dingin yang creamy dan manis, cocok untuk menemani makan ramen.' },
    { id: 'minum-kapal-black', cat: 'minum', rec: false, name: 'Kapal Api Black', price: 4000, img: 'Assets/Kapal Api Black.jpg.jpeg',
        desc: 'Kopi hitam murni tanpa ampas berlebih dengan rasa pahit khas yang membangkitkan semangat.' },
    { id: 'minum-kopi-susu', cat: 'minum', rec: false, name: 'Kopi Susu', price: 7000, img: 'Assets/Luwak White Coffee (Es).jpg.jpeg',
        desc: 'Racikan kopi pilihan berpadu dengan susu kental manis yang gurih dan creamy.' },
    { id: 'minum-goodday-friz', cat: 'minum', rec: false, name: 'Good Day Freeze', price: 8000, img: 'Assets/Good Day Freeze.jpg.jpeg',
        desc: 'Kopi dingin dengan sensasi segar dan rasa manis mocca yang nikmat.' },
    { id: 'minum-klotok-robusta-gold', cat: 'minum', rec: false, name: 'Klotok Robusta Gold', price: 10000, img: 'Assets/Arabica Black.jpg.jpeg',
        desc: 'Seduhan biji kopi Robusta pilihan dengan karakter bold, pekat, dan aroma kuat.' },
    { id: 'minum-klotok-arabica-golddan', cat: 'minum', rec: false, name: 'Klotok Arabica Golddan', price: 10000, img: 'Assets/Arabica Black.jpg.jpeg',
        desc: 'Seduhan biji kopi Arabica pilihan dengan karakter lembut, wangi, dan rasa manis alami.' },
    { id: 'minum-kopi-jahe', cat: 'minum', rec: false, name: 'Kopi Jahe', price: 8000, img: 'Assets/Kopi Jahe.jpg.jpeg',
        desc: 'Perpaduan kopi hitam dan jahe hangat yang menenangkan tenggorokan.' },
    { id: 'minum-beng2', cat: 'minum', rec: false, name: 'Beng-Beng Drink', price: 8000, img: 'Assets/Beng-Beng Drink.jpg.jpeg',
        desc: 'Minuman cokelat karamel malt khas Beng-Beng yang manis dan creamy.' },
    { id: 'minum-choco-milk', cat: 'minum', rec: false, name: 'Choco Milk', price: 10000, img: 'Assets/Choco Milk.jpg.jpeg',
        desc: 'Susu cokelat pekat dan lembut dengan rasa manis yang pas.' },
    { id: 'minum-matcha', cat: 'minum', rec: false, name: 'Matcha Latte', price: 8000, img: 'Assets/Matcha Latte.jpg.jpeg',
        desc: 'Perpaduan bubuk teh hijau matcha autentik dengan susu creamy yang menyegarkan.' },
    { id: 'minum-air-dingin', cat: 'minum', rec: false, name: 'Air Putih Dingin', price: 2000, img: 'Assets/Air Putih Dingin.jpg.jpeg',
        desc: 'Air mineral dingin yang segar untuk melepas dahaga.' },
    { id: 'minum-teh-tawar', cat: 'minum', rec: false, name: 'Es Teh Tawar', price: 2000, img: 'Assets/Es Teh Tawar.jpg.jpeg',
        desc: 'Seduhan teh pilihan tanpa gula disajikan dingin dengan es batu.' },
    { id: 'minum-teh-panas', cat: 'minum', rec: false, name: 'Teh Manis (Panas)', price: 4000, img: 'Assets/Teh Manis (Panas).jpg.jpeg',
        desc: 'Teh seduh hangat dengan takaran gula yang pas.' },
    { id: 'minum-teh-es', cat: 'minum', rec: false, name: 'Es Teh Manis', price: 5000, img: 'Assets/Es Teh Tawar.jpg.jpeg',
        desc: 'Teh segar dingin dengan es batu dan rasa manis yang pas.' },
    { id: 'minum-teh-jahe', cat: 'minum', rec: false, name: 'Teh Jahe', price: 5000, img: 'Assets/Teh Jahe.jpg.jpeg',
        desc: 'Teh hangat dengan ekstrak jahe alami yang menghangatkan badan.' },
    { id: 'minum-nutrisari', cat: 'minum', rec: false, name: 'Nutrisari', price: 5000, img: 'Assets/Nutrisari.jpg.jpeg',
        desc: 'Minuman sari buah jeruk segar dingin yang kaya vitamin C.' },
    { id: 'minum-teh-tarik', cat: 'minum', rec: false, name: 'Teh Tarik', price: 8000, img: 'Assets/Teh Tarik.jpg.jpeg',
        desc: 'Teh susu khas yang ditarik hingga berbusa lembut dengan rasa manis gurih.' },
    { id: 'minum-lemon-tea', cat: 'minum', rec: false, name: 'Lemon Tea', price: 7000, img: 'Assets/Lemon Tea.jpg.jpeg',
        desc: 'Perpaduan teh segar dan perasan lemon dengan rasa asam manis yang menyegarkan.' },
    { id: 'minum-leci-tea', cat: 'minum', rec: false, name: 'Leci Tea', price: 8000, img: 'Assets/Leci Tea.jpg.jpeg',
        desc: 'Es teh manis dengan aroma dan rasa buah leci yang segar.' },
    { id: 'minum-leci-milk', cat: 'minum', rec: false, name: 'Leci Milk Tea', price: 10000, img: 'Assets/Leci Milk Tea.jpg.jpeg',
        desc: 'Perpaduan teh susu creamy dengan rasa buah leci yang manis dan segar.' },
];

const cart = {};

const TOPPINGS = {
    ayam: { label: 'Ayam', add: 0 },
    smoked: { label: 'Smoked Chicken', add: 10000 },
    sapi: { label: 'Sapi', add: 10000 },
};

const DEFAULT_TOP = 'ayam';
const $ = (s, el = document) => el.querySelector(s);
const rp = n => 'Rp. ' + n.toLocaleString('id-ID');
const rp2 = n => 'Rp ' + n.toLocaleString('id-ID');
const baseId = k => k.split('|')[0];
const topOf = k => k.split('|')[1];
const byId = k => MENU.find(m => m.id === baseId(k));
const hasTop = m => m.cat === 'ramen';
const unitPrice = k => byId(k).price + (TOPPINGS[topOf(k)] ? TOPPINGS[topOf(k)].add : 0);
const lineName = k => byId(k).name + (topOf(k) ? ' (' + TOPPINGS[topOf(k)].label + ')' : '');
const qtyOf = id => Object.entries(cart).reduce((s, [k, q]) => baseId(k) === id ? s + q : s, 0);

function resolveKey(k, delta) {
    if (k.includes('|') || !hasTop(byId(k))) {
        return k;
    }

    if (delta > 0) {
        return k + '|' + DEFAULT_TOP;
    }

    const keys = Object.keys(cart).filter(x => baseId(x) === k);
    return keys.includes(k + '|' + DEFAULT_TOP) ? k + '|' + DEFAULT_TOP : keys[keys.length - 1];
}

const totalQty = () => Object.values(cart).reduce((a, b) => a + b, 0);
const totalPrice = () => Object.entries(cart).reduce((s, [id, q]) => s + unitPrice(id) * q, 0);

function imgTag(src, alt, cls = '') {
    return `<img src="${src}" alt="${alt}" class="${cls}" draggable="false" onerror="this.onerror=null;this.removeAttribute('src');this.alt='';this.classList.add('img-ph')">`;
}

function renderMenu() {
    $('#rec-list').innerHTML = MENU.filter(m => m.rec).map(m => `
    <article class="rec-card" data-detail="${m.id}" tabindex="0" aria-label="Lihat detail ${m.name}">
      ${imgTag(m.img, m.name)}
      <h3>${m.name}</h3>
      <div class="price">${rp(m.price)}</div>
      <button class="btn-tambah" data-add="${m.id}">Tambah</button>
    </article>`).join('');
    ['ramen', 'indomie', 'snack', 'nasi', 'minum'].forEach(cat => {
        $('#list-' + cat).innerHTML = MENU.filter(m => m.cat === cat).map(m => `
      <article class="menu-card" data-detail="${m.id}" tabindex="0" aria-label="Lihat detail ${m.name}">
        ${imgTag(m.img, m.name)}
        <div><h3>${m.name}</h3><p>${m.desc}</p></div>
        <div class="menu-foot">
          <span class="price">${rp(m.price)}</span>
          <div class="qty-plain">
            <button data-dec="${m.id}" aria-label="Kurangi">−</button>
            <span id="q-${m.id}">${qtyOf(m.id)}</span>
            <button data-inc="${m.id}" aria-label="Tambah">+</button>
          </div>
        </div>
      </article>`).join('');
    });
}

const ICON_TRASH = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';

function rowHTML(id) {
    const m = byId(id);
    const q = cart[id];
    const t = topOf(id);
    const tops = t ? `<div class="o-tops">${Object.entries(TOPPINGS).map(([k, v]) => `<button class="o-top${k === t ? ' on' : ''}" data-key="${id}" data-top="${k}">${v.label}${v.add ? ' +' + (v.add / 1000) + 'rb' : ''}</button>`).join('')}<small class="o-split">Ketuk topping lain untuk ganti 1 porsi</small><small>*tergantung ketersediaan</small></div>` : '';
    return `
    <article class="o-row${t ? ' has-top' : ''}${q > 1 ? ' multi' : ''}" data-id="${id}">
      ${imgTag(m.img, m.name, 'o-img')}
      <div class="o-main"><h4>${m.name}</h4><span class="o-unit">${rp(unitPrice(id))}</span></div>
      <div class="o-side">
        <strong class="o-line">${rp2(unitPrice(id) * q)}</strong>
        <div class="o-step">
          <button class="o-minus" data-dec="${id}" aria-label="Kurangi">${q === 1 ? ICON_TRASH : '−'}</button>
          <span class="o-qty">${q}</span>
          <button data-inc="${id}" aria-label="Tambah">+</button>
        </div>
      </div>
      ${tops}
    </article>`;
}

function renderOrder() {
    const ids = Object.keys(cart).filter(id => cart[id] > 0);
    $('#order-items').innerHTML = ids.length ? ids.map(rowHTML).join('') : '<div class="o-empty"><p>Belum ada pesanan.</p><button data-nav="menu">Lihat menu</button></div>';
}

function syncOrder(id, next) {
    const row = document.querySelector(`.o-row[data-id="${id}"]`);
    if (row && next > 0) {
        const qEl = row.querySelector('.o-qty');
        qEl.textContent = next;
        pop(qEl);
        row.querySelector('.o-line').textContent = rp2(unitPrice(id) * next);
        row.querySelector('.o-minus').innerHTML = next === 1 ? ICON_TRASH : '−';
        row.classList.toggle('multi', next > 1);
        return;
    }

    renderOrder();
}

function removeFromOrder(id) {
    const row = document.querySelector(`.o-row[data-id="${id}"]`);
    if (row && row.classList.contains('leaving')) {
        return;
    }

    if (row) {
        row.classList.add('leaving');
    }

    setTimeout(() => change(id, -1), 260);
    snack(lineName(id) + ' dihapus', 'Urungkan', () => change(id, 1));
}

function renderSummary() {
    $('#sum-lines').innerHTML = Object.keys(cart).filter(k => cart[k] > 0).map(k => {
        const t = TOPPINGS[topOf(k)];
        const q = cart[k];
        const note = t && t.add ? ` · termasuk ${t.label} +${rp2(t.add)}` : '';
        return `<div class="sum-line"><span>${lineName(k)}<small>${q} × ${rp2(unitPrice(k))}${note}</small></span><strong>${rp2(unitPrice(k) * q)}</strong></div>`;
    }).join('');
}

function updateTotals() {
    renderSummary();
    const q = totalQty();
    const t = totalPrice();
    $('#bar-count').textContent = q;
    tweenText($('#bar-total'), t, rp);
    $('#cartbar').classList.toggle('show', q > 0);
    $('#ord-count').textContent = q;
    $('#sum-count').textContent = q;
    $('#sum-total').textContent = rp2(t);
    tweenText($('#wa-total'), t, rp2);
    $('#btn-wa').disabled = q === 0;
    MENU.forEach(m => {
        const el = $('#q-' + m.id);
        if (el) {
            el.textContent = qtyOf(m.id);
        }
    });
}

function change(id, delta) {
    id = resolveKey(id, delta);
    if (!id) {
        return;
    }

    const was = $('#cartbar').classList.contains('show');
    const next = Math.max(0, (cart[id] || 0) + delta);
    if (next === 0) {
        delete cart[id];
    } else {
        cart[id] = next;
    }

    updateTotals();
    pop($('#bar-count'));
    const q = $('#q-' + baseId(id));
    if (q) {
        pop(q);
    }

    if (was) {
        pop($('#btn-pesan'), 'bump');
    }

    if (totalQty()) {
        chip((delta > 0 ? '+' : '−') + Math.abs(delta) + ' ' + lineName(id));
    }

    if (!$('#page-order').hidden) {
        syncOrder(id, next);
    }
}

function pop(el, cls = 'pop') {
    if (!el) {
        return;
    }

    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
}

function chip(text) {
    const el = $('#cart-chip');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(chip._t);
    chip._t = setTimeout(() => el.classList.remove('show'), 1400);
}

function tweenText(el, to, fmt) {
    const from = el._v ?? 0;
    el._v = to;
    cancelAnimationFrame(el._r);
    if (from === to || matchMedia('(prefers-reduced-motion:reduce)').matches) {
        el.textContent = fmt(to);
        return;
    }

    const t0 = performance.now();
    const step = now => {
        const k = Math.min((now - t0) / 350, 1);
        const e = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(k < 1 ? Math.round((from + (to - from) * e) / 500) * 500 : to);
        if (k < 1) {
            el._r = requestAnimationFrame(step);
        }
    };

    el._r = requestAnimationFrame(step);
}

function setTopping(key, top) {
    if (topOf(key) === top || !cart[key]) {
        return;
    }

    const nk = baseId(key) + '|' + top;
    const oldUnit = unitPrice(key);
    const q = cart[key];
    const row = document.querySelector(`.o-row[data-id="${key}"]`);
    if (q > 1) {
        cart[key] -= 1;
        const had = nk in cart;
        if (had) {
            cart[nk] += 1;
        } else {
            const entries = [];
            Object.entries(cart).forEach(([k, v]) => {
                entries.push([k, v]);
                if (k === key) {
                    entries.push([nk, 1]);
                }
            });

            Object.keys(cart).forEach(k => delete cart[k]);
            entries.forEach(([k, v]) => cart[k] = v);
        }

        updateTotals();
        if (!row) {
            return renderOrder();
        }

        syncOrder(key, cart[key]);
        if (had) {
            syncOrder(nk, cart[nk]);
        } else {
            row.insertAdjacentHTML('afterend', rowHTML(nk));
            row.nextElementSibling.classList.add('entering');
        }

        return;
    }

    const merge = nk in cart;
    if (merge) {
        cart[nk] += q;
        delete cart[key];
    } else {
        const entries = Object.entries(cart).map(([k, v]) => k === key ? [nk, v] : [k, v]);
        Object.keys(cart).forEach(k => delete cart[k]);
        entries.forEach(([k, v]) => cart[k] = v);
    }

    updateTotals();
    if (!row) {
        return renderOrder();
    }

    if (merge) {
        row.classList.add('leaving');
        setTimeout(() => row.remove(), 260);
        syncOrder(nk, cart[nk]);
        return;
    }

    row.dataset.id = nk;
    row.querySelectorAll('[data-key]').forEach(b => b.dataset.key = nk);
    row.querySelectorAll('[data-inc]').forEach(b => b.dataset.inc = nk);
    row.querySelectorAll('[data-dec]').forEach(b => b.dataset.dec = nk);
    row.querySelectorAll('.o-top').forEach(b => b.classList.toggle('on', b.dataset.top === top));
    const u = row.querySelector('.o-unit');
    const l = row.querySelector('.o-line');
    u._v = oldUnit;
    tweenText(u, unitPrice(nk), rp);
    l._v = oldUnit * q;
    tweenText(l, unitPrice(nk) * q, rp2);
    pop(l);
}

document.addEventListener('click', e => {
    if (e.target.closest('[data-nav]')) {
        return goMenu();
    }

    const tp = e.target.closest('[data-top]');
    if (tp) {
        return setTopping(tp.dataset.key, tp.dataset.top);
    }

    const t = e.target.closest('[data-add],[data-inc],[data-dec]');
    if (!t) {
        return;
    }

    if (t.dataset.add) {
        change(t.dataset.add, 1);
        t.classList.add('added');
        t.textContent = 'Ditambah ✓';
        clearTimeout(t._t);
        t._t = setTimeout(() => {
            t.classList.remove('added');
            t.textContent = 'Tambah';
        }, 900);
    }

    if (t.dataset.inc) {
        change(t.dataset.inc, 1);
    }

    if (t.dataset.dec) {
        if (!$('#page-order').hidden && cart[t.dataset.dec] === 1) {
            return removeFromOrder(t.dataset.dec);
        }

        change(t.dataset.dec, -1);
    }
});

function show(page) {
    $('#page-menu').hidden = page !== 'menu';
    $('#page-order').hidden = page !== 'order';
    if (page === 'order') {
        renderOrder();
    }

    window.scrollTo({ top: 0 });
    if (page === 'menu') {
        curTab = '';
        requestAnimationFrame(() => {
            updateTabs();
            window.layoutPromo && window.layoutPromo();
        });
    }
}

function openOrder() {
    history.pushState({ p: 'order' }, '');
    show('order');
}

function goMenu() {
    if (history.state && history.state.p === 'order') {
        history.back();
    } else {
        show('menu');
    }
}

window.addEventListener('popstate', () => {
    if (detailState.open) {
        closeDetail(true);
        return;
    }

    show(history.state && history.state.p === 'order' ? 'order' : 'menu');
});

if (history.state && history.state.p) {
    history.replaceState(null, '');
}

$('#btn-pesan').addEventListener('click', () => {
    if (totalQty()) {
        openOrder();
    }
});

$('#btn-tambah-menu').addEventListener('click', goMenu);
$('#btn-back').addEventListener('click', goMenu);
$('#logo').addEventListener('click', goMenu);
$('#logo').style.cursor = 'pointer';

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) {
        return;
    }

    const off = (matchMedia('(min-width:900px)').matches ? 72 : 64) + $('.tabs').offsetHeight + 12;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: 'smooth' });
}

$('.tabs').addEventListener('click', e => {
    const a = e.target.closest('a[data-target]');
    if (!a) {
        return;
    }

    e.preventDefault();
    lockTab();
    setTab(a.dataset.target);
    scrollToSection(a.dataset.target);
});

const secs = ['sec-ramen', 'sec-indomie', 'sec-snack', 'sec-nasi', 'sec-minum'];
const tabEls = [...document.querySelectorAll('.tabs a')];
const ind = $('.tab-ind');

let curTab = '';
let tabLocked = false;
let lockT = 0;

function lockTab() {
    tabLocked = true;
    clearTimeout(lockT);
    lockT = setTimeout(() => tabLocked = false, 1200);
}

function setTab(id) {
    if (id === curTab) {
        return;
    }

    curTab = id;
    tabEls.forEach(a => {
        const on = a.dataset.target === id;
        a.classList.toggle('active', on);
        if (on) {
            ind.style.width = a.offsetWidth + 'px';
            ind.style.transform = `translateX(${a.offsetLeft}px)`;
        }
    });
}

function updateTabs() {
    if ($('#page-menu').hidden) {
        return;
    }

    if (tabLocked) {
        clearTimeout(lockT);
        lockT = setTimeout(() => tabLocked = false, 200);
        return;
    }

    const line = $('.tabs').getBoundingClientRect().bottom + 90;
    let cur = secs[0];
    secs.forEach(id => {
        if (document.getElementById(id).getBoundingClientRect().top < line) {
            cur = id;
        }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        cur = secs[secs.length - 1];
    }

    setTab(cur);
}

window.addEventListener('scroll', updateTabs, { passive: true });

window.addEventListener('resize', () => {
    curTab = '';
    updateTabs();
});

if (document.fonts) {
    document.fonts.ready.then(() => {
        curTab = '';
        updateTabs();
    });
}

const modeEl = $('#mode');
const modeOpts = modeEl ? [...modeEl.querySelectorAll('.mode-opt')] : [];

const orderLabel = () => {
    const on = modeEl && modeEl.querySelector('.mode-opt.on');
    return on ? on.dataset.label : 'Dine In';
};

function setMode(opt, focus) {
    modeEl.dataset.mode = opt.dataset.mode;
    modeOpts.forEach(o => {
        const on = o === opt;
        o.classList.toggle('on', on);
        o.setAttribute('aria-checked', on);
        o.tabIndex = on ? 0 : -1;
    });

    if (focus) {
        opt.focus();
    }
}

if (modeEl) {
    modeOpts.forEach(o => {
        o.tabIndex = o.classList.contains('on') ? 0 : -1;
        o.addEventListener('click', () => setMode(o));
    });

    modeEl.addEventListener('keydown', e => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
            return;
        }

        e.preventDefault();
        setMode(modeOpts[(modeOpts.indexOf(document.activeElement) + 1) % modeOpts.length], true);
    });
}

$('#btn-wa').addEventListener('click', () => {
    const nama = $('#nama').value.trim();
    if (!totalQty()) {
        return toast('Pesanan masih kosong');
    }

    if (!nama) {
        const fl = $('#fl-nama');
        fl.classList.remove('shake');
        void fl.offsetWidth;
        fl.classList.add('error', 'shake');
        fl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        $('#nama').focus({ preventScroll: true });
        return;
    }

    const catatan = $('#catatan').value.trim();
    const lines = Object.entries(cart).map(([id, q]) => `- ${lineName(id)} x${q} = ${rp2(unitPrice(id) * q)}`);
    const msg = [
        `Halo Beh!, saya mau pesan:`, '',
        `Atas Nama: ${nama}`,
        `Tipe Pesanan: ${orderLabel()}`, '', ...lines, '',
        `Total (${totalQty()} item): ${rp2(totalPrice())}`,
        catatan ? `\nCatatan: ${catatan}` : ''
    ].join('\n');
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
});

const CAT_LABEL = { ramen: 'Ramen', indomie: 'Indomie', snack: 'Snack', nasi: 'Nasi', minum: 'Minum' };

const CAT_TINT = {
    ramen: ['#b91c1c', '#6f0f0f'],
    indomie: ['#c2410c', '#7c2d12'],
    snack: ['#a16207', '#713f12'],
    nasi: ['#d9631e', '#9a3d0a'],
    minum: ['#0b5d3b', '#073b26'],
};

const TAG_RULES = [
    { label: 'Rekomendasi', cls: 'star', test: m => m.rec },
    { label: 'Gratis Es Teh Tawar', cls: 'free', test: m => /gratis es teh/i.test(m.desc) },
    { label: 'Pedas', cls: 'hot', test: m => /pedas|chilli|sichuan|hot rica|sambal|nendang/i.test(m.desc) },
    { label: 'Creamy', cls: '', test: m => /creamy|mentai/i.test(m.desc) },
    { label: 'Keju', cls: 'cheese', test: m => /keju|chizu|mozzarella/i.test(m.desc) },
    { label: 'Berkuah', cls: '', test: m => m.cat === 'ramen' && !/^dry/i.test(m.desc) },
    { label: 'Dry Ramen', cls: '', test: m => m.cat === 'ramen' && /^dry/i.test(m.desc) },
    { label: 'Renyah', cls: '', test: m => /renyah/i.test(m.desc) },
    { label: 'Daging Sapi', cls: '', test: m => /sapi|beef/i.test(m.desc) },
    { label: 'Ayam', cls: '', test: m => /ayam|karage|katsu/i.test(m.desc) },
    { label: 'Telur', cls: '', test: m => /telur/i.test(m.desc) },
    { label: 'Dingin', cls: '', test: m => m.cat === 'minum' && /dingin|\bes\b/i.test(m.desc) },
    { label: 'Hangat', cls: '', test: m => m.cat === 'minum' && /hangat/i.test(m.desc) },
];

const detailState = { id: null, top: DEFAULT_TOP, qty: 1, opener: null, open: false, closeT: 0 };
const detailEl = $('#dt');
const detailSheet = $('#dt-sheet');
const detailBackdrop = $('#dt-backdrop');
const detailHero = $('#dt-hero');
const detailStage = $('#dt-stage');
const detailScroll = $('#dt-scroll');
const detailQty = $('#dt-qty');
const detailSum = $('#dt-sum');
const detailAdd = $('#dt-add');
const isWide = () => matchMedia('(min-width:900px)').matches;

const detailKey = () => {
    const m = byId(detailState.id);
    return hasTop(m) ? m.id + '|' + detailState.top : m.id;
};

function detailHTML(m) {
    const tags = TAG_RULES.filter(r => r.test(m)).slice(0, 6).map(r => `<span class="dt-tag ${r.cls}">${r.label}</span>`).join('');
    const tops = hasTop(m) ? `
    <div class="dt-block">
      <h4>Pilih topping</h4>
      <div class="dt-tops">${Object.entries(TOPPINGS).map(([k, v]) => `<button type="button" class="dt-top${k === detailState.top ? ' on' : ''}" data-dt-top="${k}">${v.label}${v.add ? '<small>+' + (v.add / 1000) + 'rb</small>' : '<small>termasuk</small>'}</button>`).join('')}</div>
      <p class="dt-note">*tergantung ketersediaan</p>
    </div>` : '';
    return `
    <h2 id="dt-name">${m.name}</h2>
    <div class="dt-price"><strong id="dt-unit">${rp(m.price)}</strong>${hasTop(m) ? '<small>dengan topping ayam</small>' : ''}</div>
    <div class="dt-tags">${tags}</div>
    <p class="dt-desc">${m.detail || m.desc}</p>
    ${tops}
    <div class="dt-incart" id="dt-incart"></div>`;
}

function refreshDetail(animate = true) {
    const unit = unitPrice(detailKey());
    const total = unit * detailState.qty;
    const unitEl = $('#dt-unit');
    const inCart = qtyOf(detailState.id);
    detailQty.textContent = detailState.qty;
    $('#dt-dec').disabled = detailState.qty <= 1;
    $('#dt-inc').disabled = detailState.qty >= 20;
    if (animate) {
        tweenText(detailSum, total, rp2);
        tweenText(unitEl, unit, rp);
    } else {
        detailSum._v = total;
        unitEl._v = unit;
        detailSum.textContent = rp2(total);
        unitEl.textContent = rp(unit);
    }

    $('#dt-incart').textContent = inCart ? `Sudah ada ${inCart} porsi di pesananmu` : '';
}

function openDetail(id, opener) {
    const m = MENU.find(x => x.id === id);
    if (!m || detailState.open) {
        return;
    }

    clearTimeout(detailState.closeT);
    Object.assign(detailState, { id, top: DEFAULT_TOP, qty: 1, opener, open: true });
    detailHero.style.setProperty('--c1', CAT_TINT[m.cat][0]);
    detailHero.style.setProperty('--c2', CAT_TINT[m.cat][1]);
    detailStage.innerHTML = imgTag(m.img, m.name, 'dt-img') + `<span class="dt-cat">${CAT_LABEL[m.cat]}</span>`;
    detailScroll.innerHTML = detailHTML(m);
    detailScroll.scrollTop = 0;
    detailAdd.classList.remove('done');
    $('#dt-add-label').textContent = 'Tambah';
    refreshDetail(false);
    document.documentElement.classList.add('dt-lock');
    history.pushState({ p: 'detail' }, '');
    detailEl.hidden = false;
    void detailEl.offsetWidth;
    detailEl.classList.add('open');
    $('#dt-close').focus({ preventScroll: true });
}

function closeDetail(fromPop) {
    if (!detailState.open) {
        return;
    }

    if (!fromPop && history.state && history.state.p === 'detail') {
        history.back();
        return;
    }

    detailState.open = false;
    detailSheet.style.transform = '';
    detailBackdrop.style.opacity = '';
    detailEl.classList.remove('open');
    document.documentElement.classList.remove('dt-lock');
    detailState.closeT = setTimeout(() => {
        detailEl.hidden = true;
    }, 500);

    const opener = detailState.opener;
    if (opener && document.contains(opener)) {
        opener.focus({ preventScroll: true });
    }
}

function addFromDetail() {
    if (detailAdd.classList.contains('done')) {
        return;
    }

    detailAdd.classList.add('done');
    $('#dt-add-label').textContent = 'Ditambah ✓';
    change(detailKey(), detailState.qty);
    setTimeout(() => closeDetail(), 650);
}

document.addEventListener('click', e => {
    const card = e.target.closest('[data-detail]');
    if (card && !e.target.closest('button') && !detailState.open) {
        openDetail(card.dataset.detail, card);
    }
});

document.addEventListener('keydown', e => {
    const card = e.target.closest && e.target.closest('[data-detail]');
    if (card && e.target === card && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openDetail(card.dataset.detail, card);
        return;
    }

    if (!detailState.open) {
        return;
    }

    if (e.key === 'Escape') {
        closeDetail();
        return;
    }

    if (e.key === 'Tab') {
        const items = [...detailSheet.querySelectorAll('button:not(:disabled)')].filter(el => el.offsetParent !== null);
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
});

detailEl.addEventListener('click', e => {
    if (e.target === detailBackdrop || e.target.closest('#dt-close')) {
        closeDetail();
        return;
    }

    const tp = e.target.closest('[data-dt-top]');
    if (tp) {
        detailState.top = tp.dataset.dtTop;
        detailScroll.querySelectorAll('.dt-top').forEach(b => b.classList.toggle('on', b === tp));
        refreshDetail();
        return;
    }

    if (e.target.closest('#dt-inc')) {
        detailState.qty = Math.min(20, detailState.qty + 1);
        pop(detailQty);
        refreshDetail();
        return;
    }

    if (e.target.closest('#dt-dec')) {
        detailState.qty = Math.max(1, detailState.qty - 1);
        pop(detailQty);
        refreshDetail();
        return;
    }

    if (e.target.closest('#dt-add')) {
        addFromDetail();
    }
});

let sheetDrag = null;

detailHero.addEventListener('pointerdown', e => {
    if (isWide() || !detailState.open) {
        return;
    }

    sheetDrag = { y: e.clientY, t: performance.now(), dy: 0 };
    detailSheet.style.transition = 'none';
    detailHero.setPointerCapture(e.pointerId);
});

detailHero.addEventListener('pointermove', e => {
    if (sheetDrag) {
        sheetDrag.dy = Math.max(0, e.clientY - sheetDrag.y);
        detailSheet.style.transform = `translateY(${sheetDrag.dy}px)`;
        detailBackdrop.style.opacity = 1 - Math.min(sheetDrag.dy / detailSheet.offsetHeight, 1) * 0.9;
        return;
    }

    if (e.pointerType === 'mouse' && isWide()) {
        const r = detailHero.getBoundingClientRect();
        detailStage.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5) * -18 + 'px');
        detailStage.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5) * -12 + 'px');
    }
});

const endSheetDrag = () => {
    if (!sheetDrag) {
        return;
    }

    const { dy, t } = sheetDrag;
    const speed = dy / Math.max(performance.now() - t, 1);
    sheetDrag = null;
    detailSheet.style.transition = '';
    if (dy > 110 || speed > 0.7) {
        closeDetail();
    } else {
        detailSheet.style.transform = '';
        detailBackdrop.style.opacity = '';
    }
};

detailHero.addEventListener('pointerup', endSheetDrag);
detailHero.addEventListener('pointercancel', endSheetDrag);
detailHero.addEventListener('pointerleave', () => {
    detailStage.style.setProperty('--tx', '0px');
    detailStage.style.setProperty('--ty', '0px');
});

const noteEl = $('#catatan');
const chipEls = [...document.querySelectorAll('.chip')];

const grow = () => {
    noteEl.style.height = 'auto';
    noteEl.style.height = noteEl.scrollHeight + 'px';
};

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function syncChips() {
    chipEls.forEach(c => c.classList.toggle('on', noteEl.value.toLowerCase().includes(c.dataset.t.toLowerCase())));
}

chipEls.forEach(c => c.addEventListener('click', () => {
    const t = c.dataset.t;
    if (c.classList.contains('on')) {
        noteEl.value = noteEl.value.replace(new RegExp('(,\\s*)?' + esc(t), 'i'), '').replace(/^[,\s]+/, '').trim();
    } else {
        noteEl.value = noteEl.value.trim() ? noteEl.value.trim().replace(/,$/, '') + ', ' + t : t;
    }

    syncChips();
    grow();
}));

noteEl.addEventListener('input', () => {
    syncChips();
    grow();
});

$('#nama').addEventListener('input', () => $('#fl-nama').classList.remove('error'));

function snack(text, label, fn) {
    let el = $('.snack');
    if (!el) {
        el = document.createElement('div');
        el.className = 'snack';
        el.innerHTML = '<span></span><button class="snack-btn"></button>';
        document.body.appendChild(el);
    }

    el.firstChild.textContent = text;
    const b = el.lastChild;
    b.textContent = label;
    b.onclick = () => {
        fn();
        el.classList.remove('show');
    };

    el.classList.add('show');
    clearTimeout(snack._t);
    snack._t = setTimeout(() => el.classList.remove('show'), 4000);
}

function toast(text) {
    let el = $('.toast');
    if (!el) {
        el = document.createElement('div');
        el.className = 'toast';
        document.body.appendChild(el);
    }

    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 1800);
}

$('#logo').addEventListener('error', function () {
    this.removeAttribute('src');
    this.classList.add('ph');
});

const rootEl = document.documentElement;
const topbar = $('#topbar');
const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
const targetP = () => Math.min(Math.max(window.scrollY / (matchMedia('(min-width:900px)').matches ? 98 : 86), 0), 1);

let pCur = targetP();
let hRaf = 0;

function headerTick() {
    hRaf = 0;
    const t = targetP();
    pCur = reduceMotion ? t : pCur + (t - pCur) * .22;
    if (Math.abs(t - pCur) < .002) {
        pCur = t;
    }

    rootEl.style.setProperty('--p', pCur.toFixed(3));
    topbar.toggleAttribute('data-compact', pCur > .5);
    if (pCur !== t) {
        hRaf = requestAnimationFrame(headerTick);
    }
}

function updateHeader() {
    if (!hRaf) {
        hRaf = requestAnimationFrame(headerTick);
    }
}

window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);

function trimLogo(img) {
    const run = () => {
        try {
            if (img.dataset.trimmed) {
                return;
            }

            const w = img.naturalWidth;
            const h = img.naturalHeight;
            if (!w) {
                return;
            }

            const c = document.createElement('canvas');
            c.width = w;
            c.height = h;
            const ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0);
            const d = ctx.getImageData(0, 0, w, h).data;
            let t = h;
            let l = w;
            let r = -1;
            let b = -1;
            for (let y = 0; y < h; y++) {
                for (let x = 0; x < w; x++) {
                    if (d[(y * w + x) * 4 + 3] > 10) {
                        if (x < l) {
                            l = x;
                        }

                        if (x > r) {
                            r = x;
                        }

                        if (y < t) {
                            t = y;
                        }

                        if (y > b) {
                            b = y;
                        }
                    }
                }
            }

            if (r < l || b < t) {
                return;
            }

            const cw = r - l + 1;
            const ch = b - t + 1;
            const c2 = document.createElement('canvas');
            c2.width = cw;
            c2.height = ch;
            c2.getContext('2d').drawImage(c, l, t, cw, ch, 0, 0, cw, ch);
            img.dataset.trimmed = 1;
            img.src = c2.toDataURL();
        } catch (e) {
        }
    };

    if (img.complete && img.naturalWidth) {
        run();
    } else {
        img.addEventListener('load', run, { once: true });
    }
}

trimLogo($('#logo'));

const PROMOS = [
    {
        tag: 'Khusus Dine In',
        title: 'Free Refill Sepuasnya',
        sub: 'Es Teh Tawar / Air Putih Dingin, semua menu.',
        img: 'Assets/Es Teh Tawar.jpg.jpeg',
        c1: '#0b5d3b',
        c2: '#073b26'
    },
    {
        tag: 'Ramen',
        title: 'Kari Ramen',
        sub: 'Kuah kari kental kaya rempah.',
        img: 'Assets/Kari Ramen.webp',
        c1: '#b91c1c',
        c2: '#6f0f0f',
        target: 'sec-ramen'
    },
    {
        tag: 'Indomie',
        title: 'Mie Banglades',
        sub: 'Kuah pedas, telur, keju leleh.',
        img: 'Assets/Mie Bangladesh.jpeg',
        c1: '#c2410c',
        c2: '#7c2d12',
        target: 'sec-indomie'
    },
    {
        tag: 'Snack',
        title: 'Mix Potato Plater',
        sub: 'Tiga jenis kentang, pas sharing.',
        img: 'Assets/Mix Potato Plater.jpg.jpeg',
        c1: '#a16207',
        c2: '#713f12',
        target: 'sec-snack'
    },
    {
        tag: 'Nasi',
        title: 'Karage Salted Egg',
        sub: 'Karage saus telur asin creamy.',
        img: 'Assets/Karage Salted Egg.webp',
        c1: '#d9631e',
        c2: '#9a3d0a',
        target: 'sec-nasi'
    },
];

function initPromo() {
    const root = $('#promo');
    const track = $('#promo-track');
    const dotsEl = $('#promo-dots');
    const N = PROMOS.length;
    const slideHTML = (p, clone) => `
    <article class="slide" style="--c1:${p.c1};--c2:${p.c2}"${clone ? ' aria-hidden="true"' : ''}>
      ${imgTag(p.img, p.title, 'slide-img')}
      <div class="slide-txt">
        <span class="slide-tag">${p.tag}</span>
        <h3>${p.title}</h3><p>${p.sub}</p>
        ${p.target ? `<button class="slide-cta" data-goto="${p.target}"${clone ? ' tabindex="-1"' : ''}>Pesan sekarang</button>` : ''}
      </div>
    </article>`;
    track.innerHTML = [true, false, true].map(c => PROMOS.map(p => slideHTML(p, c)).join('')).join('');
    dotsEl.innerHTML = PROMOS.map((_, i) => `<button class="dot" aria-label="Slide ${i + 1}"><span class="fill"></span></button>`).join('');
    const slides = [...track.children];
    const dots = [...dotsEl.children];
    let idx = N;
    let active = -1;
    let raf = 0;
    let settle = 0;
    let touching = false;
    let dragging = false;
    let moved = 0;
    const center = i => slides[i].offsetLeft + slides[i].offsetWidth / 2 - track.clientWidth / 2;

    function setActive(i) {
        active = i;
        dots.forEach((d, k) => d.classList.toggle('active', k === i));
        const f = dots[i].firstElementChild;
        f.classList.remove('on');
        void f.offsetWidth;
        f.classList.add('on');
    }

    function layout() {
        raf = 0;
        if (!track.clientWidth) {
            return;
        }

        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let bd = 1e9;
        slides.forEach((s, i) => {
            const d = (s.offsetLeft + s.offsetWidth / 2 - mid) / s.offsetWidth;
            const a = Math.min(Math.abs(d), 1);
            s.style.transform = `scale(${1 - a * .09})`;
            s.style.opacity = 1 - a * .5;
            s.style.setProperty('--px', (d * -36).toFixed(1) + 'px');
            if (Math.abs(d) < bd) {
                bd = Math.abs(d);
                best = i;
            }
        });

        idx = best;
        if (best % N !== active) {
            setActive(best % N);
        }
    }

    const jump = i => {
        track.scrollLeft = center(i);
        layout();
    };

    const go = i => track.scrollTo({ left: center(Math.max(0, Math.min(3 * N - 1, i))), behavior: 'smooth' });
    const normalize = () => {
        if (touching || dragging) {
            return;
        }

        if (idx < N) {
            jump(idx + N);
        } else if (idx >= 2 * N) {
            jump(idx - N);
        }
    };

    window.layoutPromo = () => {
        active = -1;
        jump(idx);
        normalize();
    };

    track.addEventListener('scroll', () => {
        if (!raf) {
            raf = requestAnimationFrame(layout);
        }

        clearTimeout(settle);
        settle = setTimeout(normalize, 140);
    }, { passive: true });
    window.addEventListener('resize', () => jump(idx));
    dots.forEach((d, k) => d.addEventListener('click', () => {
        let best = k;
        let bd = 1e9;
        for (let m = 0; m < 3; m++) {
            const c = k + N * m;
            const dd = Math.abs(c - idx);
            if (dd < bd) {
                bd = dd;
                best = c;
            }
        }

        go(best);
    }));

    $('#promo-prev').addEventListener('click', () => go(idx - 1));
    $('#promo-next').addEventListener('click', () => go(idx + 1));
    track.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') {
            go(idx - 1);
        }

        if (e.key === 'ArrowRight') {
            go(idx + 1);
        }
    });

    dotsEl.addEventListener('animationend', () => go(idx + 1));
    const pause = v => root.classList.toggle('paused', v);
    root.addEventListener('pointerenter', e => {
        if (e.pointerType === 'mouse') {
            pause(true);
        }
    });

    root.addEventListener('pointerleave', () => pause(false));
    const tStart = () => {
        touching = true;
        pause(true);
    };

    const tEnd = () => {
        touching = false;
        pause(false);
        clearTimeout(settle);
        settle = setTimeout(normalize, 200);
    };

    root.addEventListener('touchstart', tStart, { passive: true });
    root.addEventListener('touchend', tEnd);
    root.addEventListener('touchcancel', tEnd);
    document.addEventListener('visibilitychange', () => pause(document.hidden));
    let sx = 0;
    let sl = 0;
    track.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse') {
            return;
        }

        dragging = true;
        moved = 0;
        sx = e.clientX;
        sl = track.scrollLeft;
        track.classList.add('drag');
        track.setPointerCapture(e.pointerId);
    });

    track.addEventListener('pointermove', e => {
        if (!dragging) {
            return;
        }

        moved = Math.abs(e.clientX - sx);
        track.scrollLeft = sl - (e.clientX - sx);
    });

    const end = () => {
        if (!dragging) {
            return;
        }

        dragging = false;
        track.classList.remove('drag');
        go(idx);
    };

    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
    track.addEventListener('click', e => {
        if (moved > 5) {
            e.preventDefault();
            e.stopPropagation();
            moved = 0;
        }
    }, true);
    track.addEventListener('click', e => {
        const b = e.target.closest('[data-goto]');
        if (b) {
            scrollToSection(b.dataset.goto);
        }
    });

    jump(N);
}

(function () {
    const sb = document.createElement('div');
    sb.className = 'sb';
    sb.innerHTML = '<div class="sb-ticks"></div><div class="sb-thumb"><i class="sb-grip"></i><span class="sb-tip"></span></div>';
    document.body.appendChild(sb);
    const ticksEl = sb.firstChild;
    const thumb = sb.lastChild;
    const tip = thumb.lastChild;
    const doc = document.documentElement;
    let hideT = 0;
    let dragging = false;
    let sy = 0;
    let ss = 0;
    let range = 1;
    let tH = 48;
    let prog = 0;

    function update() {
        const vh = window.innerHeight;
        const dh = doc.scrollHeight;
        if (dh <= vh + 4) {
            sb.classList.remove('show');
            return false;
        }

        const trackH = sb.clientHeight;
        tH = Math.max(48, trackH * vh / dh);
        range = Math.max(1, trackH - tH);
        prog = Math.min(1, Math.max(0, window.scrollY / (dh - vh)));
        thumb.style.height = tH + 'px';
        thumb.style.transform = `translateY(${(prog * range).toFixed(1)}px)`;
        return true;
    }

    const hideLater = () => {
        clearTimeout(hideT);
        if (!dragging) {
            hideT = setTimeout(() => sb.classList.remove('show'), 1400);
        }
    };

    function wake() {
        if (!update()) {
            return;
        }

        sb.classList.add('show');
        hideLater();
    }

    function buildTicks() {
        ticksEl.innerHTML = '';
        if ($('#page-menu').hidden) {
            return;
        }

        const dh = doc.scrollHeight;
        const vh = window.innerHeight;
        secs.forEach(id => {
            const y = document.getElementById(id).getBoundingClientRect().top + window.scrollY - 136;
            const p = Math.min(1, Math.max(0, y / (dh - vh)));
            const d = document.createElement('i');
            d.style.top = (p * range + tH / 2) + 'px';
            ticksEl.appendChild(d);
        });
    }

    function label() {
        const a = !$('#page-menu').hidden && tabEls.find(t => t.dataset.target === curTab);
        tip.textContent = a ? a.textContent : Math.round(prog * 100) + '%';
    }

    window.addEventListener('scroll', () => {
        wake();
        if (dragging) {
            label();
        }
    }, { passive: true });
    window.addEventListener('resize', wake);
    new ResizeObserver(wake).observe(doc);
    thumb.addEventListener('pointerenter', () => clearTimeout(hideT));
    thumb.addEventListener('pointerleave', hideLater);
    thumb.addEventListener('pointerdown', e => {
        dragging = true;
        sy = e.clientY;
        ss = window.scrollY;
        thumb.setPointerCapture(e.pointerId);
        update();
        buildTicks();
        label();
        sb.classList.add('drag', 'show');
        clearTimeout(hideT);
        e.preventDefault();
    });

    thumb.addEventListener('pointermove', e => {
        if (!dragging) {
            return;
        }

        window.scrollTo(0, ss + (e.clientY - sy) * (doc.scrollHeight - window.innerHeight) / range);
    });

    const end = () => {
        if (!dragging) {
            return;
        }

        dragging = false;
        sb.classList.remove('drag');
        wake();
    };

    thumb.addEventListener('pointerup', end);
    thumb.addEventListener('pointercancel', end);
})();

renderMenu();

updateTotals();

initPromo();

updateHeader();

updateTabs();
