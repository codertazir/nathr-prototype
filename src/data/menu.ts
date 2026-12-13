export type MenuLanguage = "ar" | "en";
export interface MenuItem { id: string; name: Record<MenuLanguage, string>; description: Record<MenuLanguage, string>; price: number; calories?: number; }
export interface MenuCategory { id: string; name: Record<MenuLanguage, string>; items: MenuItem[]; }
export const menuCurrency = "SAR";
export const menuCategories: MenuCategory[] = [
  {
    "id": "hot",
    "name": {
      "en": "Hot Drinks",
      "ar": "المشروبات الساخنة"
    },
    "items": [
      {
        "id": "hot-0",
        "name": {
          "en": "Tea Nathr Mukhadir",
          "ar": "شاي نثر مخدر"
        },
        "description": {
          "en": "Traditionally prepared rich tea",
          "ar": "شاي غني يُحضّر بالطريقة التقليدية"
        },
        "price": 10
      },
      {
        "id": "hot-1",
        "name": {
          "en": "Tea Nathir Mudakhan",
          "ar": "شاي نثر مدخن"
        },
        "description": {
          "en": "Specially prepared tea",
          "ar": "شاي يُحضّر بطريقة خاصة"
        },
        "price": 10
      },
      {
        "id": "hot-2",
        "name": {
          "en": "Karak",
          "ar": "كرك"
        },
        "description": {
          "en": "Hot tea with milk, saffron and cardamom",
          "ar": "شاي ساخن بالحليب والزعفران والهيل"
        },
        "price": 10,
        "calories": 30
      },
      {
        "id": "hot-3",
        "name": {
          "en": "Taif Tea",
          "ar": "شاي الطائف"
        },
        "description": {
          "en": "Warm drink rich in herbs and flavors",
          "ar": "مشروب دافئ غني بالأعشاب والنكهات"
        },
        "price": 10
      }
    ]
  },
  {
    "id": "cold",
    "name": {
      "en": "Cold Drinks",
      "ar": "المشروبات الباردة"
    },
    "items": [
      {
        "id": "cold-0",
        "name": {
          "en": "Hibiscus",
          "ar": "كركديه"
        },
        "description": {
          "en": "Hibiscus flower flavored iced tea drink",
          "ar": "مشروب شاي مثلج بنكهة زهور الكركديه"
        },
        "price": 20,
        "calories": 120
      },
      {
        "id": "cold-1",
        "name": {
          "en": "Matcha Latte",
          "ar": "ماتشا لاتيه"
        },
        "description": {
          "en": "Premium matcha blended with milk, offering a creamy texture and a perfectly balanced flavor.",
          "ar": "ماتشا فاخرة ممزوجة بالحليب بقوام كريمي ونكهة متوازنة"
        },
        "price": 24,
        "calories": 150
      }
    ]
  },
  {
    "id": "coffee",
    "name": {
      "en": "Coffee",
      "ar": "القهوة"
    },
    "items": [
      {
        "id": "coffee-0",
        "name": {
          "en": "V60 (Hot)",
          "ar": "V60 ساخن"
        },
        "description": {
          "en": "Black coffee prepared by distillation method",
          "ar": "قهوة سوداء تُحضّر بطريقة التقطير"
        },
        "price": 16,
        "calories": 10
      },
      {
        "id": "coffee-1",
        "name": {
          "en": "V60 (Cold)",
          "ar": "V60 بارد"
        },
        "description": {
          "en": "Black coffee prepared by distillation method",
          "ar": "قهوة سوداء تُحضّر بطريقة التقطير"
        },
        "price": 17,
        "calories": 10
      }
    ]
  },
  {
    "id": "modawar",
    "name": {
      "en": "Modawar",
      "ar": "مدور"
    },
    "items": [
      {
        "id": "modawar-0",
        "name": {
          "en": "Shakshuka",
          "ar": "شكشوكة"
        },
        "description": {
          "en": "Eggs cooked with some delicious vegetables",
          "ar": "بيض مطهو مع خضروات لذيذة"
        },
        "price": 13,
        "calories": 50
      },
      {
        "id": "modawar-1",
        "name": {
          "en": "Mexican Chicken",
          "ar": "دجاج مكسيكي"
        },
        "description": {
          "en": "Spicy and delicious Mexican chicken",
          "ar": "دجاج مكسيكي حار ولذيذ"
        },
        "price": 15,
        "calories": 50
      }
    ]
  },
  {
    "id": "pies",
    "name": {
      "en": "Pies",
      "ar": "الفطائر"
    },
    "items": [
      {
        "id": "pies-0",
        "name": {
          "en": "Labneh",
          "ar": "لبنة"
        },
        "description": {
          "en": "Fresh labneh",
          "ar": "لبنة طازجة"
        },
        "price": 14,
        "calories": 100
      },
      {
        "id": "pies-1",
        "name": {
          "en": "Liquid Cheese",
          "ar": "جبن سائل"
        },
        "description": {
          "en": "Rich and soft liquid cheese",
          "ar": "جبن سائل غني وناعم"
        },
        "price": 14,
        "calories": 50
      },
      {
        "id": "pies-2",
        "name": {
          "en": "Halloumi",
          "ar": "حلوم"
        },
        "description": {
          "en": "Grilled halloumi cheese, delicious and slightly salty.",
          "ar": "جبن حلوم مشوي لذيذ ومالح قليلًا"
        },
        "price": 15,
        "calories": 40
      },
      {
        "id": "pies-3",
        "name": {
          "en": "Grilled Eggs",
          "ar": "بيض مشوي"
        },
        "description": {
          "en": "Grilled eggs, fresh and tasty",
          "ar": "بيض مشوي طازج ولذيذ"
        },
        "price": 13,
        "calories": 30
      },
      {
        "id": "pies-4",
        "name": {
          "en": "Spinach",
          "ar": "سبانخ"
        },
        "description": {
          "en": "Fresh and tender spinach leaves",
          "ar": "أوراق سبانخ طازجة وطرية"
        },
        "price": 13,
        "calories": 520
      },
      {
        "id": "pies-5",
        "name": {
          "en": "Akkawi",
          "ar": "عكاوي"
        },
        "description": {
          "en": "Rich fresh cheese, flavorful and distinctive",
          "ar": "جبن طازج غني بنكهة مميزة"
        },
        "price": 13,
        "calories": 340
      },
      {
        "id": "pies-6",
        "name": {
          "en": "Qashqawan",
          "ar": "قشقوان"
        },
        "description": {
          "en": "Qashqawan, fresh and crunchy",
          "ar": "قشقوان طازج ومقرمش"
        },
        "price": 13,
        "calories": 357
      },
      {
        "id": "pies-7",
        "name": {
          "en": "Zaatar",
          "ar": "زعتر"
        },
        "description": {
          "en": "Traditional zaatar, delicious with rich flavors",
          "ar": "زعتر تقليدي لذيذ بنكهات غنية"
        },
        "price": 13,
        "calories": 430
      }
    ]
  },
  {
    "id": "pizza",
    "name": {
      "en": "Pizza",
      "ar": "البيتزا"
    },
    "items": [
      {
        "id": "pizza-0",
        "name": {
          "en": "Margherita Pizza",
          "ar": "بيتزا مارغريتا"
        },
        "description": {
          "en": "Fresh pizza bursting with delicious flavors",
          "ar": "بيتزا طازجة غنية بالنكهات اللذيذة"
        },
        "price": 16,
        "calories": 300
      },
      {
        "id": "pizza-1",
        "name": {
          "en": "Pesto Pizza",
          "ar": "بيتزا بيستو"
        },
        "description": {
          "en": "Fresh pizza bursting with delicious flavors",
          "ar": "بيتزا طازجة غنية بالنكهات اللذيذة"
        },
        "price": 17,
        "calories": 320
      },
      {
        "id": "pizza-2",
        "name": {
          "en": "Pizza Nathr",
          "ar": "بيتزا نثر"
        },
        "description": {
          "en": "Fresh pizza bursting with delicious flavors",
          "ar": "بيتزا طازجة غنية بالنكهات اللذيذة"
        },
        "price": 19,
        "calories": 360
      },
      {
        "id": "pizza-3",
        "name": {
          "en": "Musakhan Pizza",
          "ar": "بيتزا مسخن"
        },
        "description": {
          "en": "Fresh pizza bursting with delicious flavors",
          "ar": "بيتزا طازجة غنية بالنكهات اللذيذة"
        },
        "price": 22,
        "calories": 371
      }
    ]
  },
  {
    "id": "bakery",
    "name": {
      "en": "Bakery",
      "ar": "المخبوزات"
    },
    "items": [
      {
        "id": "bakery-0",
        "name": {
          "en": "Samosa (Mixed Cheese)",
          "ar": "سمبوسة جبن مشكل"
        },
        "description": {
          "en": "5 pcs of cheese samosa",
          "ar": "٥ قطع سمبوسة جبن"
        },
        "price": 12,
        "calories": 50
      },
      {
        "id": "bakery-1",
        "name": {
          "en": "Musakhan Rolls",
          "ar": "رولات مسخن"
        },
        "description": {
          "en": "6 pcs of musakhan rolls",
          "ar": "٦ قطع رولات مسخن"
        },
        "price": 15,
        "calories": 100
      }
    ]
  },
  {
    "id": "chapati",
    "name": {
      "en": "Chapati",
      "ar": "الشباتي"
    },
    "items": [
      {
        "id": "chapati-0",
        "name": {
          "en": "Chapati",
          "ar": "شباتي"
        },
        "description": {
          "en": "Freshly made chapati, baked to a light golden finish with a soft, tender texture, perfect with your favorite fillings.",
          "ar": "شباتي طازج مخبوز بلون ذهبي خفيف وقوام طري، مثالي مع حشواتك المفضلة"
        },
        "price": 6.5,
        "calories": 100
      }
    ]
  },
  {
    "id": "box",
    "name": {
      "en": "Pastry Box",
      "ar": "بوكس المعجنات"
    },
    "items": [
      {
        "id": "box-0",
        "name": {
          "en": "Pastry Box",
          "ar": "بوكس المعجنات"
        },
        "description": {
          "en": "A selection box of freshly baked pastries with a variety of delicious fillings and a golden, flaky crust, perfect for sharing and every taste",
          "ar": "بوكس معجنات طازجة بحشوات متنوعة وقشرة ذهبية مقرمشة، مثالي للمشاركة ولكل الأذواق"
        },
        "price": 53,
        "calories": 200
      }
    ]
  },
  {
    "id": "nuts",
    "name": {
      "en": "Nuts",
      "ar": "المكسرات"
    },
    "items": [
      {
        "id": "nuts-0",
        "name": {
          "en": "Nuts",
          "ar": "مكسرات"
        },
        "description": {
          "en": "A variety of mixed nuts",
          "ar": "تشكيلة من المكسرات المشكلة"
        },
        "price": 10,
        "calories": 100
      }
    ]
  }
];
