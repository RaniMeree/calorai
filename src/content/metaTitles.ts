import type { Locale } from '@/i18n/config';

// Browser/search titles for pages whose menu name ("Features", "Download") says nothing to a searcher.
// The menu and headings keep using the dictionaries. " | CalorAI" is added by the layout.
type Titles = { features: string; 'how-it-works': string; download: string };

export const metaTitles: Record<Locale, Titles> = {
  en: { features: 'AI calorie counter features: photo, coach, meals', 'how-it-works': 'How to count calories from a photo', download: 'AI calorie counter app for Android and iPhone' },
  ar: { features: 'مزايا تطبيق حساب السعرات الحرارية بالذكاء الاصطناعي', 'how-it-works': 'طريقة حساب السعرات الحرارية من الصورة', download: 'تحميل تطبيق حساب السعرات الحرارية للأندرويد والآيفون' },
  da: { features: 'AI-kalorietæller: foto, coach og madplan', 'how-it-works': 'Sådan tæller du kalorier med et foto', download: 'Kalorietæller-app til Android og iPhone' },
  de: { features: 'KI-Kalorienzähler: Foto-Scan, Coach und Essensplan', 'how-it-works': "Kalorien per Foto zählen: so funktioniert's", download: 'Kalorienzähler-App für Android und iPhone' },
  el: { features: 'Μετρητής θερμίδων με AI: όλες οι λειτουργίες', 'how-it-works': 'Πώς να μετράς θερμίδες από φωτογραφία', download: 'Εφαρμογή μέτρησης θερμίδων για Android και iPhone' },
  es: { features: 'Contador de calorías con IA: todas las funciones', 'how-it-works': 'Cómo contar calorías con una foto', download: 'App para contar calorías en Android y iPhone' },
  fa: { features: 'امکانات کالری‌شمار هوش مصنوعی', 'how-it-works': 'چطور کالری غذا را از روی عکس حساب کنیم', download: 'دانلود برنامه کالری‌شمار برای اندروید و آیفون' },
  fi: { features: 'Tekoälykalorilaskurin ominaisuudet', 'how-it-works': 'Näin lasket kalorit valokuvasta', download: 'Kalorilaskuri-sovellus Androidille ja iPhonelle' },
  fr: { features: 'Compteur de calories IA : toutes les fonctionnalités', 'how-it-works': 'Comment compter les calories avec une photo', download: 'Appli compteur de calories pour Android et iPhone' },
  hi: { features: 'AI कैलोरी काउंटर के फ़ीचर्स', 'how-it-works': 'फ़ोटो से कैलोरी कैसे गिनें', download: 'Android और iPhone के लिए कैलोरी काउंटर ऐप' },
  it: { features: 'Contacalorie con IA: tutte le funzioni', 'how-it-works': 'Come contare le calorie con una foto', download: 'App contacalorie per Android e iPhone' },
  ja: { features: 'AIカロリー計算アプリの機能', 'how-it-works': '写真でカロリーを計算する方法', download: 'カロリー計算アプリ（Android・iPhone）' },
  ku: { features: 'Hejmarkerê kaloriyan bi AI: hemû taybetmendî', 'how-it-works': 'Çawa bi wêneyekî kalorî tên hejmartin', download: 'Hejmarkerê kaloriyan ji bo Android û iPhone' },
  nl: { features: 'AI-calorieënteller: alle functies', 'how-it-works': 'Calorieën tellen met een foto: zo werkt het', download: 'Calorieënteller-app voor Android en iPhone' },
  pt: { features: 'Contador de calorias com IA: todos os recursos', 'how-it-works': 'Como contar calorias com uma foto', download: 'App para contar calorias no Android e iPhone' },
  ru: { features: 'Счётчик калорий с ИИ: все возможности', 'how-it-works': 'Как посчитать калории по фото', download: 'Счётчик калорий для Android и iPhone' },
  sv: { features: 'AI-kaloriräknare: alla funktioner', 'how-it-works': 'Räkna kalorier med en bild: så fungerar det', download: 'Kaloriräknare för Android och iPhone' },
  tr: { features: 'Yapay zekâ kalori sayacı: tüm özellikler', 'how-it-works': 'Fotoğraftan kalori nasıl hesaplanır?', download: 'Android ve iPhone için kalori sayacı uygulaması' },
};
