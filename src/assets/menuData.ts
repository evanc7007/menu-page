export interface MenuItem {
    id?: string;
    name: string;
    price: number;
    smallPrice?: number;
    largeOnly?: boolean; // shows "Lg." next to a single price
    spicy?: boolean;
    desc?: string;
}

export interface MenuCategory {
    title: string;
    note?: string;
    items: MenuItem[];
}

// Prices shared by many dishes
const comboPrice = 13.99;
const eggRollPrice = 2.2;
const [smallSoup, largeSoup] = [4.55, 6.75];
const lgPorkChicken = 17.25;
const lgBeefShrimp = 18.55;
const chowMein = 17.25;
const [smMeiFun, lgMeiFun] = [8.95, 15.25];
const eggFooYoung = 15.25;

export const menu: MenuCategory[] = [
    {
        title: "Special Combination Plates",
        note: "Served with Pork Fried Rice and Egg Roll.",
        items: [
            { id: "A1", name: "Chicken Chow Mein", price: comboPrice },
            { id: "A2", name: "Shrimp Chow Mein", price: comboPrice },
            { id: "A3", name: "Roast Pork or Chicken Egg Foo Young", price: comboPrice },
            { id: "A4", name: "Sweet & Sour Chicken or Pork", price: comboPrice },
            { id: "A5", name: "Roast Pork or Chicken Lo Mein", price: comboPrice },
            { id: "A6", name: "Roast Pork w. Chinese Veg", price: comboPrice },
            { id: "A7", name: "Roast Pork Chop Suey", price: comboPrice },
            { id: "A8", name: "Moo Goo Gai Pan", price: comboPrice },
            { id: "A9", name: "Pepper Steak", price: comboPrice },
            { id: "A10", name: "Beef w. Broccoli", price: comboPrice },
            { id: "A11", name: "Chicken w. Broccoli", price: comboPrice },
            { id: "A12", name: "Shrimp w. Broccoli", price: comboPrice },
            { id: "A13", name: "General Tso's Chicken", price: comboPrice, spicy: true },
            { id: "A14", name: "Sesame Chicken", price: comboPrice, spicy: true },
            { id: "A15", name: "Chicken or Beef w. Garlic Sauce", price: comboPrice, spicy: true },
            { id: "A16", name: "Szechuan Chicken or Beef", price: comboPrice, spicy: true },
            { id: "A17", name: "Hunan Chicken or Beef", price: comboPrice, spicy: true },
            { id: "A18", name: "Hot & Spicy Chicken or Beef", price: comboPrice, spicy: true },
            { id: "A19", name: "Hot & Spicy Shrimp", price: comboPrice, spicy: true },
            { id: "A20", name: "Szechuan Shrimp", price: comboPrice, spicy: true },
            { id: "A21", name: "Shrimp w. Garlic Sauce", price: comboPrice, spicy: true },
            { id: "A22", name: "Shrimp w. Chinese Veg", price: comboPrice },
            { id: "A23", name: "Shrimp w. Lobster Sauce", price: comboPrice },
            { id: "A24", name: "Shrimp & Chicken", price: comboPrice },
            { id: "A25", name: "Bar-B-Q Spare Ribs", price: comboPrice },
            { id: "A26", name: "Boneless Spare Ribs", price: comboPrice },
            { id: "A27", name: "Cashew Chicken", price: comboPrice },
            { id: "A28", name: "House Special Lo Mein", price: comboPrice },
            { id: "A29", name: "Shrimp or Beef Lo Mein", price: comboPrice },
            { id: "A30", name: "Orange Flavor Chicken", price: comboPrice },
            { id: "A31", name: "Chicken w. Mixed Veg", price: comboPrice },
            { name: "Pork Chow Mein", price: comboPrice },
            { name: "Kung Po Chicken", price: comboPrice, spicy: true },
            { name: "Tai Chien Chicken", price: comboPrice, spicy: true },
            { name: "Vegetable Delight", price: comboPrice },
            { name: "Broccoli w. Garlic Sauce", price: comboPrice, spicy: true },
            { name: "Beef w. Chinese Veg", price: comboPrice },
            { name: "Crabmeat Beef w. Mixed Veg", price: comboPrice },
            { name: "Beef w. Mixed Veg", price: comboPrice },
            { name: "Chicken w. Snow Peas", price: comboPrice },
            { name: "Chicken w. Baby Shrimp", price: comboPrice },
            { name: "Triple Delight", price: comboPrice, desc: "Contains Shrimp, Chicken, and Pork" },
            { name: "Baby Shrimp w. Garlic Sauce", price: comboPrice, spicy: true },
            { name: "Crabmeat, Baby Shrimp w. Lobster Sauce", price: comboPrice },
            { name: "Shrimp w. Mixed Veg", price: comboPrice },
        ],
    },
    {
        title: "Chef's Specialties",
        note: "Served with White Rice.",
        items: [
            { id: "H1", name: "Happy Family", price: 19.99, desc: "Fresh shrimp, chicken, roast pork, and beef, w. broccoli, baby corn, mixed vegetables in brown sauce." },
            { id: "H2", name: "Seafood Delight", price: 19.99, desc: "Jumbo shrimp, scallop, and crabmeat, w. mixed chinese vegetables in white sauce." },
            { id: "H3", name: "Double Delight w. Cashews", price: 19.25, desc: "Chicken & Shrimp w. cashews." },
            { id: "H4", name: "Triple Hunan Delight", price: 18.99, spicy: true, desc: "Chicken, shrimp, beef, broccoli, with mixed vegetables including baby corn, in a hot and spicy Hunan Sauce." },
            { id: "H5", name: "General Tso's Chicken", price: 17.25, spicy: true, desc: "Fried chunks of chicken in a golden spicy sauce along with steamed broccoli." },
            { id: "H6", name: "Four Season", price: 19.99, desc: "Fresh shrimp, chicken, beef, roast pork, broccoli, snow peas, baby corn, along with other vegetables in brown sauce." },
            { id: "H7", name: "Triple Crown", price: 18.99, desc: "Fresh shrimp, chicken, roast pork, broccoli, chinese vegetables in brown sauce." },
            { id: "H8", name: "Beef & Scallops", price: 19.99, desc: "Beef and Scallops along with broccoli and other mixed vegetables including snow peas in brown sauce." },
            { id: "H9", name: "Sesame Shrimp", price: 19.99, spicy: true, desc: "Fried battered shrimp in a golden Szechuan sesame sauce along with steamed broccoli." },
            { id: "H10", name: "Sesame Chicken", price: 17.25, spicy: true, desc: "Fried chunks of chicken coated in a golden spicy sauce along with steamed broccoli, sprinked with roasted sesame." },
            { id: "H11", name: "Hawaiian Five \"O\"", price: 19.99, desc: "Shrimp, chicken, scallops, roast pork, and mixed vegetables." },
            { id: "H12", name: "Seafood Delight in Hot Sauce", price: 19.99, spicy: true, desc: "Jumbo shrimp, scallop, and crabmeat, w. mixed chinese vegetables in Szechuan sauce." },
            { id: "H14", name: "Shrimp & Scallops w. Szechuan Sauce", price: 19.99, spicy: true },
            { id: "H16", name: "Chicken w. Orange Flavor", price: 17.25, desc: "Fried chunks of chicken in a golden sweet sauce with a touch of mandarin orange peel flavor along with steamed broccoli." },
            { id: "H17", name: "Triple Delight w. Garlic Sauce", price: 18.99, spicy: true, desc: "Chicken, shrimp, beef, with mixed vegetables in a hot and spicy garlic Sauce." },
            { id: "H18", name: "Triple Sweet & Sour", price: 18.99, desc: "Sweet & Sour Chicken, Pork, and Shrimp." },
            { id: "H19", name: "Mongolian Beef or Chicken", price: 18.99, spicy: true },
            { id: "H20", name: "Hunan Double Delight", price: 19.99, spicy: true, desc: "Hunan Beef & Hot and Spicy Shrimp" },
        ],
    },
    {
        title: "Appetizers",
        items: [
            { id: "0", name: "Yum Yum Sauce (4 oz)", price: 1.75 },
            { id: "1", name: "Pork Egg Roll", price: eggRollPrice },
            { id: "2", name: "Shrimp Egg Roll", price: eggRollPrice },
            { id: "4", name: "Vegetable Egg Roll", price: eggRollPrice },
            { id: "5", name: "Fried Wonton", price: 6.99, desc: "10 pieces per order, pork filling" },
            { id: "6", name: "Bar-B-Q Spare Ribs", smallPrice: 9.95, price: 18.45 },
            { id: "7", name: "Boneless Spare Ribs", smallPrice: 9.95, price: 18.45 },
            { id: "9", name: "Fried or Steamed Dumplings", price: 9.75, desc: "8 pieces per order" },
            { id: "10", name: "Teriyaki Chicken on Stick", price: 9.75, desc: "4 pieces per order" },
            { id: "11", name: "Crab Rangoon", price: 8.99, desc: "10 pieces per order" },
            { id: "12", name: "French Fries", price: 5.75, largeOnly: true },
            { id: "13", name: "Fried Donuts", price: 5.75, largeOnly: true, desc: "10 pieces per order" },
        ],
    },
    {
        title: "Soup",
        note: "Comes with Fried Crispy Noodles.",
        items: [
            { id: "14", name: "Wonton Soup", smallPrice: smallSoup, price: largeSoup },
            { id: "15", name: "Egg Drop Soup", smallPrice: smallSoup, price: largeSoup },
            { id: "16", name: "Wonton Egg Drop Soup", smallPrice: smallSoup, price: largeSoup },
            { id: "17", name: "Chicken Noodle or Rice Soup", smallPrice: smallSoup, price: largeSoup },
            { id: "18", name: "Hot & Sour Soup", smallPrice: smallSoup, price: largeSoup, spicy: true },
            { id: "19", name: "Bean Curd w. Veg Soup", price: 8.99 },
            { id: "20", name: "Pork or Chicken Yat Gaw Mein", price: 8.99 },
            { id: "21", name: "Shrimp or Beef Yat Gaw Mein", price: 8.99 },
        ],
    },
    {
        title: "Fried Rice",
        items: [
            { id: "22", name: "Plain Fried Rice", smallPrice: 5.99, price: 9.25 },
            { id: "23", name: "Vegetable Fried Rice", smallPrice: 6.99, price: 11.95 },
            { id: "24", name: "Roast Pork Fried Rice", smallPrice: 7.99, price: 12.95 },
            { id: "25", name: "Chicken Fried Rice", smallPrice: 7.99, price: 12.95 },
            { id: "26", name: "Beef Fried Rice", smallPrice: 7.99, price: 12.95 },
            { id: "27", name: "Shrimp Fried Rice", smallPrice: 7.99, price: 12.95 },
            { id: "28", name: "Crab Meat Fried Rice", smallPrice: 7.99, price: 12.95 },
            { id: "29", name: "House Special Fried Rice", smallPrice: 8.95, price: 15.25, desc: "Contains Chicken, Pork, and Shrimp" },
        ],
    },
    {
        title: "Lo Mein",
        note: "Soft Egg Noodles.",
        items: [
            { id: "38", name: "Vegetable Lo Mein", smallPrice: 6.75, price: 11.99 },
            { id: "39", name: "Roast Pork Lo Mein", smallPrice: 8.75, price: 14.25 },
            { id: "40", name: "Chicken Lo Mein", smallPrice: 8.75, price: 14.25 },
            { id: "41", name: "Beef Lo Mein", smallPrice: 8.75, price: 14.25 },
            { id: "42", name: "Shrimp Lo Mein", smallPrice: 8.75, price: 14.25 },
            { id: "43", name: "House Special Lo Mein", smallPrice: 8.95, price: 15.25, desc: "Contains Chicken, Pork, and Shrimp" },
        ],
    },
    {
        title: "Mei Fun",
        note: "Thin Rice Noodles.",
        items: [
            { id: "45", name: "Roast Pork Mei Fun", smallPrice: smMeiFun, price: lgMeiFun },
            { id: "46", name: "Chicken Mei Fun", smallPrice: smMeiFun, price: lgMeiFun },
            { id: "47", name: "Beef Mei Fun", smallPrice: smMeiFun, price: lgMeiFun },
            { id: "48", name: "Shrimp Mei Fun", smallPrice: smMeiFun, price: lgMeiFun },
            { id: "49", name: "House Special Mei Fun", smallPrice: smMeiFun, price: lgMeiFun, desc: "Contains Chicken, Pork, and Shrimp" },
            { id: "49a", name: "Singapore Mei Fun", price: 15.75, largeOnly: true, spicy: true },
        ],
    },
    {
        title: "Vegetable",
        note: "Served with White Rice.",
        items: [
            { id: "120", name: "Broccoli w. Garlic Sauce", price: 13.99, largeOnly: true, spicy: true },
            { id: "121", name: "Sauteed Broccoli", price: 13.99, largeOnly: true },
            { id: "122", name: "Bean Curd Szechuan Style", price: 15.25, largeOnly: true, spicy: true },
            { id: "123", name: "Vegetable Delight", price: 13.99, largeOnly: true },
        ],
    },
    {
        title: "Egg Foo Young",
        note: "Served with White Rice.",
        items: [
            { id: "56", name: "Vegetable Egg Foo Young", price: eggFooYoung, largeOnly: true },
            { id: "57", name: "Roast Pork Egg Foo Young", price: eggFooYoung, largeOnly: true },
            { id: "58", name: "Chicken Egg Foo Young", price: eggFooYoung, largeOnly: true },
            { id: "59", name: "Beef Egg Foo Young", price: eggFooYoung, largeOnly: true },
            { id: "60", name: "Shrimp Egg Foo Young", price: eggFooYoung, largeOnly: true },
            { id: "60a", name: "House Special Egg Foo Young", price: eggFooYoung, largeOnly: true },
        ],
    },
    {
        title: "Pork",
        note: "Served with White Rice.",
        items: [
            { id: "61", name: "Sweet & Sour Pork", price: lgPorkChicken, largeOnly: true },
            { id: "62", name: "Moo Shu Pork", price: 19.99, largeOnly: true, desc: "Includes 5 Pancakes" },
            { id: "63", name: "Shredded Pork w. Garlic Sauce", price: lgPorkChicken, largeOnly: true, spicy: true },
            { id: "64", name: "Shredded Pork w. Peking Sauce", price: lgPorkChicken, largeOnly: true, spicy: true },
            { id: "65", name: "Roast Pork w. Mushroom", price: lgPorkChicken, largeOnly: true },
            { id: "66", name: "Roast Pork w. Broccoli", price: lgPorkChicken, largeOnly: true },
            { id: "67", name: "Roast Pork w. Snow Peas", price: lgPorkChicken, largeOnly: true },
            { id: "68", name: "Roast Pork w. Chinese Veg", price: lgPorkChicken, largeOnly: true },
            { id: "69", name: "Roast Pork w. Mixed Veg", price: lgPorkChicken, largeOnly: true },
        ],
    },
    {
        title: "Chicken",
        note: "Served with White Rice.",
        items: [
            { id: "70", name: "Sweet & Sour Chicken", price: lgPorkChicken, largeOnly: true },
            { id: "71", name: "Moo Shu Chicken", price: 19.99, largeOnly: true, desc: "Includes 5 Pancakes" },
            { id: "72", name: "Kung Po Chicken", price: lgPorkChicken, largeOnly: true, spicy: true },
            { id: "73", name: "Chicken w. Cashews", price: lgPorkChicken, largeOnly: true },
            { id: "74", name: "Szechuan Chicken", price: lgPorkChicken, largeOnly: true, spicy: true },
            { id: "75", name: "Hunan Chicken", price: lgPorkChicken, largeOnly: true, spicy: true },
            { id: "76", name: "Shredded Chicken w. Hot Spicy", price: lgPorkChicken, largeOnly: true, spicy: true },
            { id: "79", name: "Diced Chicken and Shrimp", price: lgPorkChicken, largeOnly: true },
            { id: "80", name: "Curry Chicken w. Onion", price: lgPorkChicken, largeOnly: true, spicy: true },
            { id: "81", name: "Chicken w. Garlic Sauce", price: lgPorkChicken, largeOnly: true, spicy: true },
            { id: "82", name: "Chicken w. Mixed Veg", price: lgPorkChicken, largeOnly: true },
            { id: "83", name: "Chicken w. Mushroom", price: lgPorkChicken, largeOnly: true },
            { id: "85", name: "Chicken w. Snow Peas", price: lgPorkChicken, largeOnly: true },
            { id: "86", name: "Chicken w. Broccoli", price: lgPorkChicken, largeOnly: true },
            { id: "87", name: "Moo Goo Gai Pan", price: lgPorkChicken, largeOnly: true },
        ],
    },
    {
        title: "Beef",
        note: "Served with White Rice.",
        items: [
            { id: "88", name: "Pepper Steak w. Onion", price: lgBeefShrimp, largeOnly: true },
            { id: "89", name: "Beef w. Chinese Veg", price: lgBeefShrimp, largeOnly: true },
            { id: "90", name: "Beef w. Broccoli", price: lgBeefShrimp, largeOnly: true },
            { id: "91", name: "Beef w. Snow Peas", price: lgBeefShrimp, largeOnly: true },
            { id: "92", name: "Beef w. Oyster Sauce", price: lgBeefShrimp, largeOnly: true },
            { id: "93", name: "Beef w. Mushroom", price: lgBeefShrimp, largeOnly: true },
            { id: "94", name: "Curry Beef w. Onion", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "95", name: "Beef w. Mixed Veg", price: lgBeefShrimp, largeOnly: true },
            { id: "96", name: "Shredded Beef w. Hot Spicy", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "97", name: "Beef w. Garlic Sauce", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "98", name: "Szechuan Beef", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "99", name: "Hunan Beef", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "99a", name: "Moo Shu Beef", price: 19.99, largeOnly: true, desc: "Includes 5 Pancakes" },
        ],
    },
    {
        title: "Shrimp",
        note: "Served with White Rice.",
        items: [
            { id: "100", name: "Moo Shu Shrimp", price: 19.99, largeOnly: true, desc: "Includes 5 Pancakes" },
            { id: "101", name: "Baby Shrimp w. Cashews", price: lgBeefShrimp, largeOnly: true },
            { id: "102", name: "Baby Shrimp w. Peanuts", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "103", name: "Shrimp w. Chinese Veg", price: lgBeefShrimp, largeOnly: true },
            { id: "104", name: "Shrimp w. Lobster Sauce", price: lgBeefShrimp, largeOnly: true },
            { id: "105", name: "Shrimp w. Broccoli", price: lgBeefShrimp, largeOnly: true },
            { id: "106", name: "Shrimp w. Snow Peas", price: lgBeefShrimp, largeOnly: true },
            { id: "107", name: "Curry Shrimp w. Onion", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "108", name: "Shrimp w. Mushroom", price: lgBeefShrimp, largeOnly: true },
            { id: "110", name: "Shrimp w. Mixed Veg", price: lgBeefShrimp, largeOnly: true },
            { id: "111", name: "Shrimp w. Garlic Sauce", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "112", name: "Szechuan Shrimp", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "113", name: "Hot & Spicy Shrimp", price: lgBeefShrimp, largeOnly: true, spicy: true },
            { id: "114", name: "Sweet & Sour Shrimp", price: lgBeefShrimp, largeOnly: true },
            { id: "116", name: "Scallops & Shrimp w. Mixed Veg", price: 19.99, largeOnly: true },
            { id: "119", name: "Hunan Shrimp", price: lgBeefShrimp, largeOnly: true, spicy: true },
        ],
    },
    {
        title: "Chow Mein",
        note: "Not noodles: vegetables like napa & onion in sauce, with Fried Crispy Noodles on the side. Served with White Rice.",
        items: [
            { id: "31", name: "Vegetable Chow Mein", price: chowMein, largeOnly: true },
            { id: "32", name: "Roast Pork Chow Mein", price: chowMein, largeOnly: true },
            { id: "33", name: "Shrimp Chow Mein", price: chowMein, largeOnly: true },
            { id: "34", name: "Beef Chow Mein", price: chowMein, largeOnly: true },
            { id: "37", name: "Chicken Chow Mein", price: chowMein, largeOnly: true },
            { id: "35", name: "House Special Chow Mein", price: chowMein, largeOnly: true, desc: "Contains Chicken, Pork, and Shrimp" },
        ],
    },
    {
        title: "Extras",
        items: [
            { name: "White Rice", smallPrice: 3.25, price: 4.95 },
            { name: "Crispy Noodles", price: 1 },
            { name: "Fortune Cookies (3)", price: 0.3 },
        ],
    },
];
