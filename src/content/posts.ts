import type { Locale } from '@/i18n/config';

// Blog articles, English unless a post sets `lang`. Built from the CalorAI tip posts in "new campaign/14-tip-posts".
// Body format: blocks separated by a blank line. "## " = heading, "- " lines = list,
// "{graphic}" = the post's tip graphic, "| a | b |" lines = table, anything else = paragraph. **bold** is supported.

export type Post = {
  slug: string;
  lang?: Locale;    // language the article is written in; English when missing
  title: string;
  description: string;
  category: 'Tips' | 'Same calories' | 'Comparisons' | 'مقارنات';
  cover: string;    // public/blog/<cover>.webp
  graphic: string;  // public/blog/<graphic>.webp (the social tip image)
  minutes: number;
  date: string;
  sources: string[];
  body: string;
};

const date = '2026-10-13';
const featureDate = '2026-11-08';

export const posts: Post[] = [
  {
    slug: 'best-ai-calorie-counter-apps',
    title: 'The best AI calorie counter apps in 2026: 6 apps compared',
    description: 'CalorAI, Cal AI, MyFitnessPal, SnapCalorie, MacroFactor and Cronometer compared: photo logging, free plans, prices and languages.',
    category: 'Comparisons', cover: 'best-ai-calorie-apps', graphic: 'best-ai-calorie-apps', minutes: 6, date: '2026-10-19',
    sources: [
      'Official websites and App Store / Google Play listings of each app, checked October 2026.',
      'US prices; they vary by country and change often. Check the store before you subscribe.',
      'Disclosure: this article is published by the team behind CalorAI.',
    ],
    body: `AI calorie counters let you log a meal by taking a photo instead of searching a food database. They save a lot of time, but they are not all the same: some are free, some lock the photo feature behind a subscription, and only a few work well outside English.

We make CalorAI, so we are not neutral. We tried to keep this comparison fair and factual, and we list what each app does best.

## Quick comparison
| App | How you log | Free version | Price (US) | Languages | Best for |
|---|---|---|---|---|---|
| **CalorAI** | Photo, gallery, text, voice | Free to download and start | Pro $9.49/month or $37.99/year | 18, incl. Arabic, Farsi, Kurdish | Non-English users, all-in-one app |
| **Cal AI** | Photo, barcode, text | Scan results need a subscription (3-day trial) | Varies, about $30–70/year | 15 | Fast photo logging, iPhone depth sensor |
| **MyFitnessPal** | Search, barcode*, Meal Scan*, voice* | Yes, basic logging with ads | Premium $19.99/month or $79.99/year | 20, no Arabic or Hindi | Huge food database (*Premium) |
| **SnapCalorie** | Photo, voice | Yes, core features free | Premium $19.99/month or $149/year | English | Free photo logging |
| **MacroFactor** | Photo, text, speech, barcode | Free trial, then paid | Subscription | English, German, Japanese | Adaptive targets for serious trackers |
| **Cronometer** | Search, barcode | Yes, detailed free plan | Gold is paid | Not stated | Vitamins and minerals in detail |

## CalorAI
Take a photo, pick one from your gallery, type what you ate or say it out loud, and CalorAI estimates calories, protein, carbs and fat. It also sets daily targets, turns a goal weight into a weekly plan, logs workouts from over 100 exercises, and includes an AI nutrition coach, a meal planner and health warnings for 20+ conditions.

- **Strengths:** 18 languages including right-to-left Arabic and Farsi, plus Kurdish; four ways to log; lower price than most.
- **Limits:** no barcode scanner; smaller community than the big apps.

## Cal AI
One of the best-known photo calorie apps, with a very high App Store rating. MyFitnessPal announced in March 2026 that it had bought Cal AI; it remains a separate app. It uses the iPhone depth sensor to estimate portion size and supports barcode scanning.

- **Strengths:** fast and polished; barcode scanning; syncs with Apple Health and Google Fit.
- **Limits:** the App Store listing says food scan results require a subscription.

## MyFitnessPal
The classic calorie counter with the largest food database. Meal Scan (photo), barcode scanning and voice logging are Premium features.

- **Strengths:** database size; huge community; many integrations.
- **Limits:** the free version has ads; photo logging needs Premium.

## SnapCalorie
A photo-first app that keeps its core features free and uses depth data to estimate portions.

- **Strengths:** free photo logging; voice logging.
- **Limits:** fewer extras such as meal planning or detailed coaching.

## MacroFactor
It adapts your calorie target based on your weight trend. You can log by AI photo, description, speech, barcode or nutrition label.

- **Strengths:** smart, adaptive targets.
- **Limits:** paid after the trial, with no free tier; three languages.

## Cronometer
Known for accurate, verified nutrition data and detailed vitamin and mineral tracking.

- **Strengths:** micronutrient detail on the free plan.
- **Limits:** built for careful logging rather than quick photos.

## How to choose
- You want photo logging in your own language (Arabic, Farsi, Turkish, Hindi and more): **CalorAI**.
- You use an iPhone and want barcode plus photo in one polished app: **Cal AI**.
- You want the biggest food database: **MyFitnessPal**.
- You want free photo logging and little else: **SnapCalorie**.
- You weigh yourself daily and want smart, adaptive targets: **MacroFactor**.
- You care most about vitamins and minerals: **Cronometer**.

## A note on accuracy
Every AI calorie counter gives an estimate. Simple meals are easier to recognise than mixed dishes, sauces and oils. Pick an app that lets you correct the portion before you save, and the numbers will be close enough to guide your choices.`,
  },
  {
    slug: 'cal-ai-alternatives',
    title: 'Cal AI alternatives in 2026: 8 apps compared by language and free use',
    description: 'Eight Cal AI alternatives compared: which offer free photo logging, how many languages each supports and who each one suits. Checked December 24, 2026.',
    category: 'Comparisons', cover: 'cal-ai-alternatives', graphic: 'cal-ai-alternatives', minutes: 5, date: '2026-12-24',
    sources: [
      'App Store listings and their language lists, plus Google Play listings and calfix.app, checked December 24, 2026. Android apps can support other languages.',
      'We did not test the accuracy of the other apps. Features and plans are what each company states, and they change often.',
      'Disclosure: this article is published by the team behind CalorAI.',
    ],
    body: `**Short answer:** for logging in your own language by photo, text or voice, try **CalorAI** (18 languages). For photo scans advertised as free and unlimited, look at **CalFix**. For a free food database with a barcode scanner, look at **FatSecret**. For adaptive targets, look at **MacroFactor**, which is paid.

We make CalorAI, so we are not neutral. For that reason this page also says where another app is the better choice.

## Why people look for an alternative
Cal AI is fast and popular, with a 4.8 rating from about 381,000 US App Store ratings. Its own listing says that food scan results require a subscription. It supports 15 languages, so Turkish, Farsi, Swedish and Greek, for example, are not on its list.

## Quick comparison
| App | Photo logging | Barcode | Free use | Languages |
|---|---|---|---|---|
| **CalorAI** | Yes | No | Free to download and start, Pro is optional | 18, incl. Arabic, Farsi, Kurdish |
| **CalFix** | Yes | Yes | Unlimited scans advertised as free; premium removes ads | 19, incl. Arabic, Hindi |
| **FatSecret** | Yes, image recognition | Yes | Free, Premium is optional | 23, incl. Arabic |
| **Food AI** | Yes | Yes | Free with ads, optional subscription | 29, incl. Arabic, Hebrew |
| **SnapCalorie** | Yes, uses depth sensors | Label scanner | Free download, in-app purchases | English |
| **Lifesum** | Yes | Yes | Limited features | 14 |
| **MyFitnessPal** | Yes, Premium | Yes, Premium | Basic logging with ads | 19 listed, no Arabic |
| **MacroFactor** | Yes | Yes | Trial only, no free tier | English, German, Japanese |

## Best for logging in your own language: CalorAI
Take a photo, pick one from your gallery, type the meal or say it. CalorAI estimates calories, protein, carbs and fat, and you can change the portion before saving. Arabic and Farsi use a full right-to-left layout, and the app also has Kurdish, Danish, Finnish, Greek, Swedish and Turkish.

- **Pick it for:** your language, four ways to log, and food, workouts and weight in one app.
- **Skip it if:** you mostly eat packaged food, because there is no barcode scanner.

CalorAI is made by Intellivation AB in Sweden, at calor-ai.com. It is not related to Cal AI, and several other apps use a similar name.

## Best for free photo scans: CalFix
CalFix advertises unlimited AI scans, barcode lookup and meal plans for free. Its App Store listing says optional premium plans remove ads and unlock advanced reports.

## Best free food database: FatSecret
FatSecret is a long-running calorie counter with a barcode scanner, a food diary and image recognition. Premium adds extras. It suits you if you prefer searching for a food over photographing it.

## Best for portion measuring: SnapCalorie
SnapCalorie uses computer vision and phone depth sensors to measure portions, and accepts voice notes. Its App Store page lists English only.

## Best for adaptive targets: MacroFactor
MacroFactor adjusts your targets as your weight changes, and logs by AI photo, description, speech, barcode or label. It states plainly that there is no free tier after the trial.

## Is MyFitnessPal an alternative to Cal AI?
Partly. MyFitnessPal announced in March 2026 that it had bought Cal AI, so both now have the same owner. MyFitnessPal is still a separate app with more than 20.5 million foods, and its meal scan, barcode scan and voice logging are Premium features.

## How to choose in one day
- Pick two apps and log the same three meals in both.
- Include one home-cooked dish, not only a banana.
- Check how many taps it takes to correct a wrong portion.
- Read what needs a subscription before you start a trial.

## Are photo calorie counters accurate?
They give estimates. A photo cannot show the oil in the pan or the exact weight of the meat. Correct the portion, add the oil or sauce when you know it, and judge your progress over weeks instead of single meals.`,
  },
  {
    slug: 'calorai-vs-cal-ai',
    title: 'CalorAI vs Cal AI: which AI calorie counter is right for you?',
    description: 'Two AI calorie counters with similar names. How they compare on logging, free use, price, languages and features.',
    category: 'Comparisons', cover: 'calorai-vs-cal-ai', graphic: 'calorai-vs-cal-ai', minutes: 4, date: '2026-10-19',
    sources: [
      'CalorAI and Cal AI listings on the App Store and Google Play, and calai.app, checked October 2026.',
      'US prices; they vary by country and change often.',
      'Disclosure: this article is published by the team behind CalorAI.',
    ],
    body: `CalorAI and Cal AI have similar names and the same basic idea: take a photo of your meal and get the calories. They are separate apps from different companies. CalorAI is made by Intellivation AB in Sweden; Cal AI is made by Viral Development LLC and has belonged to MyFitnessPal since a deal announced in March 2026.

We make CalorAI, so here are the facts side by side, including where Cal AI is stronger.

## Side by side
| | CalorAI | Cal AI |
|---|---|---|
| Photo logging | Yes, camera or gallery | Yes |
| Type what you ate | Yes | Yes |
| Voice logging | Yes | Not mentioned |
| Barcode scanner | No | Yes |
| Free use | Free to download and start | Scan results need a subscription (3-day trial) |
| Price (US) | $9.49/month or $37.99/year | Varies, about $30–70/year |
| Languages | 18, incl. Arabic, Farsi, Kurdish, Turkish, Hindi | 15, incl. Arabic, Hindi, Russian |
| Workouts | 100+ exercises logged in the app, added to your daily target | Syncs with Apple Health and Google Fit |
| Weight goal plan | Yes, weekly pace and milestones | Weight tracking |
| AI nutrition coach (chat) | Yes | Not mentioned |
| Platforms | Android, iPhone, iPad | Android, iPhone |
| Company | Intellivation AB, Sweden | Viral Development LLC, USA (owned by MyFitnessPal) |

## Where Cal AI is stronger
- **Barcode scanning** for packaged food.
- **Portion estimates with the iPhone depth sensor.**
- **A much larger user base** and a very high App Store rating.

## Where CalorAI is stronger
- **More languages**, with full right-to-left support for Arabic and Farsi, plus Kurdish, Danish, Finnish, Greek, Swedish and Turkish.
- **Voice logging:** just say "grilled chicken with rice, 200 grams".
- **Workouts inside the app:** pick from 100+ exercises and the burned calories are added to your day.
- **AI nutrition coach, meal planner and health warnings** for 20+ conditions.
- **Lower yearly price**, and you can start without a subscription.

## Which one should you pick?
If you mostly eat packaged food and want barcode scanning on an iPhone, Cal AI is a strong choice. If you want to log in your own language, by voice or photo, and track workouts and goals in one place, try CalorAI. Both are free to download, so the easiest way to decide is to log a day of meals in each.`,
  },
  {
    slug: 'calorai-vs-myfitnesspal',
    title: 'CalorAI vs MyFitnessPal: photo-first or database-first?',
    description: 'MyFitnessPal has the biggest food database; CalorAI logs a meal from one photo, text or voice in 18 languages. How they compare on features, price and languages.',
    category: 'Comparisons', cover: 'calorai-vs-myfitnesspal', graphic: 'calorai-vs-myfitnesspal', minutes: 4, date: '2026-10-19',
    sources: [
      'MyFitnessPal and CalorAI listings on the App Store and Google Play, checked October 2026.',
      'US prices; they vary by country, with frequent discounts. Check the store before you subscribe.',
      'Disclosure: this article is published by the team behind CalorAI.',
    ],
    body: `MyFitnessPal is the best-known calorie counter in the world, with a food database of more than 20 million items. CalorAI is a newer app built around AI: you take a photo of your plate, type what you ate or say it, and it estimates the calories and macros.

They solve the same problem in different ways. We make CalorAI, so here is an honest side-by-side.

## Side by side
| | CalorAI | MyFitnessPal |
|---|---|---|
| Main way to log | Photo, typed description, voice | Search the food database |
| Photo logging (AI) | Yes | Meal Scan, Premium only |
| Voice logging | Yes | Premium only |
| Barcode scanner | No | Premium only |
| Food database | AI estimate per meal | 20.5 million+ foods |
| Free version | Free to download and start | Basic logging with ads |
| Paid plan (US) | Pro $9.49/month or $37.99/year | Premium $19.99/month or $79.99/year |
| Meal planner | Yes, AI meal planner | Premium+ |
| Workouts | 100+ exercises, burned calories added to your day | Exercise logging and many device integrations |
| AI nutrition coach | Yes, chat | Not included |
| Languages | 18, incl. Arabic, Farsi, Kurdish, Hindi, Greek | 20, no Arabic, Farsi, Hindi or Greek |
| Rating (App Store, US) | Smaller, newer app | 4.7 from 2.4 million ratings |

## Where MyFitnessPal is stronger
- **The food database.** If you like to pick the exact product or brand, nothing beats 20 million items.
- **Barcode scanning** for packaged food (Premium).
- **Community and integrations:** years of history, recipes and connections to many fitness devices.

## Where CalorAI is stronger
- **Speed.** One photo instead of searching and adding every ingredient.
- **AI features included in Pro:** photo, voice, AI coach and meal planner, at about half the price of MyFitnessPal Premium.
- **Languages.** Full Arabic and Farsi with right-to-left layout, plus Kurdish, Hindi and Greek, which MyFitnessPal does not offer.
- **Workouts that change your target:** log a run and the burned calories are added to what you can eat today.

## Which one should you pick?
Choose MyFitnessPal if you want to weigh food and log exact products from a huge database. Choose CalorAI if you want logging to take seconds, in your own language, with an AI coach that knows your day. Many people who quit MyFitnessPal because logging took too long find photo logging easier to keep up.`,
  },
  {
    slug: 'calorai-vs-snapcalorie',
    title: 'CalorAI vs SnapCalorie: two photo calorie counters compared',
    description: 'Both apps count calories from a photo of your meal. How CalorAI and SnapCalorie differ on price, languages, voice logging and extra features.',
    category: 'Comparisons', cover: 'calorai-vs-snapcalorie', graphic: 'calorai-vs-snapcalorie', minutes: 4, date: '2026-10-19',
    sources: [
      'SnapCalorie website and App Store listing, CalorAI store listings, checked October 2026.',
      'US prices; they vary by country, with frequent discounts.',
      'Disclosure: this article is published by the team behind CalorAI.',
    ],
    body: `CalorAI and SnapCalorie are both photo-first calorie counters: point your camera at a meal and the AI estimates calories, protein, carbs and fat. They are made by different companies, SnapCalorie by Perception Labs in the US and CalorAI by Intellivation AB in Sweden.

We make CalorAI, so here are the facts side by side, including where SnapCalorie is stronger.

## Side by side
| | CalorAI | SnapCalorie |
|---|---|---|
| Photo logging | Yes, camera or gallery | Yes |
| Voice logging | Yes | Yes |
| Type what you ate | Yes | Yes |
| Portion size | AI estimate, adjustable before saving | Uses the depth sensor (LiDAR) on iPhone Pro |
| Nutrition label scanning | No | Yes |
| Free version | Free to download and start | Core features free |
| Paid plan (US) | Pro $9.49/month or $37.99/year | Premium $19.99/month or $149/year |
| Languages | 18, incl. Arabic, Farsi, Kurdish, Turkish, Hindi | English |
| Workouts | 100+ exercises, added to your daily target | Not a focus |
| Weight goal plan | Yes, weekly pace and milestones | Calorie and macro goals |
| AI meal planner | Yes | Not mentioned |
| Health warnings | 20+ conditions | Not mentioned |
| Platforms | Android, iPhone, iPad | Android, iPhone |

## Where SnapCalorie is stronger
- **Portion size on iPhone Pro:** the depth sensor measures the volume of food on the plate.
- **Nutrition label scanning** for packaged food.
- **A generous free tier** for core photo logging.

## Where CalorAI is stronger
- **Your language:** 18 languages, with full right-to-left support for Arabic and Farsi, plus Kurdish and Turkish. SnapCalorie is in English only.
- **Price:** Pro costs about a quarter of SnapCalorie Premium per year.
- **More than logging:** workouts that raise your daily target, a weight goal plan with milestones, an AI coach, a meal planner and health warnings.
- **Works the same on any phone,** without needing a depth sensor.

## Which one should you pick?
If you use an iPhone Pro, read English and mainly want very fast photo logging, SnapCalorie is a good choice. If you want the app in your own language, at a lower price, with workouts, goals and coaching in the same place, try CalorAI. Both are free to download, so log one day of meals in each and keep the one that feels easier.`,
  },
  {
    slug: 'sleep-and-weight-loss',
    title: 'Sleep is part of your diet: why rest matters for fat loss',
    description: 'Dieters who slept 5.5 hours instead of 8.5 lost 55% less fat on the same calories. Here is why sleep matters and how to get more of it.',
    category: 'Tips', cover: 'sleep', graphic: 'tip-04-sleep', minutes: 4, date,
    sources: ['Nedeltcheva AV et al. Insufficient sleep undermines dietary efforts to reduce adiposity. Annals of Internal Medicine, 2010.'],
    body: `Most people think weight loss is only about food and exercise. But the hours you spend asleep may matter just as much.

## What the research found
In a well-known study, adults followed the same reduced-calorie diet twice: once while sleeping 8.5 hours a night and once while sleeping 5.5 hours. They lost a similar amount of weight, but with short sleep, **55% less of that weight came from fat**. More of it came from muscle and other lean tissue instead.

{graphic}

## Why short sleep works against you
- You feel hungrier. Short sleep shifts the hormones that control appetite, so cravings go up.
- You reach for quick energy. Tired brains prefer sugary and fatty snacks.
- You move less. Low energy means fewer steps and weaker workouts.
- Late nights mean more time to eat.

## How to sleep better tonight
- Aim for 7–9 hours, at roughly the same time every day.
- Stop eating 2–3 hours before bed.
- Keep caffeine to the morning.
- Dim screens and lights in the last hour.
- Keep your bedroom cool, dark and quiet.

## The takeaway
If you are eating well but progress is slow, look at your sleep before cutting more calories. Better rest makes every other healthy habit easier.`,
  },
  {
    slug: 'protein-breakfast',
    title: 'Start your day with protein: an easy breakfast upgrade',
    description: 'Two eggs and a Greek yogurt get you past 25 g of protein before lunch. Here is why a protein breakfast helps and simple ideas to try.',
    category: 'Tips', cover: 'egg', graphic: 'tip-01-protein-breakfast', minutes: 3, date,
    sources: ['USDA FoodData Central.'],
    body: `Many breakfasts are mostly carbs: toast, cereal, pastries, juice. They taste good, but you are often hungry again by mid-morning. Adding protein is one of the simplest ways to fix that.

{graphic}

## Why protein in the morning helps
- Protein keeps you full for longer, so you snack less before lunch.
- It helps you keep muscle while losing weight.
- It makes your daily protein goal much easier to reach.

## How much is in a good protein breakfast?
One large egg has about **6 g of protein**. Two eggs plus a pot of Greek yogurt get you past **25 g** before lunch.

## Easy ideas
- Scrambled eggs on wholegrain toast
- Greek yogurt with berries and a handful of nuts
- Cottage cheese with fruit
- An omelette with vegetables and a little cheese
- Overnight oats made with milk and a scoop of yogurt

## Track it in seconds
Snap your breakfast with CalorAI and see the protein right away. The app shows how much is left for the rest of the day.`,
  },
  {
    slug: 'same-calories-pizza-vs-full-day',
    title: 'Same 2,000 calories: one pizza or a full day of meals?',
    description: 'A large pizza can have as many calories as a full day of balanced meals. See how the same number can look very different.',
    category: 'Same calories', cover: 'pizza', graphic: 'same-calories-1-pizza-vs-day', minutes: 4, date,
    sources: ['USDA FoodData Central. Values are approximate; your needs depend on age, size and activity.'],
    body: `Calories are a useful number, but they don't tell the whole story. Two choices with the same calories can leave you feeling completely different.

{graphic}

## Option 1: one large pizza (about 2,000 kcal)
A whole large pizza is easy to finish in one sitting. It is low in protein and fibre and high in salt and saturated fat. You will probably feel hungry again a few hours later.

## Option 2: a full day of meals (about 2,000 kcal)
- Breakfast: eggs on toast, about 420 kcal
- Lunch: chicken rice bowl, about 620 kcal, plus a 210 kcal snack
- Dinner: salmon with vegetables, about 740 kcal

That is three meals and a snack, with protein, vegetables and fibre spread over the day.

## Why this matters
Protein and fibre keep you full. Spreading food across the day keeps your energy steady. When you know what your meals cost in calories, you can still enjoy pizza, just as part of a day you planned for.

## See it for yourself
Snap your meals with CalorAI and you will quickly learn which foods give you the most for your calories.`,
  },
  {
    slug: 'water-before-meals',
    title: 'Drink a glass of water before meals',
    description: 'In a 12-week study, adults who drank 500 ml of water before each meal lost about 2 kg more. A simple habit worth trying.',
    category: 'Tips', cover: 'water', graphic: 'tip-05-water-before-meals', minutes: 3, date,
    sources: ['Dennis EA et al. Water consumption increases weight loss during a hypocaloric diet intervention in middle-aged and older adults. Obesity, 2010.'],
    body: `Some of the best habits are also the simplest. Drinking water before you eat is one of them.

{graphic}

## What the study showed
Adults on a reduced-calorie diet were split into two groups. One group drank **500 ml of water before each main meal**. After 12 weeks, they had lost **about 2 kg more** than the group that didn't.

## Why it may work
- Water takes up space in your stomach, so you may eat a little less.
- Thirst is easy to mistake for hunger.
- Choosing water instead of a sugary drink saves calories too.

## How to make it a habit
- Keep a bottle on your desk or in your bag.
- Drink a glass while you wait for food to cook or arrive.
- Add lemon, cucumber or mint if plain water feels boring.

Note: if you have a heart or kidney condition, ask your doctor how much fluid is right for you.`,
  },
  {
    slug: 'single-patty-smart-swap',
    title: 'Smart swap: pick a single patty and save 200–300 calories',
    description: 'Choosing a single burger instead of a double can save 200–300 calories with the same taste. Small swaps add up.',
    category: 'Tips', cover: 'burger', graphic: 'tip-02-single-patty', minutes: 3, date,
    sources: ['USDA FoodData Central.'],
    body: `You don't need to give up burgers to lose weight. A few smart swaps can make a big difference.

{graphic}

## The single-patty swap
A second beef patty with cheese often adds **200–300 calories**. Choosing a single gives you the same flavour for a much smaller number.

## More easy fast-food swaps
- Small fries instead of large, or share them.
- Water, sparkling water or a zero-sugar drink instead of a regular soda.
- Skip the extra sauce or ask for it on the side.
- Grilled instead of crispy chicken.
- Add a side salad to fill up.

## Why small swaps work
One swap might save 250 calories. Do that three times a week and it adds up to about 750 calories a week, without feeling like a diet.

## Know before you order
Not sure what fits your day? Snap your meal with CalorAI, or ask the AI coach what to order before you go.`,
  },
  {
    slug: 'same-calories-milkshake-vs-lunch',
    title: '800 calories: one milkshake or a full lunch and dessert?',
    description: 'A large milkshake can have as many calories as a full lunch plus dessert. Here is what 800 calories can look like.',
    category: 'Same calories', cover: 'milkshake', graphic: 'same-calories-2-milkshake-vs-lunch', minutes: 3, date,
    sources: ['USDA FoodData Central. Values are approximate.'],
    body: `Drinks are one of the easiest places for calories to hide. A large milkshake can match a full meal.

{graphic}

## Option 1: one large milkshake (about 800 kcal)
It is gone in ten minutes. It is mostly sugar and fat, and you will probably feel hungry again soon.

## Option 2: lunch plus dessert (about 800 kcal)
- Chicken rice bowl, about 620 kcal
- Fruit and yogurt, about 180 kcal

That is real food with protein and fibre that keeps you full all afternoon.

## What to do instead
- Have a small shake as a treat, not a drink with your meal.
- Choose water, tea or black coffee with food.
- If you want something sweet, fruit with yogurt gives you more for less.

Snap your drink with CalorAI and you might be surprised by the number.`,
  },
  {
    slug: 'walk-150-minutes-a-week',
    title: 'Walk 150 minutes a week: the easiest workout there is',
    description: 'Just 30 minutes of brisk walking, 5 days a week, meets the WHO minimum for adults. Here is how to make it stick.',
    category: 'Tips', cover: 'walking', graphic: 'tip-06-walk-150', minutes: 3, date,
    sources: ['World Health Organization. Guidelines on physical activity and sedentary behaviour, 2020.'],
    body: `You don't need a gym membership to get healthier. A brisk walk is enough to start.

{graphic}

## The 150-minute target
The World Health Organization recommends that adults do at least **150 minutes of moderate activity per week**. That is just **30 minutes of brisk walking, 5 days a week**.

## Why walking works
- It burns calories and adds to your daily energy budget.
- It is easy on your joints.
- It helps your heart, mood and sleep.
- You can do it anywhere, for free.

## How to fit it in
- Walk to work, the shop or the station.
- Take a 15-minute walk after lunch and after dinner.
- Make phone calls on the move.
- Take the stairs instead of the lift.

## Count it in CalorAI
Log your walk in CalorAI and the burned calories are added to your daily target automatically.`,
  },
  {
    slug: 'drinks-have-calories-too',
    title: 'Drinks have calories too: the hidden calories in your glass',
    description: 'A large fast-food milkshake can have 800+ calories. Learn where drink calories hide and what to choose instead.',
    category: 'Tips', cover: 'milkshake', graphic: 'tip-07-drinks-calories', minutes: 3, date,
    sources: ['USDA FoodData Central.'],
    body: `When we count calories, we usually think about food. But drinks can add hundreds of calories a day without filling you up.

{graphic}

## Where drink calories hide
- Milkshakes and frappés: a large one can have **800+ calories**.
- Regular soda and energy drinks: lots of sugar.
- Fruit juice and smoothies: healthy-sounding but high in sugar.
- Coffee drinks with syrup, cream and whole milk.
- Alcohol: beer, wine and cocktails all count.

## Why drinks are different
Liquid calories don't make you feel as full as food. So you usually eat the same amount on top of them.

## Better choices
Water, sparkling water, tea and black coffee have almost no calories. If you want flavour, try zero-sugar drinks or water with fruit.

## Track your drinks
Snap or log your drinks in CalorAI too. It is often the quickest win.`,
  },
  {
    slug: 'half-plate-vegetables',
    title: 'Fill half your plate with vegetables',
    description: 'Vegetables add volume, fibre and nutrients for very few calories. The half-plate rule makes healthy eating simple.',
    category: 'Tips', cover: 'salad', graphic: 'tip-03-half-plate-vegetables', minutes: 3, date,
    sources: ['Harvard T.H. Chan School of Public Health. The Healthy Eating Plate.'],
    body: `You don't need complicated rules to eat well. One simple picture can guide every meal.

{graphic}

## The healthy plate
- **Half** your plate: vegetables and fruit.
- **A quarter**: protein, such as fish, chicken, beans, eggs or tofu.
- **A quarter**: whole grains, such as brown rice, wholegrain bread or potatoes.

## Why vegetables help with weight loss
Vegetables are full of water and fibre. They take up space on your plate and in your stomach, so you feel full on fewer calories.

## Easy ways to add more
- Start dinner with a side salad.
- Add frozen vegetables to pasta, rice and soups.
- Keep cut carrots, cucumber or peppers ready for snacks.
- Swap half the rice or pasta for vegetables.

Snap your plate with CalorAI to see how your meal adds up.`,
  },
  {
    slug: 'lose-weight-slowly',
    title: 'Lose slowly. Keep it off.',
    description: 'Aim for about 0.5–1 kg a week. People who lose weight gradually are more likely to keep it off.',
    category: 'Tips', cover: 'goal', graphic: 'tip-08-lose-slowly', minutes: 3, date,
    sources: ['U.S. Centers for Disease Control and Prevention (CDC). Losing weight.'],
    body: `Fast results are tempting. But when it comes to weight, slow and steady usually wins.

{graphic}

## What is a healthy pace?
For most adults, about **0.5–1 kg (1–2 lb) per week** is a realistic and healthy pace. The CDC notes that people who lose weight gradually are more likely to keep it off.

## Why crash diets backfire
- Very low calories make you hungry and tired.
- You can lose muscle along with fat.
- The diet is hard to keep up, so weight often comes back.

## How to lose at a steady pace
- Eat a moderate calorie deficit, not an extreme one.
- Get enough protein to protect your muscles.
- Move more every day.
- Track your progress weekly, not daily. Weight goes up and down.

## Let CalorAI plan it
Set your target weight in CalorAI and the app builds a realistic weekly plan, with milestones to celebrate.`,
  },
  {
    slug: 'log-food-as-you-eat',
    title: 'Log it as you eat: the tracking habit that works',
    description: 'In a 6-month study, people who logged their food most often lost the most weight. Frequency mattered more than time spent.',
    category: 'Tips', cover: 'womanbowl', graphic: 'tip-09-log-as-you-eat', minutes: 3, date,
    sources: ['Harvey J et al. Log often, lose more: electronic dietary self-monitoring for weight loss. Obesity, 2019.'],
    body: `Food tracking works best when it is quick and frequent, not perfect.

{graphic}

## What the research found
In a 6-month weight-loss study, the people who logged their food **most often** lost the most weight. How often they logged mattered more than how much time they spent doing it.

## Why logging right away helps
- You don't forget snacks and drinks.
- Portions are fresh in your mind.
- Seeing the numbers helps you make the next choice.

## Make it fast
- Log before or right after you eat, not at the end of the day.
- Don't chase perfect numbers. A good estimate is enough.
- Save meals you eat often.

## One photo is enough
With CalorAI, logging a meal takes a few seconds: snap a photo, check the result and save.`,
  },
  {
    slug: 'plan-your-meals',
    title: 'Plan your week of meals',
    description: 'People who plan meals ahead eat a more varied, healthier diet. Decide before you are hungry.',
    category: 'Tips', cover: 'planner', graphic: 'tip-10-plan-meals', minutes: 3, date,
    sources: ['Ducrot P et al. Meal planning is associated with food variety, diet quality and body weight status. Int J Behav Nutr Phys Act, 2017.'],
    body: `The hardest time to make a healthy choice is when you are already hungry. Planning ahead solves that.

{graphic}

## What the research found
A large study found that people who plan their meals ahead tend to eat a **more varied and healthier diet**, and were less likely to be obese.

## Why planning works
- You decide when you are calm, not hungry.
- You shop for what you need, so healthy food is at home.
- You waste less food and money.

## A simple way to start
- Pick 3–4 dinners for the week.
- Cook double and keep leftovers for lunch.
- Write a shopping list from your plan.
- Leave one night free for eating out.

## Let AI plan it for you
CalorAI can create a full week of breakfasts, lunches and dinners that fit your calorie target.`,
  },
  {
    slug: 'same-calories-chips-vs-dinner',
    title: '1,050 calories: one bag of chips or dinner and dessert?',
    description: 'A large bag of chips can have as many calories as a full dinner plus dessert. Here is the comparison.',
    category: 'Same calories', cover: 'chips', graphic: 'same-calories-3-chips-vs-dinner', minutes: 3, date,
    sources: ['USDA FoodData Central. Values are approximate.'],
    body: `Snacks eaten in front of the TV are easy to forget, but the calories still count.

{graphic}

## Option 1: one large bag of chips (about 1,050 kcal)
A 200 g bag is easy to finish on the sofa without noticing. It fills you up for a short time and has little protein or fibre.

## Option 2: dinner plus dessert (about 1,050 kcal)
- Salmon dinner with vegetables, about 700 kcal
- Fruit and yogurt bowl, about 350 kcal

A full plate and a sweet bowl, for the same calories as one bag.

## Snack smarter
- Put a portion in a bowl instead of eating from the bag.
- Choose popcorn, nuts in small portions or fruit.
- Don't keep big bags at home.

Snap your snack in CalorAI to see what it costs your day.`,
  },
  {
    slug: 'watch-your-weekends',
    title: 'Watch your weekends',
    description: 'Adults tend to eat more on Saturdays and Sundays, which can quietly slow weight loss. Plan one treat, not two days.',
    category: 'Tips', cover: 'burger2', graphic: 'tip-11-weekends', minutes: 3, date,
    sources: ['Racette SB et al. Influence of weekend lifestyle patterns on body weight. Obesity, 2008.'],
    body: `Many people eat well from Monday to Friday, then lose track at the weekend.

{graphic}

## What the research found
Research shows that adults tend to **eat more on Saturdays and Sundays**. Over time, this weekend pattern can quietly slow down or stop weight loss.

## Why weekends are harder
- More social meals, takeaways and drinks.
- Less routine and later nights.
- The "I'll start again on Monday" feeling.

## Enjoy the weekend and stay on track
- Plan one treat meal instead of two free days.
- Keep breakfast and lunch normal.
- Go for a long walk or do something active.
- Choose drinks carefully. Alcohol adds up fast.

## Spot your pattern
The CalorAI calendar colors every day green, yellow or red, so you can see if weekends are your weak spot.`,
  },
  {
    slug: 'add-fibre-stay-full',
    title: 'Add fibre, stay full longer',
    description: 'Fruit, oats, beans and vegetables are rich in fibre, which slows digestion and keeps you satisfied.',
    category: 'Tips', cover: 'fruitbowl', graphic: 'tip-12-fibre', minutes: 3, date,
    sources: ['Harvard T.H. Chan School of Public Health. Fiber.'],
    body: `If you always feel hungry when you cut calories, fibre might be the missing piece.

{graphic}

## What fibre does
Fibre is the part of plant foods your body can't fully digest. It **slows digestion and keeps you satisfied**, so you feel full for longer. It also supports healthy digestion.

## Foods high in fibre
- Oats and wholegrain bread
- Beans, lentils and chickpeas
- Berries, apples and pears
- Vegetables like broccoli, carrots and peas
- Nuts and seeds

## Easy ways to eat more
- Add berries or seeds to your breakfast.
- Choose wholegrain instead of white bread, rice and pasta.
- Add beans to soups, salads and stews.
- Snack on fruit.

Increase fibre slowly and drink enough water to avoid stomach discomfort.`,
  },
  {
    slug: 'how-calorai-calculates-your-calories',
    title: 'How CalorAI calculates your daily calories',
    description: 'The formula behind your CalorAI target: resting calories, activity level and your goal, with a worked example.',
    category: 'Tips', cover: 'goal', graphic: 'feature-calories', minutes: 4, date: featureDate,
    sources: [
      'Mifflin MD et al. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr, 1990.',
      'Disclosure: this article is published by the team behind CalorAI. Any formula gives an estimate, so adjust it using your real results.',
    ],
    body: `Your CalorAI target is not a generic 2,000 calories. It comes from a published formula and the details in your profile.

{graphic}

## Step 1: resting calories
CalorAI uses the **Mifflin-St Jeor equation** to estimate what your body burns at rest:

- Men: 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5
- Women: 10 × weight (kg) + 6.25 × height (cm) − 5 × age − 161

## Step 2: activity
Your resting calories are multiplied by your activity level: **1.2, 1.4, 1.6 or 1.8**, from least to most active.

## Step 3: your goal

| Goal | Adjustment |
| Lose weight | Target × 0.8 |
| Maintain weight | No change |
| Gain weight | Target + 500 kcal |
| Gain muscle | Target + 350 kcal |

## A worked example
Take a 30-year-old man who is 175 cm tall, weighs 75 kg and has an activity level of 1.6, with a goal of losing weight.

- Resting calories: 750 + 1,094 − 150 + 5 = **1,699 kcal**
- With activity: 1,699 × 1.6 = **2,718 kcal**
- With the goal: 2,718 × 0.8 = **2,174 kcal a day**

## Treat it as a starting point
Every formula is an estimate, and real bodies differ. Follow your target for a few weeks and watch your weight trend. If it isn't moving the way you want, adjust.`,
  },
  {
    slug: 'calories-burned-working-out-calorai',
    title: 'How many calories does a workout burn? How CalorAI works it out',
    description: 'CalorAI estimates workout calories from the exercise, your weight, the duration and the intensity, then adds them to that day’s target.',
    category: 'Tips', cover: 'walking', graphic: 'feature-workout', minutes: 4, date: featureDate,
    sources: [
      'Ainsworth BE et al. 2011 Compendium of Physical Activities. Med Sci Sports Exerc, 2011.',
      'Disclosure: this article is published by the team behind CalorAI. Calories burned are estimates.',
    ],
    body: `A 45-minute walk counts. In CalorAI, you can log it and see roughly what it burned.

{graphic}

## The calculation
Each exercise has a **MET value**, a standard measure of how hard an activity is compared with resting. CalorAI subtracts 1 MET, so you only count the calories above what you would burn anyway:

(MET − 1) × intensity × 3.5 × weight in kg ÷ 200 × minutes

Intensity is 0.75 for low, 1 for medium and 1.25 for high.

## Examples for a 70 kg person

| Workout | Time | Estimated burn |
| Walking, medium | 45 min | 138 kcal |
| Walking, low | 45 min | 103 kcal |
| Weights, medium | 60 min | 184 kcal |
| Running, medium | 30 min | 323 kcal |

## What happens to those calories
Burned calories are **added to that day's target**. If your target is 2,000 kcal and you log a 138 kcal walk, your target for the day becomes 2,138 kcal.

## Don't overcount
These numbers are estimates. Heart rate, fitness and effort all change the true figure. If you want to lose weight, it is safer not to eat back every calorie you burn.`,
  },
  {
    slug: 'calorai-calendar-colors-explained',
    title: 'What the colors on the CalorAI calendar mean',
    description: 'Green, yellow and red show how close each day was to your target, for calories, protein, carbs and fats.',
    category: 'Tips', cover: 'planner', graphic: 'feature-calendar', minutes: 3, date: featureDate,
    sources: [
      'Burke LE, Wang J, Sevick MA. Self-monitoring in weight loss: a systematic review of the literature. J Am Diet Assoc, 2011.',
      'Disclosure: this article is published by the team behind CalorAI.',
    ],
    body: `One bad day doesn't decide your progress. Your pattern does, and the CalorAI calendar lets you see it at a glance.

{graphic}

## The three colors

| Color | Meaning | Share of your target |
| Green | On target | 90–110% |
| Yellow | Under target | Below 90% |
| Red | Over target | Above 110% |

## Four views
Switch between **Calories, Protein, Carbs and Fats**. A day can be green for calories and yellow for protein, which tells you what to change.

## Workouts count
If you logged a workout, the calories you burned are added to that day's target before the color is chosen.

## What to look for
- Red every Saturday? Plan your weekends ahead.
- Yellow protein most days? Add protein at breakfast.
- Lots of yellow calories? Check that you are logging everything, including drinks.

Reviews of weight-loss research consistently link regular self-monitoring with better results. The calendar makes that review take seconds.`,
  },
  {
    slug: 'calorai-leaderboard-streaks-community',
    title: 'Leaderboards, streaks and community: staying consistent with CalorAI',
    description: 'How the CalorAI leaderboard ranks people, how streaks work, and how the community feed can keep you logging.',
    category: 'Tips', cover: 'womanbowl', graphic: 'feature-leaderboard', minutes: 3, date: featureDate,
    sources: [
      'Burke LE, Wang J, Sevick MA. Self-monitoring in weight loss: a systematic review of the literature. J Am Diet Assoc, 2011.',
      'Disclosure: this article is published by the team behind CalorAI. The screen above shows example data.',
    ],
    body: `The hardest part of tracking food is continuing after the first week. A little friendly competition can help.

{graphic}

## Five ways to rank
- **All Time:** the most meals logged overall
- **Monthly:** the most meals logged this month, so everyone gets a fresh start
- **Top Score:** the highest total daily score for the month
- **Best Streak:** the longest run of days ever
- **Now Streak:** the longest run happening right now

## Why streaks work
A streak gives you a small reason to log today, even when the day went badly. That matters, because the days you would rather forget are often the most useful to record.

## The community feed
You can share meals and see what others are eating, with the photo, calories, carbs, protein and fats. It is a practical source of meal ideas.

## Keep it healthy
A leaderboard should encourage you, not pressure you. Log what you really ate and never eat less just to improve a score.`,
  },
  {
    slug: 'ai-meal-plans-calorai',
    title: 'How to use AI meal plans in CalorAI',
    description: 'CalorAI builds a weekly meal plan around your calories and dietary preferences. Here is how to get the most from it.',
    category: 'Tips', cover: 'salad', graphic: 'feature-meal-plan', minutes: 3, date: featureDate,
    sources: ['Disclosure: this article is published by the team behind CalorAI. Check ingredients yourself if you have an allergy or a medical diet.'],
    body: `"What should I eat?" is a hard question at 7 pm when you are hungry. A plan answers it in advance.

{graphic}

## What the planner does
CalorAI builds a **weekly plan** of meals that fits your daily calorie target and your dietary preferences, from breakfast through to dinner.

## Logging from the plan
When you eat a planned meal, you can log it from the plan instead of entering it again.

## How to get the most from it
- **Set your preferences first**, so the plan suits how you eat.
- **Look at the week before you shop**, then buy what you need once.
- **Swap freely.** If you eat something else, log what you really had.
- **Cook twice as much** at dinner when tomorrow's lunch can be the same.

## A plan is a guide
You don't need to follow it perfectly. Even one or two planned meals a day leave fewer decisions for when you are tired and hungry.`,
  },
  {
    slug: 'track-vitamins-minerals-calorai',
    title: 'Beyond calories: tracking vitamins and minerals in CalorAI',
    description: 'CalorAI tracks vitamins, minerals, fiber and sodium. Here is what the Too low, Low, Good and High labels mean.',
    category: 'Tips', cover: 'fruitbowl', graphic: 'feature-nutrients', minutes: 4, date: featureDate,
    sources: [
      'National Institutes of Health, Office of Dietary Supplements. Vitamin and mineral fact sheets.',
      'World Health Organization. Sodium reduction fact sheet.',
      'Disclosure: this article is published by the team behind CalorAI. Food tracking can’t diagnose a deficiency. Ask a doctor if you are concerned.',
    ],
    body: `You can hit your calorie target and still eat too little of what your body needs. That is why CalorAI has a nutrients section.

{graphic}

## What it tracks
- **Vitamins:** D, B12, C, folate and A
- **Minerals:** iron, calcium, magnesium, zinc and potassium
- **Fiber**
- **Limits to watch,** such as sodium

## What the labels mean

| Label | Share of your daily need |
| Too low | Below 50% |
| Low | 50–90% |
| Good | 91% or more |

For things you should limit, the scale works the other way:

| Label | Share of your daily limit |
| Good | Below 91% |
| Moderate | 91–109% |
| High | Above 109% |

## Easy fixes for common gaps
- **Iron:** red meat, beans and lentils
- **Calcium:** dairy or fortified plant milks, and tofu set with calcium
- **Vitamin C:** citrus, peppers and berries
- **Fiber:** oats, beans, fruit and vegetables
- **Too much sodium:** eat fewer processed foods, salty snacks and sauces

## Look at the week
Don't worry about one low day. A nutrient that stays low for weeks is more useful to act on.`,
  },
  {
    slug: 'gain-muscle-calories-protein-calorai',
    title: 'Eating to gain muscle: how CalorAI sets your calories and protein',
    description: 'The Gain muscle goal adds a moderate 350 kcal and raises protein. Why a smaller surplus makes sense, and what else you need.',
    category: 'Tips', cover: 'egg', graphic: 'feature-goals', minutes: 3, date: featureDate,
    sources: [
      'Morton RW et al. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains. Br J Sports Med, 2018.',
      'Disclosure: this article is published by the team behind CalorAI.',
    ],
    body: `Gaining muscle and gaining weight are different goals, so CalorAI treats them differently.

{graphic}

## The Gain muscle goal
CalorAI adds **350 kcal** to your daily needs and sets **40% of your calories from protein**. The Gain weight goal adds 500 kcal instead.

## Why a smaller surplus
Your body can only build muscle so fast. Eating far more than you need mostly adds fat, so a moderate surplus is a sensible way to support training.

## An example
At 2,500 kcal a day, 40% from protein is 1,000 kcal. With 4 kcal in each gram of protein, that is **250 g of protein a day**.

That is a high target and more than many people need. A large research review found that gains from extra protein leveled off at about **1.6 g per kg of body weight a day**. If your target is hard to reach, you can use that figure as a practical minimum to aim for. If you have kidney disease, talk to a doctor before raising your protein.

## Food alone won't do it
Muscle needs a reason to grow. Combine your eating with regular resistance training, log those workouts, and give yourself enough sleep to recover.`,
  },
  {
    slug: 'best-arabic-calorie-counter-app',
    lang: 'ar',
    title: 'أفضل تطبيق لحساب السعرات الحرارية بالعربية (2026)',
    description: 'مقارنة 8 تطبيقات لحساب السعرات: أيها واجهته عربية، وأيها يحسب من الصورة، وما المجاني منها. معلومات راجعناها في 24 ديسمبر 2026.',
    category: 'مقارنات', cover: 'best-arabic-calorie-counter-app', graphic: 'best-arabic-calorie-counter-app', minutes: 5, date: '2026-12-24',
    sources: [
      'صفحات التطبيقات في App Store وGoogle Play، والمواقع الرسمية mezan.io وhasba.app وcalhabibi.com وcalfix.app، راجعناها في 24 ديسمبر 2026.',
      'لم نختبر دقة التطبيقات الأخرى بأنفسنا. المقارنة مبنية على ما تعلنه كل شركة، والأسعار والميزات تتغير، فتأكد من المتجر قبل الاشتراك.',
      'إفصاح: هذه الصفحة منشورة من فريق CalorAI.',
    ],
    body: `**الجواب المختصر:** لا يوجد تطبيق واحد هو الأفضل للجميع. إذا أردت واجهة عربية وتسجيل الوجبة بالصورة أو النص أو الصوت، فجرّب **CalorAI**. وإذا كنت في السعودية وتأكل منتجات محلية معلّبة، فتطبيق **حسبة** فيه باركود مجاني. وإذا كنت تريد قاعدة أطعمة مع باركود وواجهة عربية، ففيه **FatSecret**.

نحن نصنع CalorAI، فلسنا طرفًا محايدًا. لذلك نذكر هنا أين تتفوق التطبيقات الأخرى أيضًا.

## مقارنة سريعة
| التطبيق | العربية | حساب السعرات من الصورة | باركود | المجاني |
|---|---|---|---|---|
| **CalorAI** | نعم، و17 لغة أخرى | نعم | لا | التحميل والبداية مجانًا، وPro اختياري |
| **ميزان** | نعم، والإنجليزية | نعم، للمشتركين فقط | نعم | التحميل مجاني |
| **حسبة** | نعم | نعم، في النسخة المميزة | نعم، مجانًا | البحث والباركود وميزانية السعرات |
| **كال حبيبي** | نعم، والإنجليزية | نعم | نعم | تجربة مجانية ثم اشتراك |
| **Kam Calorie** | يفهم وصفك بالعربية | نعم | غير مذكور | 10 تسجيلات بالذكاء الاصطناعي شهريًا |
| **Cal AI** | نعم، ضمن 15 لغة | نعم، والنتائج تحتاج اشتراكًا | نعم | التحميل مجاني |
| **CalFix** | نعم | نعم | نعم | المسح مجاني حسب موقعه |
| **FatSecret** | نعم، ضمن 23 لغة | نعم، التعرف على الصور | نعم | مجاني مع اشتراك اختياري |

## هل يدعم MyFitnessPal اللغة العربية؟
لا تظهر العربية بين لغات MyFitnessPal في صفحته على App Store، ووصفه في Google Play يظهر بالإنجليزية حتى عند اختيار العربية (راجعناه في 24 ديسمبر 2026). قاعدة أطعمته كبيرة جدًا، أكثر من 20.5 مليون صنف حسب الشركة، لكن مسح الباركود وتصوير الوجبة ضمن الاشتراك المدفوع.

## CalorAI: للتسجيل السريع بالعربية
صوّر طبقك أو اختر صورة من المعرض أو اكتب ما أكلته أو قله بصوتك، فيقدّر CalorAI السعرات والبروتين والكربوهيدرات والدهون. الواجهة عربية من اليمين إلى اليسار، ويعمل على أندرويد وآيفون وآيباد. فيه أيضًا مدرب تغذية ذكي، وخطة وجبات، وأكثر من 100 تمرين، وتنبيهات غذائية لأكثر من 20 حالة صحية.

- **أين يتفوق:** أربع طرق للتسجيل، و18 لغة، ومتابعة الأكل والتمارين والوزن في مكان واحد.
- **ما ينقصه:** لا يوجد ماسح باركود، ومجتمعه أصغر من التطبيقات العالمية.

CalorAI من شركة Intellivation AB في السويد، وموقعه الرسمي calor-ai.com. توجد تطبيقات أخرى باسم مشابه، فتأكد من اسم الشركة قبل التحميل.

## متى تختار تطبيقًا آخر؟
- **حسبة:** إذا كنت تشتري منتجات سعودية معلّبة وتريد البحث والباركود مجانًا.
- **ميزان:** إذا أردت تطبيقًا بالعربية والإنجليزية فقط ولا تمانع الاشتراك لتحليل الصور.
- **كال حبيبي:** إذا أردت التصوير والباركود معًا، واشتراكًا بعد فترة تجريبية.
- **Kam Calorie:** إذا كنت تصف الأكل المصري أو الخليجي أو الشامي بلهجتك وتسجّل وجبات قليلة في الشهر.
- **FatSecret:** إذا كنت تفضّل البحث في قاعدة أطعمة مع باركود.

## كم سعرة في الأطباق العربية؟
الأرقام تقديرات لحصة عادية من صفحات السعرات في موقعنا، وتتغير حسب الوصفة والزيت وحجم الصحن.

| الطبق | الحصة | السعرات التقريبية |
|---|---|---|
| الكبسة | صحن كبسة دجاج | 600 |
| المندي | صحن مندي دجاج | 700 |
| الكشري | طبق وسط | 630 |
| الشاورما | ساندويش دجاج | 520 |
| الفول المدمس | صحن بملعقة زيت زيتون | 380 |
| الفلافل | حبة واحدة مقلية | 57 |

## هل حساب السعرات من الصورة دقيق؟
كل تطبيق يعطيك تقديرًا وليس قياسًا. الصورة لا تُظهر السمن أو الزيت داخل الرز، ولا وزن اللحم بدقة. راجع الكمية وعدّلها قبل الحفظ، واذكر الزيت أو السمن إذا كنت تعرف كميته.

## كيف تختار في يوم واحد
- حمّل تطبيقين وسجّل فيهما وجبات اليوم نفسها.
- جرّب طبقًا بيتيًا، مثل الكبسة أو الملوخية، وليس تفاحة فقط.
- انظر كم خطوة تحتاج لتصحيح الكمية.
- اقرأ ما هو مجاني وما يحتاج اشتراكًا قبل بدء أي تجربة.`,
  },
];

export const postLang = (p: Post): Locale => p.lang ?? 'en';
// The article shown at /<lang>/blog/<slug>/. English articles open under every language; others only under their own.
export const getPost = (lang: Locale, slug: string) =>
  posts.find((p) => p.slug === slug && (postLang(p) === 'en' || p.lang === lang));
// Articles listed on /<lang>/blog/: the ones written in that language first, then the English ones.
export const postsFor = (lang: Locale) =>
  [...posts.filter((p) => p.lang === lang), ...posts.filter((p) => postLang(p) === 'en')];
