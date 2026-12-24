// Every post on the page. Change the words, numbers and sources here.
//   id     short name, also the name of its video file
//   w, d   week, and day within the week (0 to 4)
//   f      card (one image, no video), carousel or video
//   p      chart, data, tool, quote or about
//   pin    1 for the post pinned to the top of each profile
//   slides what each slide shows
//   ig, li, x, tt   captions for Instagram and Facebook, LinkedIn, X, and TikTok and YouTube Shorts
//   urls   sources, by their names in URLS below
// If you change the slides of a post that has a video, rebuild it: npm run video <id>
const URLS = {
 "irs": "https://irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
 "ssa": "https://www.ssa.gov/news/en/cola/factsheets/2027.html",
 "ssaEarly": "https://www.ssa.gov/benefits/retirement/planner/agereduction.html",
 "ssaLate": "https://www.ssa.gov/benefits/retirement/planner/1960-delay.html",
 "partb": "https://public-inspection.federalregister.gov/2026-23601.pdf",
 "rmd": "https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs",
 "rmd75": "https://www.federalregister.gov/documents/2024/07/19/2024-14542/required-minimum-distributions",
 "tc558": "https://www.irs.gov/taxtopics/tc558",
 "cpi": "https://www.bls.gov/opub/ted/2026/consumer-prices-up-3-7-percent-over-the-year-ended-november-2026.htm",
 "cpiHist": "https://www.bls.gov/regions/mid-atlantic/data/consumerpriceindexhistorical_us_table.htm",
 "fdicRate": "https://fred.stlouisfed.org/series/SNDR",
 "jpm": "https://am.jpmorgan.com/content/dam/jpm-am-aem/global/en/insights/market-insights/guide-to-the-markets/mi-guide-to-the-markets-us.pdf",
 "jpmRet": "https://am.jpmorgan.com/content/dam/jpm-am-aem/global/en/insights/retirement-insights/guide-to-retirement-us.pdf",
 "stern": "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html",
 "cap": "https://www.capitalgroup.com/individual/planning/market-fluctuations/past-market-declines.html",
 "npr": "https://www.npr.org/sections/thetwo-way/2013/03/28/175610809/1-569-s-p-closes-at-all-time-high-rising-above-oct-2007-mark",
 "orders": "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders",
 "stop": "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15",
 "fees": "https://www.investor.gov/introduction-investing/getting-started/understanding-fees",
 "sipc": "https://www.sipc.org/for-investors/what-sipc-protects",
 "fdic": "https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance",
 "site": "https://tailortrade.io/",
 "twain": "https://www.gutenberg.org/files/102/102-h/102-h.htm",
 "franklin": "https://founders.archives.gov/documents/Franklin/01-07-02-0146",
 "seneca": "https://standardebooks.org/ebooks/seneca/moral-letters-to-lucilius/richard-m-gummere/text/letter-71",
 "fed08": "https://www.atlantafed.org/cenfis/publications/notesfromthevault/0909"
};
const POSTS = [
 {
  "id": "what-is-tailortrade",
  "w": 1,
  "d": 0,
  "f": "video",
  "p": "about",
  "pin": 1,
  "urls": [
   "site"
  ],
  "title": "What is TailorTrade?",
  "slides": [
   {
    "big": 1,
    "end": 1,
    "h": "What is TailorTrade?",
    "sec": 3.4
   },
   {
    "h": "An investing system for your own account.",
    "chart": "today",
    "b": "Every day, it will tell you which trades to make.",
    "src": "Illustration only. Not a recommendation.",
    "sec": 5.6
   },
   {
    "h": "Your money stays in your account.",
    "chart": "account",
    "sec": 5.2
   },
   {
    "h": "It takes about five minutes a day.",
    "chart": "minutes",
    "src": "Drawn to scale against a 24-hour day.",
    "sec": 4.8
   },
   {
    "h": "What it is not",
    "steps": [
     [
      "Not a broker or registered adviser",
      "TailorTrade LLC is not a registered investment adviser or broker-dealer."
     ],
     [
      "Not personal advice",
      "TailorTrade LLC does not give personal financial advice."
     ],
     [
      "Not a promise",
      "No result is promised. Investing involves risk, including the loss of money."
     ]
    ],
    "sec": 6.4
   },
   {
    "end": 1,
    "h": "Opening spring 2027.",
    "b": "Until then, follow for plain facts about money.\nUpdates and early access: tailortrade.io",
    "sec": 4.6
   }
  ],
  "ig": "TailorTrade is an investing system you use in your own brokerage account.\n\nEvery day, it will tell you which trades to make. You place them yourself. It takes about five minutes.\n\nIt is not personal advice, and no result is promised.\n\nWe open in spring 2027. Until then, this page shares one useful thing about money at a time: a chart, a number or a tool, with the source on every fact.\n\nNew here? Follow along. For updates and early access, use the link in our bio.",
  "li": "What is TailorTrade?\n\nIt is an investing system you use in your own brokerage account.\n\nEvery day, it will tell you which trades to make. You place them yourself, and your money stays in your account. It takes about five minutes.\n\nWhat it is not: a broker, a registered investment adviser, personal advice or a promise of any result.\n\nWe open in spring 2027. Until then, this page shares charts, numbers and simple tools about markets, investing and retirement accounts, with a source on every fact.\n\nUpdates and early access: tailortrade.io",
  "x": "What is TailorTrade?\n\nAn investing system for your own brokerage account. Every day, it will tell you which trades to make. About five minutes.\n\nOpening spring 2027. Not a registered investment adviser. Not personal advice. Investing involves risk.\n\ntailortrade.io",
  "tt": "What is TailorTrade? An investing system for your own brokerage account, in about five minutes a day. Opening spring 2027.",
  "tags": [
   "investing",
   "retirementplanning",
   "personalfinance"
  ]
 },
 {
  "id": "average-drop",
  "w": 1,
  "d": 1,
  "f": "card",
  "p": "data",
  "urls": [
   "jpm"
  ],
  "title": "The average yearly drop",
  "slides": [
   {
    "lab": "Since 1980, the S&P 500 has fallen an average of",
    "num": "14%",
    "b": "from a high at some point in the year. It still finished higher in 35 of those 46 years.",
    "src": "Source: J.P. Morgan Guide to the Markets. Calendar years 1980 to 2025, price only."
   }
  ],
  "ig": "A 14% drop sounds like a bad year. It is an average one.\n\nSince 1980, the S&P 500 has fallen about 14% from a high at some point in the typical year. It still finished higher in 35 of those 46 years, not counting dividends.\n\nPast results do not predict future ones. They do show what normal has looked like.\n\nSave this for the next time the headlines get loud.",
  "li": "In an average year since 1980, the S&P 500 has fallen about 14% from a high at some point along the way.\n\nIn 35 of those 46 years, it still finished higher than it started, not counting dividends.\n\nA drop feels like news every time. The record shows it has been a regular part of owning stocks. Knowing that before it happens makes it easier to stick to a plan.\n\nHow far did your own plan assume the market could fall?",
  "x": "Since 1980, the S&P 500 has fallen about 14% from a high at some point in an average year.\n\nIt still finished higher in 35 of those 46 years.\n\nSource: J.P. Morgan, 1980 to 2025, price only.",
  "tt": "A 14% drop is an average year for the S&P 500.",
  "tags": [
   "stockmarket",
   "investing",
   "sp500"
  ]
 },
 {
  "id": "cash-buying-power",
  "w": 1,
  "d": 2,
  "f": "video",
  "p": "chart",
  "urls": [
   "cpiHist"
  ],
  "title": "What $10,000 in cash can buy ten years later",
  "slides": [
   {
    "big": 1,
    "h": "$10,000. Ten years. One drawer.",
    "sec": 3.6
   },
   {
    "h": "Nobody touched it.",
    "b": "It is still $10,000.",
    "sec": 3.4
   },
   {
    "h": "Here is what it can buy.",
    "chart": "cash",
    "src": "Source: U.S. Bureau of Labor Statistics, CPI-U, January 2016 to January 2026.",
    "sec": 6
   },
   {
    "lab": "By January 2026, it bought what this much bought in 2016:",
    "num": "$7,284",
    "src": "Source: U.S. Bureau of Labor Statistics, CPI-U, January 2016 to January 2026.",
    "sec": 5
   },
   {
    "h": "Prices rose about 37% in ten years.",
    "src": "Source: U.S. Bureau of Labor Statistics, CPI-U.",
    "sec": 3.8
   },
   {
    "end": 1,
    "h": "Plain facts about money, every week.",
    "b": "tailortrade.io",
    "sec": 4.5
   }
  ],
  "ig": "You put $10,000 in a drawer in 2016. In 2026, it bought $7,284 worth.\n\nIt was the same stack of bills. Prices rose about 37% between January 2016 and January 2026, so the money bought less.\n\nCash still has a job. It is there when you need it, and it does not swing with the market. Its price is time.\n\nSend this to someone who keeps everything in savings.",
  "li": "$10,000 in cash, untouched since January 2016, had the buying power of $7,284 by January 2026.\n\nNothing was lost on paper. Consumer prices rose about 37% over those ten years.\n\nCash has a real job: it is available, and it does not swing with the market. But “safe” and “unchanged” are two different things.\n\nHow do you decide how much to keep in cash?",
  "x": "$10,000 kept in cash since January 2016 had the buying power of $7,284 by January 2026.\n\nThe bills did not change. Prices did.\n\nSource: BLS, CPI-U.",
  "tt": "You put $10,000 in a drawer in 2016. Here is what it could buy in 2026.",
  "tags": [
   "inflation",
   "savings",
   "personalfinance",
   "retirement"
  ]
 },
 {
  "id": "limits-2027",
  "w": 1,
  "d": 3,
  "f": "carousel",
  "p": "data",
  "urls": [
   "irs"
  ],
  "title": "Retirement account limits for 2027",
  "slides": [
   {
    "big": 1,
    "h": "Your 2027 limits"
   },
   {
    "lab": "401(k), 403(b) and most 457 plans",
    "num": "$25,500",
    "b": "The most an employee can put in from their pay in 2027.",
    "src": "Source: IRS, November 2026."
   },
   {
    "h": "Age 50 or older? There is a catch-up.",
    "rows": [
     [
      "Employee limit",
      "$25,500"
     ],
     [
      "Extra from age 50",
      "$8,500"
     ],
     [
      "Total",
      "$34,000"
     ]
    ],
    "src": "Source: IRS, November 2026."
   },
   {
    "h": "Ages 60 to 63 get a larger one.",
    "rows": [
     [
      "Employee limit",
      "$25,500"
     ],
     [
      "Extra at 60 to 63",
      "$11,750"
     ],
     [
      "Total",
      "$37,250"
     ]
    ],
    "b": "Your plan has to offer it.",
    "src": "Source: IRS, November 2026."
   },
   {
    "h": "IRA limits",
    "rows": [
     [
      "Under 50",
      "$7,500"
     ],
     [
      "Extra from age 50",
      "$1,100"
     ],
     [
      "Total from age 50",
      "$8,600"
     ]
    ],
    "b": "Traditional and Roth IRAs share one limit.",
    "src": "Source: IRS, November 2026."
   },
   {
    "end": 1,
    "h": "Want all the 2027 numbers on one page?",
    "b": "We put them on a free sheet.\ntailortrade.io"
   }
  ],
  "ig": "The 2027 limits are out. If you are 50 or older, one number matters most: $34,000.\n\nThat is $25,500 in a 401(k), plus $8,500 in catch-up contributions.\n\nIf you turn 60, 61, 62 or 63 in 2027, the catch-up can be $11,750 instead, if your plan offers it.\n\nWe put every 2027 number on one page: 401(k), IRA, HSA, Social Security and Medicare. Comment NUMBERS and we will send it to you.",
  "li": "The IRS has set the 2027 retirement account limits.\n\n401(k), 403(b) and most 457 plans: $25,500\nCatch-up from age 50: $8,500, for a total of $34,000\nCatch-up at ages 60 to 63: $11,750, for a total of $37,250, if the plan offers it\nIRA: $7,500, plus $1,100 from age 50\n\nOne more change to check with payroll: if your 2026 wages with that employer were above $155,000, your 2027 catch-up generally has to go in as Roth.\n\nJanuary is a good month to look at your payroll percentage. It rarely updates itself.",
  "x": "2027 retirement limits:\n\n401(k): $25,500\nAge 50+: $34,000 total\nAges 60 to 63: up to $37,250\nIRA: $7,500, or $8,600 from age 50\n\nSource: IRS.",
  "tt": "The 2027 401(k) and IRA limits, in six slides.",
  "tags": [
   "401k",
   "retirementplanning",
   "ira",
   "personalfinance"
  ]
 },
 {
  "id": "prices-vs-savings",
  "w": 1,
  "d": 4,
  "f": "card",
  "p": "chart",
  "theme": "paper",
  "urls": [
   "cpi",
   "fdicRate"
  ],
  "title": "Prices rose faster than savings",
  "slides": [
   {
    "h": "Prices rose faster than the average savings account paid.",
    "bars": [
     [
      "Rise in consumer prices, 12 months to November 2026",
      3.7,
      "3.7%"
     ],
     [
      "Average savings account rate, December 2026",
      0.43,
      "0.43%",
      0
     ]
    ],
    "src": "Sources: U.S. Bureau of Labor Statistics; FDIC national rate."
   }
  ],
  "ig": "Prices went up 3.7%. The average savings account paid 0.43%.\n\nThat gap is easy to miss, because the balance on the screen still goes up.\n\nSome accounts pay far more than the average. Your bank’s app will show your own rate, and it takes a minute to find.\n\nDo you know yours without looking?",
  "li": "Two numbers worth putting side by side:\n\nConsumer prices rose 3.7% in the 12 months to November 2026.\nThe average savings account rate in December 2026 was 0.43%.\n\nThe balance grew. What it can buy shrank.\n\nThe average hides a wide range, and some accounts pay several times more. Finding your own rate takes about a minute.",
  "x": "Consumer prices, 12 months to November: up 3.7%\n\nAverage savings account rate: 0.43%\n\nThe balance went up. What it buys went down.\n\nSources: BLS, FDIC.",
  "tt": "Prices rose 3.7%. The average savings account paid 0.43%.",
  "tags": [
   "savings",
   "inflation",
   "personalfinance"
  ]
 },
 {
  "id": "limit-order",
  "w": 2,
  "d": 0,
  "f": "carousel",
  "p": "tool",
  "urls": [
   "orders"
  ],
  "title": "How a limit order works",
  "slides": [
   {
    "big": 1,
    "h": "What is a limit order?"
   },
   {
    "h": "You name the price.",
    "b": "A limit order only trades at the price you set, or a better one."
   },
   {
    "h": "A buy limit fills at your price or lower.",
    "chart": "limit",
    "src": "Illustration only. Not a real stock or a recommendation."
   },
   {
    "h": "If the price never gets there, nothing happens.",
    "chart": "miss",
    "src": "Illustration only. Not a real stock or a recommendation."
   },
   {
    "h": "So you trade one risk for another.",
    "steps": [
     [
      "You gain control of the price",
      "You will not pay more than your limit."
     ],
     [
      "You give up certainty",
      "The order may never fill."
     ]
    ],
    "src": "Source: SEC, Investor.gov."
   },
   {
    "end": 1,
    "h": "Know the order before you press the button.",
    "b": "Get our free one-page guide to order types.\ntailortrade.io"
   }
  ],
  "ig": "“I will pay $50 and not a penny more.” That is a limit order.\n\nYou name the price. The order only fills at that price or better.\n\nThe trade-off is that the price may never get there. Then nothing happens.\n\nWe made a one-page guide to the four order types you will see in any brokerage account. Comment ORDERS and we will send it to you.",
  "li": "Most brokerage screens ask you to pick an order type before you can trade. Few explain the choice.\n\nA limit order means you name the price. A buy limit fills at your price or lower. A sell limit fills at your price or higher.\n\nWhat you gain is control over the price. What you give up is certainty, because the order may never fill.\n\nA market order is the reverse. It fills quickly, at whatever price is available.\n\nNeither is better. They answer different questions.",
  "x": "A limit order in two lines:\n\nYou name the price. It only fills at that price or better.\n\nThe catch: if the price never gets there, nothing happens.",
  "tt": "How a limit order works, in plain English.",
  "tags": [
   "investingforbeginners",
   "stockmarket",
   "investing"
  ]
 },
 {
  "id": "twain-october",
  "w": 2,
  "d": 1,
  "f": "card",
  "p": "quote",
  "theme": "sand",
  "urls": [
   "twain"
  ],
  "title": "Twain on timing the market",
  "slides": [
   {
    "q": "“October. This is one of the peculiarly dangerous months to speculate in stocks…”",
    "b": "The others, he wrote, are the other eleven.",
    "by": "Mark Twain, Pudd’nhead Wilson, 1894"
   }
  ],
  "ig": "Mark Twain had a theory about the worst month to speculate in stocks.\n\nHe started with October. Then he listed the other eleven.\n\nHe wrote that in 1894. People are still looking for the safe month.\n\nWhich month makes you nervous?",
  "li": "In 1894, Mark Twain named October as one of the “peculiarly dangerous months to speculate in stocks.” Then he went on to list every other month of the year.\n\nIt is still a good joke because it is still a common habit. Every year brings a new article on which month to avoid.\n\nWhat is the oldest piece of market folklore you still hear?",
  "x": "Mark Twain, 1894: October is “one of the peculiarly dangerous months to speculate in stocks.”\n\nThen he listed the other eleven.",
  "tt": "Mark Twain on the most dangerous month for stocks.",
  "tags": [
   "quotes",
   "investing",
   "marktwain"
  ]
 },
 {
  "id": "fifty-years",
  "w": 2,
  "d": 2,
  "f": "video",
  "p": "chart",
  "urls": [
   "stern"
  ],
  "title": "Fifty years of the S&P 500",
  "slides": [
   {
    "big": 1,
    "h": "Fifty years. One bar each.",
    "sec": 3.8
   },
   {
    "h": "Up years. Down years.",
    "chart": "sp50",
    "src": "Source: NYU Stern, Damodaran. Total return with dividends, 1976 to 2025.",
    "sec": 6.5
   },
   {
    "lab": "It finished higher in",
    "num": "41",
    "b": "of those 50 years.",
    "src": "Source: NYU Stern, Damodaran. Total return with dividends, 1976 to 2025.",
    "sec": 4
   },
   {
    "lab": "The worst was 2008.",
    "num": "−36.6%",
    "src": "Source: NYU Stern, Damodaran. Total return with dividends.",
    "sec": 4
   },
   {
    "h": "Nobody knew which kind of year was next.",
    "b": "Past results do not predict future ones.",
    "sec": 4.4
   },
   {
    "end": 1,
    "h": "Plain facts about markets, every week.",
    "b": "tailortrade.io",
    "sec": 4.5
   }
  ],
  "ig": "50 years. 41 up. 9 down.\n\nThat is the S&P 500 from 1976 to 2025, with dividends included.\n\nThe up years are easy to remember fondly. The down years, like 2008 at −36.6%, are the ones that test a plan.\n\nIn January of each of those years, nobody knew which kind was coming.\n\nWhich year do you remember most?",
  "li": "From 1976 to 2025, the S&P 500 finished higher in 41 of 50 calendar years, counting dividends.\n\nThe nine down years ranged from −3.1% to −36.6%.\n\nBoth halves of that record matter. The first explains why people own stocks. The second explains why they need a plan for the years when owning them is uncomfortable.\n\nPast results do not predict future ones.",
  "x": "The S&P 500 finished higher in 41 of the 50 years from 1976 to 2025, counting dividends.\n\nThe worst year was 2008, at −36.6%.\n\nSource: NYU Stern, Damodaran.",
  "tt": "50 years of the S&P 500 in under 30 seconds.",
  "tags": [
   "sp500",
   "stockmarket",
   "investing"
  ]
 },
 {
  "id": "loss-recovery",
  "w": 2,
  "d": 3,
  "f": "carousel",
  "p": "tool",
  "urls": [],
  "title": "What it takes to recover from a loss",
  "slides": [
   {
    "big": 1,
    "h": "A 50% loss needs a 100% gain."
   },
   {
    "h": "Start with $100.",
    "rows": [
     [
      "You have",
      "$100"
     ],
     [
      "It falls 50%",
      "$50"
     ],
     [
      "It rises 50%",
      "$75"
     ]
    ],
    "b": "The same percentage up does not get you back."
   },
   {
    "h": "The gain needed to get back to even",
    "bars": [
     [
      "After a 10% loss",
      11.1,
      "11%",
      0
     ],
     [
      "After a 20% loss",
      25,
      "25%",
      0
     ],
     [
      "After a 30% loss",
      42.9,
      "43%",
      0
     ],
     [
      "After a 50% loss",
      100,
      "100%"
     ]
    ],
    "src": "Arithmetic, rounded."
   },
   {
    "h": "The deeper the hole, the steeper the climb.",
    "b": "It is why many investors think about how much they could lose before they think about how much they could make."
   },
   {
    "end": 1,
    "h": "Follow for the math behind the headlines.",
    "b": "New posts every week on markets, investing and retirement.\ntailortrade.io"
   }
  ],
  "ig": "Lose 50%, then gain 50%. Are you back to even?\n\nNo. $100 falls to $50, then climbs to $75.\n\nTo get back to $100, that $50 has to double. A 50% loss needs a 100% gain.\n\nSwipe for the full set.",
  "li": "If a portfolio falls 50% and then rises 50%, it is still down 25%.\n\nThe arithmetic of recovery:\n\nA 10% loss needs an 11% gain\nA 20% loss needs a 25% gain\nA 30% loss needs a 43% gain\nA 50% loss needs a 100% gain\n\nThe relationship is not a straight line. Small losses are close to symmetrical. Large ones are not.\n\nThis matters more as retirement gets closer, because there is less time to wait for the climb.",
  "x": "The gain needed to get back to even:\n\n10% loss: 11%\n20% loss: 25%\n30% loss: 43%\n50% loss: 100%\n\nThe deeper the hole, the steeper the climb.",
  "tt": "Lose 50%, gain 50%. You are not back to even.",
  "tags": [
   "investing",
   "riskmanagement",
   "stockmarket"
  ]
 },
 {
  "id": "cola-2027",
  "w": 2,
  "d": 4,
  "f": "card",
  "p": "data",
  "urls": [
   "ssa"
  ],
  "title": "Social Security rises 3.6%",
  "slides": [
   {
    "lab": "Social Security benefits rise by",
    "num": "3.6%",
    "b": "in 2027. The increase follows a measure of consumer prices.",
    "src": "Source: Social Security Administration, October 2026."
   }
  ],
  "ig": "Social Security goes up 3.6% in 2027.\n\nIt is called a cost-of-living adjustment. It follows a measure of consumer prices, so it is meant to help benefits keep up, not get ahead.\n\nIf you or a parent receive Social Security, the new amount is in the my Social Security account at ssa.gov.\n\nSend this to someone who should check theirs.",
  "li": "Social Security benefits rise 3.6% in 2027.\n\nThe adjustment is tied to consumer prices, so it is designed to keep pace rather than to add to buying power.\n\nA second number for people still working: the most earnings subject to Social Security tax rises to $192,300 in 2027.\n\nBoth are worth a minute when you update a household budget for the year.",
  "x": "Two Social Security numbers for 2027:\n\nBenefits rise 3.6%\nEarnings up to $192,300 are taxed\n\nSource: Social Security Administration.",
  "tt": "Social Security benefits rise 3.6% in 2027.",
  "tags": [
   "socialsecurity",
   "retirement",
   "personalfinance"
  ]
 },
 {
  "id": "ages-that-matter",
  "w": 3,
  "d": 0,
  "f": "carousel",
  "p": "tool",
  "urls": [
   "irs",
   "tc558",
   "ssaEarly",
   "ssaLate",
   "rmd",
   "rmd75"
  ],
  "title": "The birthdays that change your retirement accounts",
  "slides": [
   {
    "big": 1,
    "h": "Birthdays that matter"
   },
   {
    "h": "In your 50s",
    "rows": [
     [
      "50",
      "Catch-up contributions start"
     ],
     [
      "55",
      "Rule of 55*"
     ],
     [
      "59½",
      "Early withdrawal tax ends"
     ]
    ],
    "b": "*If you leave your job in or after the year you turn 55, that employer’s plan can pay you without the 10% early withdrawal tax. IRAs do not get this.",
    "src": "Source: IRS."
   },
   {
    "h": "In your 60s",
    "rows": [
     [
      "60 to 63",
      "Larger 401(k) catch-up"
     ],
     [
      "62",
      "Social Security can start"
     ],
     [
      "65",
      "Medicare for most people"
     ],
     [
      "67",
      "Full Social Security*"
     ]
    ],
    "b": "*For people born in 1960 or later.",
    "src": "Sources: IRS; Social Security Administration."
   },
   {
    "h": "In your 70s",
    "rows": [
     [
      "70",
      "Waiting stops adding more"
     ],
     [
      "73",
      "Required withdrawals start*"
     ]
    ],
    "b": "*75 for people born in 1960 or later. Applies to traditional IRAs and most workplace plans.",
    "src": "Sources: IRS; Social Security Administration."
   },
   {
    "end": 1,
    "h": "Which one is next for you?",
    "b": "All of these, plus the 2027 limits, are on one free sheet.\ntailortrade.io"
   }
  ],
  "ig": "Yes, the IRS cares about half birthdays.\n\nSwipe for the ages that change what you can put in, take out, or have to take out.\n\nThen find the next one on your list. Most people have one coming up within five years.\n\nComment NUMBERS and we will send you the one-page sheet with all of them.",
  "li": "Several birthdays, and one half birthday, change the rules on retirement money. These come up most often:\n\n50: catch-up contributions start\n55: penalty-free withdrawals from the plan of an employer you leave that year or later\n59½: the 10% early withdrawal tax ends\n62: Social Security can start, at a reduced amount\n67: full Social Security for people born in 1960 or later\n70: waiting longer stops adding to Social Security\n73 or 75: required withdrawals start, depending on birth year\n\nWhich one is next for you?",
  "x": "Ages that change your retirement accounts:\n\n50 catch-ups start\n59½ early withdrawal tax ends\n62 Social Security can start\n67 full benefits, if born 1960+\n70 waiting stops adding more\n73 or 75 required withdrawals",
  "tt": "The birthdays that change your retirement accounts.",
  "tags": [
   "retirementplanning",
   "socialsecurity",
   "401k",
   "over50"
  ]
 },
 {
  "id": "ten-percent-drops",
  "w": 3,
  "d": 1,
  "f": "card",
  "p": "chart",
  "urls": [
   "cap"
  ],
  "title": "How often the market falls 10%",
  "slides": [
   {
    "h": "How often the S&P 500 has fallen",
    "rows": [
     [
      "5% or more",
      "About once a year"
     ],
     [
      "10% or more",
      "About every 30 months"
     ],
     [
      "20% or more",
      "About every 6 years"
     ]
    ],
    "src": "Source: Capital Group. S&P 500, 1954 to 2023."
   }
  ],
  "ig": "The market falls 10% about every two and a half years.\n\nFalls of 5% have come about once a year. Falls of 20% have come about every six years.\n\nThose are averages from 1954 to 2023. The market does not keep a calendar, and the next one will not check these numbers first.\n\nSave this one. It reads differently on a red day.",
  "li": "How often has the S&P 500 fallen, historically?\n\n5% or more: about once a year\n10% or more: about every 30 months\n20% or more: about every 6 years\n\nThese are averages from 1954 to 2023, so they say nothing about when the next one arrives. They do say that one will be on the way at some point in almost any retirement.\n\nA plan written on a calm day is easier to follow on a rough one.",
  "x": "How often the S&P 500 has fallen, 1954 to 2023:\n\n5% or more: about once a year\n10% or more: about every 30 months\n20% or more: about every 6 years\n\nSource: Capital Group.",
  "tt": "How often does the market fall 10%? More than you think.",
  "tags": [
   "stockmarket",
   "investing",
   "sp500"
  ]
 },
 {
  "id": "market-vs-limit",
  "w": 3,
  "d": 2,
  "f": "video",
  "p": "tool",
  "urls": [
   "orders"
  ],
  "title": "Market order or limit order?",
  "slides": [
   {
    "big": 1,
    "h": "Market order or limit order?",
    "sec": 3
   },
   {
    "h": "A market order says “now.”",
    "b": "It fills quickly, at the best price available.",
    "sec": 4.2
   },
   {
    "h": "A limit order says “at this price.”",
    "chart": "limit",
    "src": "Illustration only. Not a real stock or a recommendation.",
    "sec": 6
   },
   {
    "h": "It may never fill.",
    "chart": "miss",
    "src": "Illustration only. Not a real stock or a recommendation.",
    "sec": 5.5
   },
   {
    "h": "One is about speed.\nThe other is about price.",
    "src": "Source: SEC, Investor.gov.",
    "sec": 4
   },
   {
    "end": 1,
    "h": "Know the order before you press the button.",
    "b": "tailortrade.io",
    "sec": 4.5
   }
  ],
  "ig": "One of these orders says “now.” The other says “at this price.”\n\nA market order fills quickly, at whatever price is available.\nA limit order waits for your price, and it may never fill.\n\nNeither one is the right answer every time. It depends on whether you care more about speed or price.\n\nComment ORDERS and we will send you our one-page guide to all four order types.",
  "li": "Two order types cover most of what individual investors do.\n\nA market order is about speed. It fills quickly, at the best price available, which can differ from the last price you saw.\n\nA limit order is about price. It fills at your price or better, or it does not fill at all.\n\nThe difference matters most when prices are moving fast. That is also when people have the least time to look it up.",
  "x": "Market order: now, at the best price available.\n\nLimit order: at my price or better, or not at all.\n\nOne is about speed. The other is about price.",
  "tt": "Market order or limit order? The difference in under 30 seconds.",
  "tags": [
   "investingforbeginners",
   "stockmarket",
   "investing"
  ]
 },
 {
  "id": "small-fees",
  "w": 3,
  "d": 3,
  "f": "carousel",
  "p": "chart",
  "theme": "sand",
  "urls": [
   "fees"
  ],
  "title": "What small fees cost over 20 years",
  "slides": [
   {
    "big": 1,
    "h": "A 1% fee does not cost 1%."
   },
   {
    "h": "Take $100,000 and leave it for 20 years.",
    "b": "Say it grows 4% a year before fees. This is the SEC’s own example.",
    "src": "Source: SEC, Investor.gov. A hypothetical example, not a forecast."
   },
   {
    "h": "Only the yearly fee changes",
    "bars": [
     [
      "0.25% a year",
      208,
      "$208,000"
     ],
     [
      "0.50% a year",
      198,
      "$198,000"
     ],
     [
      "1.00% a year",
      179,
      "$179,000"
     ]
    ],
    "src": "Source: SEC, Investor.gov. Hypothetical, approximate values."
   },
   {
    "lab": "The gap between 0.25% and 1%",
    "num": "$29,000",
    "b": "The fee takes money, and then it takes the growth on that money.",
    "src": "Source: SEC, Investor.gov. Hypothetical, approximate values."
   },
   {
    "h": "Two questions for any fee",
    "steps": [
     [
      "What do I pay each year, in dollars?",
      "Percentages make large numbers look small."
     ],
     [
      "Does it grow when my account grows?",
      "Some fees do. Some do not."
     ]
    ]
   },
   {
    "end": 1,
    "h": "Ask for the number in dollars.",
    "b": "New posts every week on markets, investing and retirement.\ntailortrade.io"
   }
  ],
  "ig": "Most people know their fee as a percentage. Ask for it in dollars.\n\nHere is a hypothetical example from the SEC: $100,000 grows 4% a year for 20 years. With a 0.25% yearly fee, it ends near $208,000. With a 1% fee, it ends near $179,000.\n\nThat is about $29,000 apart, from three quarters of one percent.\n\nDo you know yours in dollars?",
  "li": "The SEC has a simple hypothetical example that is worth seeing once.\n\n$100,000, growing 4% a year for 20 years:\n\nWith a 0.25% yearly fee: about $208,000\nWith a 0.50% yearly fee: about $198,000\nWith a 1.00% yearly fee: about $179,000\n\nA fee takes money, and then it takes the growth that money would have earned.\n\nGood help can be worth paying for. It is easier to judge when you know the cost in dollars per year.\n\nDo you know yours?",
  "x": "$100,000 growing 4% a year for 20 years, by yearly fee:\n\n0.25%: about $208,000\n0.50%: about $198,000\n1.00%: about $179,000\n\nA hypothetical example from the SEC’s Investor.gov.",
  "tt": "A 1% fee does not cost 1%.",
  "tags": [
   "investing",
   "fees",
   "retirementplanning",
   "personalfinance"
  ]
 },
 {
  "id": "franklin-leak",
  "w": 3,
  "d": 4,
  "f": "card",
  "p": "quote",
  "urls": [
   "franklin"
  ],
  "title": "Franklin on small leaks",
  "slides": [
   {
    "q": "“A small leak will sink a great ship.”",
    "by": "Benjamin Franklin, Poor Richard’s Almanack, 1745"
   }
  ],
  "ig": "Benjamin Franklin never saw a streaming subscription. He understood them anyway.\n\n“A small leak will sink a great ship.” He printed that in 1745.\n\nTry it this weekend: open last month’s statement and look for one charge you forgot about.\n\nWhat did you find?",
  "li": "“A small leak will sink a great ship.” Benjamin Franklin printed that in 1745.\n\nIt holds up well. The costs that do the most damage over 20 years are often small enough to ignore: a fee, a forgotten subscription, a rate nobody checked.\n\nOne useful habit is to pick a single recurring cost each month and look at what it adds up to in a year.\n\nWhich one would you check first?",
  "x": "“A small leak will sink a great ship.”\n\nBenjamin Franklin, 1745. He would have had thoughts about subscriptions.",
  "tt": "Benjamin Franklin on small costs, 1745.",
  "tags": [
   "quotes",
   "personalfinance",
   "moneytips"
  ]
 },
 {
  "id": "volatility",
  "w": 4,
  "d": 0,
  "f": "carousel",
  "p": "chart",
  "urls": [],
  "title": "What volatility means",
  "slides": [
   {
    "big": 1,
    "h": "What is volatility?"
   },
   {
    "h": "It is how far prices move, up and down.",
    "b": "Both directions count. A fast climb is volatile too."
   },
   {
    "h": "Same start. Same finish. Different ride.",
    "chart": "vol",
    "src": "Illustration only. Not real investments."
   },
   {
    "h": "It is not the same thing as loss.",
    "steps": [
     [
      "Volatility",
      "The price moves around while you own it."
     ],
     [
      "A realized loss",
      "You sell for less than you paid."
     ]
    ],
    "b": "One can lead to the other, often because the ride got too rough."
   },
   {
    "h": "The question is whether you can stay on for the ride.",
    "b": "That depends mostly on when you need the money."
   },
   {
    "end": 1,
    "h": "One plain explanation at a time.",
    "b": "New posts every week on markets, investing and retirement.\ntailortrade.io"
   }
  ],
  "ig": "“Volatile” gets used as a polite word for “falling.” It means something else.\n\nVolatility is how far prices move, in both directions. A fast climb is volatile too.\n\nTwo investments can start and finish in the same place and feel completely different along the way.\n\nSwipe to the third slide. Which line would you have stayed with?",
  "li": "Volatility and loss are often used as if they mean the same thing.\n\nVolatility is how far a price moves, up or down, while you own something. A realized loss is what happens when you sell for less than you paid.\n\nOne can lead to the other. A rough ride pushes people to sell at a bad moment.\n\nSo a useful question is less “how volatile is this?” and more “when do I need this money, and can I leave it alone until then?”",
  "x": "Volatility is how far prices move, up and down.\n\nIt is not the same as a loss. But a rough enough ride can turn one into the other, if it pushes you to sell.",
  "tt": "Volatility does not mean what most people think.",
  "tags": [
   "volatility",
   "investing",
   "stockmarket"
  ]
 },
 {
  "id": "part-b-2027",
  "w": 4,
  "d": 1,
  "f": "card",
  "p": "data",
  "urls": [
   "partb"
  ],
  "title": "Medicare Part B in 2027",
  "slides": [
   {
    "lab": "The standard Medicare Part B premium in 2027",
    "num": "$209.40",
    "b": "a month. People with higher incomes pay more, based on their tax return from two years earlier.",
    "src": "Source: Centers for Medicare & Medicaid Services, Federal Register."
   }
  ],
  "ig": "$209.40 a month. That is the standard Medicare Part B premium for 2027.\n\nPeople with higher incomes pay more. The surprise is which income counts: Medicare usually looks at your tax return from two years ago.\n\nSo a large withdrawal or a home sale at 63 can show up in your premium at 65.\n\nDo you know someone turning 63 this year? Send them this.",
  "li": "The standard Medicare Part B premium is $209.40 a month in 2027.\n\nHigher earners pay more, and Medicare usually uses the tax return from two years earlier to decide.\n\nThat makes 63 a more important tax year than most people expect. A large withdrawal, a Roth conversion or a property sale that year can raise premiums at 65.\n\nIt is a good thing to raise with a tax professional before the year closes, not after.",
  "x": "The standard Medicare Part B premium is $209.40 a month in 2027.\n\nHigher earners pay more, usually based on their tax return from two years ago.\n\nSo income at 63 can affect premiums at 65.",
  "tt": "Your income at 63 can change your Medicare bill at 65.",
  "tags": [
   "medicare",
   "retirementplanning",
   "over60"
  ]
 },
 {
  "id": "best-days",
  "w": 4,
  "d": 2,
  "f": "video",
  "p": "chart",
  "urls": [
   "jpmRet"
  ],
  "title": "Missing the ten best days",
  "slides": [
   {
    "big": 1,
    "h": "Miss ten days. See what happens.",
    "sec": 3.6
   },
   {
    "h": "Twenty years. $10,000 in the S&P 500.",
    "b": "January 2006 to December 2025.",
    "src": "Source: J.P. Morgan Guide to Retirement.",
    "sec": 4.2
   },
   {
    "h": "Where it ended",
    "bars": [
     [
      "Invested the whole time",
      80619,
      "$80,619"
     ],
     [
      "Missed the 10 best days",
      35866,
      "$35,866",
      0
     ]
    ],
    "src": "Source: J.P. Morgan Guide to Retirement. Jan 2, 2006 to Dec 31, 2025.",
    "sec": 5.5
   },
   {
    "lab": "Six of those ten best days came within",
    "num": "2 weeks",
    "b": "of one of the ten worst days.",
    "src": "Source: J.P. Morgan Guide to Retirement. Jan 2, 2006 to Dec 31, 2025.",
    "sec": 5
   },
   {
    "h": "The best days hide next to the worst ones.",
    "b": "Missing the worst days would have helped, too. Nobody gets either list in advance.",
    "sec": 5
   },
   {
    "end": 1,
    "h": "Plain facts about markets, every week.",
    "b": "tailortrade.io",
    "sec": 4.5
   }
  ],
  "ig": "The market’s best days tend to hide next to its worst ones.\n\n$10,000 in the S&P 500 from 2006 to 2025 grew to $80,619. Take away only the ten best days and it was $35,866.\n\nSix of those ten days came within two weeks of the ten worst. Anyone who sold after a terrible day risked missing a great one.\n\nMissing the worst days would have helped, too. Nobody gets either list in advance.",
  "li": "$10,000 invested in the S&P 500 from January 2006 to December 2025 grew to $80,619.\n\nWithout the ten best days, it grew to $35,866.\n\nThe more useful detail is where those days were. Six of the ten best came within two weeks of the ten worst.\n\nThe fair counterpoint: missing the worst days would have helped, too. But nobody receives either list in advance, which is a good argument for deciding how you will behave before the bad days come.",
  "x": "$10,000 in the S&P 500, 2006 to 2025:\n\nInvested throughout: $80,619\nWithout the 10 best days: $35,866\n\nSix of those ten came within two weeks of the ten worst. Missing the worst days would have helped, too.\n\nSource: J.P. Morgan.",
  "tt": "What if you missed the ten best days in 20 years?",
  "tags": [
   "investing",
   "stockmarket",
   "sp500"
  ]
 },
 {
  "id": "sipc-fdic",
  "w": 4,
  "d": 3,
  "f": "carousel",
  "p": "data",
  "urls": [
   "sipc",
   "fdic"
  ],
  "title": "What SIPC and FDIC protect",
  "slides": [
   {
    "big": 1,
    "h": "What if your brokerage failed?"
   },
   {
    "h": "SIPC covers brokerage accounts.",
    "rows": [
     [
      "Limit per customer",
      "$500,000"
     ],
     [
      "Cash within that",
      "$250,000"
     ]
    ],
    "b": "It steps in when a member brokerage fails and customer assets are missing.",
    "src": "Source: SIPC."
   },
   {
    "h": "It does not cover a falling market.",
    "b": "If your investments lose value, SIPC does not make up the difference.",
    "src": "Source: SIPC."
   },
   {
    "h": "FDIC covers bank deposits.",
    "rows": [
     [
      "Per depositor, per bank",
      "$250,000"
     ]
    ],
    "b": "For each ownership category. Checking, savings and CDs count. Stocks and funds do not.",
    "src": "Source: FDIC."
   },
   {
    "h": "Two things to check this week",
    "steps": [
     [
      "Is my brokerage a SIPC member?",
      "Search the member list at sipc.org."
     ],
     [
      "Is my cash in a bank or a fund?",
      "The protection is different for each."
     ]
    ]
   },
   {
    "end": 1,
    "h": "Know what is protected, and what is not.",
    "b": "New posts every week on markets, investing and retirement.\ntailortrade.io"
   }
  ],
  "ig": "If your brokerage failed, what would be covered?\n\nSIPC protects your brokerage account if the brokerage fails and assets go missing: up to $500,000, including up to $250,000 in cash.\n\nIt does not cover a falling market.\n\nSave this one, then look up your brokerage at sipc.org.",
  "li": "SIPC and FDIC logos sit at the bottom of a lot of financial websites. They cover different things.\n\nSIPC: up to $500,000 per customer, including $250,000 in cash, if a member brokerage fails and customer assets are missing. It does not cover investment losses.\n\nFDIC: up to $250,000 per depositor, per insured bank, for each ownership category. It covers deposits, not investments.\n\nIf you hold cash at a brokerage, it is worth finding out which of the two applies. It depends on where that cash is kept overnight.",
  "x": "SIPC: up to $500,000 if your brokerage fails and assets are missing. Includes up to $250,000 in cash. Does not cover market losses.\n\nFDIC: up to $250,000 per depositor, per bank, per ownership category. Does not cover investments.",
  "tt": "What happens to your money if your brokerage fails?",
  "tags": [
   "personalfinance",
   "investing",
   "retirement"
  ]
 },
 {
  "id": "rule-of-72",
  "w": 4,
  "d": 4,
  "f": "card",
  "p": "tool",
  "urls": [],
  "title": "The rule of 72",
  "slides": [
   {
    "h": "Money growing 6% a year doubles in about 12 years.",
    "b": "Divide 72 by the yearly growth rate. The answer is roughly how many years it takes to double.",
    "rows": [
     [
      "72 ÷ 3",
      "24 years"
     ],
     [
      "72 ÷ 6",
      "12 years"
     ],
     [
      "72 ÷ 9",
      "8 years"
     ]
    ],
    "src": "Arithmetic, not a forecast. Real returns vary and can be negative."
   }
  ],
  "ig": "You can do this one in your head: divide 72 by the growth rate.\n\nAt 6% a year, money doubles in about 12 years. At 3%, it takes about 24.\n\nIt works on prices, too. At 4% inflation, the cost of living doubles in about 18 years.\n\nIt is arithmetic, not a forecast. Real returns move around and can be negative.",
  "li": "The rule of 72 is the most useful piece of mental math in personal finance.\n\nDivide 72 by a yearly growth rate to estimate how many years it takes to double.\n\nAt 3%: 24 years\nAt 6%: 12 years\nAt 9%: 8 years\n\nIt works in reverse as well. If prices rise 4% a year, the cost of living doubles in about 18 years. For someone retiring at 62, that is age 80.\n\nIt is arithmetic and not a forecast. Real returns vary, and some years are negative.",
  "x": "The rule of 72: divide 72 by the yearly growth rate to see roughly how many years it takes to double.\n\n3%: 24 years\n6%: 12 years\n9%: 8 years\n\nArithmetic, not a forecast.",
  "tt": "The rule of 72, in one card.",
  "tags": [
   "personalfinance",
   "investing",
   "moneytips"
  ]
 },
 {
  "id": "claiming-ages",
  "w": 5,
  "d": 0,
  "f": "carousel",
  "p": "chart",
  "urls": [
   "ssaEarly",
   "ssaLate"
  ],
  "title": "Social Security at 62, 67 or 70",
  "slides": [
   {
    "big": 1,
    "h": "62, 67 or 70?"
   },
   {
    "h": "The size of the check depends on when you start.",
    "bars": [
     [
      "Start at 62",
      70,
      "70%",
      0
     ],
     [
      "Start at 67",
      100,
      "100%"
     ],
     [
      "Start at 70",
      124,
      "124%"
     ]
    ],
    "src": "Source: Social Security Administration. Share of your full benefit, for people born in 1960 or later."
   },
   {
    "h": "If your full benefit were $2,000 a month",
    "rows": [
     [
      "Start at 62",
      "$1,400"
     ],
     [
      "Start at 67",
      "$2,000"
     ],
     [
      "Start at 70",
      "$2,480"
     ]
    ],
    "b": "Before yearly cost-of-living increases.",
    "src": "Example based on Social Security Administration percentages."
   },
   {
    "h": "Bigger is not always better.",
    "steps": [
     [
      "Starting early",
      "Smaller checks, for more years."
     ],
     [
      "Starting late",
      "Larger checks, for fewer years."
     ]
    ],
    "b": "Health, work, a spouse and other savings all matter."
   },
   {
    "h": "After 70, waiting adds nothing.",
    "b": "The credit for waiting ends at 70. Yearly cost-of-living increases continue.",
    "src": "Source: Social Security Administration."
   },
   {
    "end": 1,
    "h": "See your own number.",
    "b": "Your estimate is in your account at ssa.gov.\nFollow TailorTrade for more."
   }
  ],
  "ig": "Same person. Same career. $1,400 a month or $2,480.\n\nTake someone born in 1960 or later with a full benefit of $2,000 at 67. Starting at 62 makes it $1,400. Waiting until 70 makes it $2,480.\n\nNeither is automatically right. Early means smaller checks for more years. Late means larger checks for fewer.\n\nComment NUMBERS for our free one-page sheet with the key ages and 2027 figures.",
  "li": "For people born in 1960 or later, the starting age changes a Social Security check for life:\n\nAt 62: 70% of the full benefit\nAt 67: 100%\nAt 70: 124%\n\nOn a $2,000 full benefit, that is $1,400, $2,000 or $2,480 a month before cost-of-living increases.\n\nThe right answer depends on health, whether you still work, a spouse’s benefit and what else you have saved. It is one of the few retirement decisions that is hard to undo.\n\nWhat would you want to know before choosing?",
  "x": "Social Security, for people born in 1960 or later:\n\nStart at 62: 70% of your full benefit\nStart at 67: 100%\nStart at 70: 124%\n\nAfter 70, waiting adds nothing.\n\nSource: SSA.",
  "tt": "Social Security at 62, 67 or 70: what changes.",
  "tags": [
   "socialsecurity",
   "retirementplanning",
   "over60"
  ]
 },
 {
  "id": "stop-order",
  "w": 5,
  "d": 1,
  "f": "card",
  "p": "tool",
  "urls": [
   "stop"
  ],
  "title": "A stop order does not promise a price",
  "slides": [
   {
    "h": "A stop order does not promise a price.",
    "steps": [
     [
      "You set a stop at $45",
      "It sits and waits."
     ],
     [
      "The price drops to $45",
      "It turns into a market order."
     ],
     [
      "The sale might fill at $43",
      "In a fast market, the next price can be lower."
     ]
    ],
    "src": "Source: SEC, Investor.gov. Prices are examples only."
   }
  ],
  "ig": "A stop order at $45 can sell at $43.\n\nPeople often read “stop” as “my floor.” It is closer to a trigger. When the price touches your stop, the order becomes a market order and takes the next available price.\n\nOn a calm day, that is usually close. On a fast one, it can be well below.\n\nComment ORDERS and we will send you our free guide to all four order types.",
  "li": "A stop order is often described as a floor under a position. It is really a trigger.\n\nWhen the price reaches your stop, the order becomes a market order. It then fills at the next available price, which can be well below the stop if the market is moving quickly or opens lower overnight.\n\nA stop-limit order sets a minimum price, but then the order might not fill at all.\n\nEvery order type gives something up. It helps to know what before you need it.",
  "x": "A stop order works like a trigger.\n\nWhen the price hits your stop, it becomes a market order and takes the next available price. In a fast market, that can be well below your stop.",
  "tt": "A stop order at $45 can sell at $43. Here is why.",
  "tags": [
   "investingforbeginners",
   "stockmarket",
   "investing"
  ]
 },
 {
  "id": "crash-2008",
  "w": 5,
  "d": 2,
  "f": "video",
  "p": "chart",
  "urls": [
   "fed08",
   "npr"
  ],
  "title": "How long 2008 took to recover",
  "slides": [
   {
    "big": 1,
    "h": "How long did 2008 last?",
    "sec": 3.4
   },
   {
    "h": "From high, to low, and back",
    "chart": "y2008",
    "src": "S&P 500 closing levels, price only. Quarter ends, plus the high and low.",
    "sec": 7
   },
   {
    "lab": "From the high to the low, it fell",
    "num": "57%",
    "src": "Source: S&P 500 closing levels, price only, October 9, 2007 to March 9, 2009.",
    "sec": 4
   },
   {
    "lab": "Time to get back to the old high",
    "num": "5½ years",
    "b": "It got there in March 2013, not counting dividends.",
    "src": "Source: S&P 500 closing levels, reported by NPR, March 28, 2013.",
    "sec": 4.8
   },
   {
    "h": "When would you have needed the money?",
    "b": "That question matters more than the drop itself.",
    "sec": 4.6
   },
   {
    "end": 1,
    "h": "Plain facts about markets, every week.",
    "b": "tailortrade.io",
    "sec": 4.5
   }
  ],
  "ig": "57% down. Five and a half years to get back.\n\nThat was the S&P 500 from October 2007 to March 2013, not counting dividends.\n\nIf you were 45, it was a hard stretch. If you were 64 and about to retire, it was a different story, because you may have needed to sell on the way.\n\nSame market, different timeline. When will you need yours?",
  "li": "From October 2007 to March 2009, the S&P 500 fell about 57%. It closed back above its old high in March 2013, about five and a half years after the peak, not counting dividends.\n\nThe same event meant different things to different people. Someone with 20 years to go could wait. Someone drawing an income may have had to sell some on the way down.\n\nThat is why “how much could it fall?” is only half of the question. The other half is “when will I need it?”",
  "x": "The S&P 500 fell about 57% from October 2007 to March 2009.\n\nIt took about five and a half years from the peak to get back to the old high, not counting dividends.\n\nWhen you need the money matters as much as how far it falls.",
  "tt": "How long did the market take to recover from 2008?",
  "tags": [
   "stockmarket",
   "investing",
   "retirement",
   "sp500"
  ]
 },
 {
  "id": "ten-questions",
  "w": 5,
  "d": 3,
  "f": "carousel",
  "p": "tool",
  "urls": [],
  "title": "Ten questions to ask first",
  "slides": [
   {
    "big": 1,
    "h": "Ten questions to ask first"
   },
   {
    "h": "About your money",
    "steps": [
     [
      "Where does my money sit?",
      "Look for your own account, in your own name."
     ],
     [
      "Who can move it?",
      "The best answer is “only you.”"
     ]
    ]
   },
   {
    "h": "About the method",
    "steps": [
     [
      "What are the rules?",
      "Ask for them in plain words."
     ],
     [
      "What happens in a bad market?",
      "Every method has one."
     ]
    ]
   },
   {
    "h": "About the results",
    "steps": [
     [
      "Are they real or simulated?",
      "A backtest is not a track record."
     ],
     [
      "What was the worst stretch?",
      "Ask for this before the best one."
     ]
    ]
   },
   {
    "h": "About the people",
    "steps": [
     [
      "Who runs it? Are they registered?",
      "Look them up at Investor.gov."
     ],
     [
      "How are they paid if I say yes?",
      "Ask about commissions and referrals."
     ]
    ]
   },
   {
    "h": "About leaving",
    "steps": [
     [
      "What does it cost, in dollars?",
      "All of it, for a full year."
     ],
     [
      "How do I stop?",
      "It should be simple, and in writing."
     ]
    ]
   },
   {
    "end": 1,
    "h": "Ask us these too.",
    "b": "All ten are on a free one-page sheet.\ntailortrade.io"
   }
  ],
  "ig": "“What was your worst stretch?” Ask that before you ask about the best one.\n\nSwipe for ten questions that work on any newsletter, app, course or system, including ours.\n\nWe are not a registered investment adviser, so ask us why. We should have a clear answer, and so should everyone else.\n\nComment QUESTIONS and we will send you the list on one page.",
  "li": "We are building an investing system, so here are the questions we think you should ask one.\n\nWhere does my money sit, and who can move it?\nWhat are the rules, in plain words?\nWho runs it, and are they registered?\nHow are they paid if I say yes?\nAre the results real or simulated?\nWhat was the worst stretch?\nWhat does it cost for a full year, in dollars?\nHow do I stop?\n\nThey work on newsletters, apps, courses and advisers. They work on us, too. TailorTrade is not a registered investment adviser, and you should ask us what that means.\n\nWhat would you add?",
  "x": "Before you follow any investing system, ask:\n\nWhere does my money sit?\nWho can move it?\nWho runs it? Are they registered?\nHow are they paid?\nAre the results real or simulated?\nWhat does it cost in dollars?\nHow do I stop?\n\nAsk us, too.",
  "tt": "Ask these before you follow any investing system. Including ours.",
  "tags": [
   "investing",
   "personalfinance",
   "retirementplanning"
  ]
 },
 {
  "id": "seneca-harbor",
  "w": 5,
  "d": 4,
  "f": "card",
  "p": "quote",
  "urls": [
   "seneca"
  ],
  "title": "Seneca on having a plan",
  "slides": [
   {
    "q": "“When a man does not know what harbour he is making for, no wind is the right wind.”",
    "by": "Seneca, Letters to Lucilius. Translated by Richard Gummere."
   }
  ],
  "ig": "Seneca wrote this almost 2,000 years ago, and it still fits a retirement account.\n\nIf you have not decided where you are going, every headline feels like a reason to turn.\n\nWrite your harbor down in one sentence: what is the money for, and when will you need it?\n\nSave this for the next noisy week.",
  "li": "“When a man does not know what harbour he is making for, no wind is the right wind.” Seneca wrote that almost 2,000 years ago.\n\nMarkets are the wind. The harbor is what the money is for, and when you will need it.\n\nMost people can tell you how their account did last month. Fewer can finish this sentence: “This money is for…”\n\nCan you finish it in ten words?",
  "x": "“When a man does not know what harbour he is making for, no wind is the right wind.”\n\nSeneca, almost 2,000 years ago.\n\nWhat is your money for? Try it in ten words.",
  "tt": "Seneca on having a plan.",
  "tags": [
   "quotes",
   "stoicism",
   "retirementplanning"
  ]
 },
 {
  "id": "rmd",
  "w": 6,
  "d": 0,
  "f": "carousel",
  "p": "tool",
  "urls": [
   "rmd",
   "rmd75"
  ],
  "title": "Required withdrawals in plain English",
  "slides": [
   {
    "big": 1,
    "h": "The IRS wants its turn."
   },
   {
    "h": "At some point, you must take money out.",
    "b": "It is called a required minimum distribution. You put off the tax for decades in a traditional IRA or 401(k). This is when some of it comes due."
   },
   {
    "h": "When it starts",
    "rows": [
     [
      "Now",
      "Age 73"
     ],
     [
      "Born in 1960 or later",
      "Age 75"
     ]
    ],
    "b": "The first one can wait until April 1 of the next year. After that, the deadline is December 31.",
    "src": "Source: IRS."
   },
   {
    "h": "How the amount is set",
    "steps": [
     [
      "Take your balance",
      "As of December 31 of last year."
     ],
     [
      "Divide by a number from an IRS table",
      "It is based on your age."
     ],
     [
      "That is the least you must take",
      "You can always take more."
     ]
    ],
    "src": "Source: IRS."
   },
   {
    "h": "Missing it is expensive.",
    "rows": [
     [
      "Tax on what you missed",
      "25%"
     ],
     [
      "If you fix it in time",
      "10%"
     ]
    ],
    "b": "Roth IRAs have no required withdrawals while the owner is alive.",
    "src": "Source: IRS."
   },
   {
    "end": 1,
    "h": "Know your year before it arrives.",
    "b": "The key ages are on our free one-page sheet.\ntailortrade.io"
   }
  ],
  "ig": "Forget one withdrawal in your 70s and the tax can be 25% of what you missed.\n\nIt is called a required minimum distribution. It applies to traditional IRAs and most workplace plans. Some people who are still working can wait on that employer’s plan.\n\nIt starts at 73 now, and at 75 if you were born in 1960 or later.\n\nDo you have a parent in their early 70s? Ask if theirs is set up. It is a kind question.\n\nComment NUMBERS for our free sheet with the key ages.",
  "li": "Required minimum distributions, in short:\n\nWhat: the least you must withdraw each year from a traditional IRA or most workplace plans.\nWhen: from age 73 now, or 75 for people born in 1960 or later.\nHow much: last year’s December 31 balance, divided by a number from an IRS table.\nIf you miss it: a tax of up to 25% of the amount you missed, or 10% if it is corrected in time.\n\nDelaying the first one to April 1 of the next year is allowed. It also means two taxable withdrawals in the same year, which surprises people.\n\nWorth a conversation with a tax professional the year before, not the year of.",
  "x": "Required withdrawals from a traditional IRA or 401(k):\n\nStart at 73 now\nStart at 75 if you were born in 1960 or later\nMiss one, and the tax is up to 25% of what you missed\n\nSource: IRS.",
  "tt": "At some point, the IRS makes you take money out.",
  "tags": [
   "rmd",
   "retirementplanning",
   "ira",
   "over60"
  ]
 },
 {
  "id": "super-catch-up",
  "w": 6,
  "d": 1,
  "f": "card",
  "p": "data",
  "urls": [
   "irs"
  ],
  "title": "The most a 60 to 63 year old can put in",
  "slides": [
   {
    "lab": "The most someone aged 60 to 63 can put in a 401(k) in 2027",
    "num": "$37,250",
    "b": "$25,500, plus a larger catch-up of $11,750. The plan has to offer it.",
    "src": "Source: IRS, November 2026. Employee contributions only."
   }
  ],
  "ig": "For four birthdays, the 401(k) limit jumps.\n\nIf you turn 60, 61, 62 or 63 in 2027, you can put in up to $37,250. At 64, it goes back to the regular catch-up.\n\nYour plan has to offer it, and it may not happen automatically. If your 2026 wages there were above $155,000, the catch-up generally has to be Roth. HR can tell you.\n\nSend this to someone turning 60.",
  "li": "There is a four-year window that many people never hear about.\n\nIn 2027, someone who turns 60, 61, 62 or 63 can contribute up to $37,250 to a 401(k): the $25,500 limit plus a larger catch-up of $11,750.\n\nAt 64, the catch-up drops back to the regular amount.\n\nTwo things to ask HR: does our plan offer the higher catch-up, and do I need to change my election to use it? If your 2026 wages there were above $155,000, the catch-up generally has to be Roth.",
  "x": "Turning 60, 61, 62 or 63 in 2027?\n\nYour 401(k) limit can be $37,250.\n\nAt 64, the catch-up goes back to the regular amount. Your plan has to offer it, so ask HR.\n\nSource: IRS.",
  "tt": "For four birthdays, your 401(k) limit jumps.",
  "tags": [
   "401k",
   "over60",
   "retirementplanning"
  ]
 },
 {
  "id": "cash-months",
  "w": 6,
  "d": 2,
  "f": "video",
  "p": "tool",
  "urls": [],
  "theme": "paper",
  "title": "How long would your cash last?",
  "slides": [
   {
    "big": 1,
    "h": "How long would your cash last?",
    "sec": 3.2
   },
   {
    "h": "Step one: what do you spend in a month?",
    "b": "Housing, food, insurance, everything.",
    "sec": 4.4
   },
   {
    "h": "Step two: divide your cash by that number.",
    "rows": [
     [
      "Cash",
      "$24,000"
     ],
     [
      "Monthly spending",
      "$4,000"
     ],
     [
      "Your number",
      "6 months"
     ]
    ],
    "src": "Example figures.",
    "sec": 6
   },
   {
    "lab": "In this example, the cash lasts",
    "num": "6 months",
    "src": "Example figures.",
    "sec": 3.6
   },
   {
    "h": "Knowing it makes the next decision easier.",
    "b": "Check it once a year, or when your spending changes.",
    "sec": 4.6
   },
   {
    "end": 1,
    "h": "What is your number?",
    "b": "tailortrade.io",
    "sec": 4.5
   }
  ],
  "ig": "Here is a two-minute exercise that most people have never done.\n\n1. Add up what you spend in a month.\n2. Divide your cash by it.\n\n$24,000 in cash and $4,000 a month in spending is six months.\n\nThere is no perfect answer. It depends on your job, your health and who relies on you. But it is hard to plan without knowing it.\n\nSave this and try it tonight.",
  "li": "A useful number that rarely appears on a statement: how many months your cash would last.\n\nCash, divided by monthly spending. $24,000 and $4,000 a month is six months.\n\nThe right number is different for someone with a steady paycheck, someone who is self-employed, and someone five years into retirement.\n\nIt takes two minutes to work out. Have you done it this year?",
  "x": "A number worth knowing:\n\nYour cash ÷ what you spend in a month = how many months it would last.\n\n$24,000 ÷ $4,000 = 6 months.\n\nWhat is yours?",
  "tt": "How long would your cash last? Work it out in two steps.",
  "tags": [
   "emergencyfund",
   "personalfinance",
   "moneytips"
  ]
 },
 {
  "id": "cash-has-a-job",
  "w": 6,
  "d": 3,
  "f": "carousel",
  "p": "tool",
  "urls": [
   "cpi",
   "cpiHist"
  ],
  "title": "The jobs cash does",
  "slides": [
   {
    "big": 1,
    "h": "What is your cash for?"
   },
   {
    "h": "Job one: it is there.",
    "b": "A roof, a car, a hospital bill. Cash pays today, whatever the market did this morning."
   },
   {
    "h": "Job two: it buys time.",
    "b": "If you can live on cash for a while, you do not have to sell investments when they are down."
   },
   {
    "h": "Job three: it gives you a choice.",
    "b": "When prices fall, cash can leave you with more options."
   },
   {
    "h": "The weakness is time.",
    "rows": [
     [
      "$10,000 in January 2016",
      "$10,000"
     ],
     [
      "What it bought by January 2026",
      "$7,284"
     ]
    ],
    "src": "Source: U.S. Bureau of Labor Statistics, CPI-U."
   },
   {
    "end": 1,
    "h": "Give every dollar a job.",
    "b": "New posts every week on markets, investing and retirement.\ntailortrade.io"
   }
  ],
  "ig": "What is your cash for?\n\nCash does three jobs well. It is there when life happens. It buys you time when markets fall. It gives you a choice when prices drop.\n\nIts weakness is time. $10,000 from 2016 bought $7,284 worth by 2026.\n\nWhich job is yours doing?",
  "li": "Cash gets called “safe” or “lazy,” depending on the year. It is more useful to ask what job it is doing.\n\nJob one: paying for life, whatever the market did today.\nJob two: buying time, so you are not forced to sell when prices are down.\nJob three: giving you a choice when prices fall.\n\nIts weakness is time. $10,000 held from January 2016 had the buying power of $7,284 by January 2026.\n\nCan you name the job each part of your cash is doing?",
  "x": "Cash has three jobs:\n\nIt pays for life.\nIt buys time when markets fall.\nIt gives you a choice when prices drop.\n\nAnd one weakness: the longer it sits, the less it tends to buy.",
  "tt": "Cash has three jobs. And one weakness.",
  "tags": [
   "savings",
   "personalfinance",
   "investing",
   "inflation"
  ]
 }
];
const SHORT = "TailorTrade is not a registered investment adviser. This is general education. Investing involves risk, including the loss of money.";
const PLATFORMS = {"ig":{"name":"Instagram and Facebook","max":2200,"tags":1},"li":{"name":"LinkedIn","max":3000,"tags":0},"x":{"name":"X","max":280,"tags":0},"tt":{"name":"TikTok and YouTube Shorts","max":2200,"tags":1}};
function caption(p, k) {
  let t = p[k] || '';
  if (k === 'x') return t;
  t += '\n\n' + SHORT;
  if (PLATFORMS[k].tags && p.tags && p.tags.length) t += '\n\n' + p.tags.slice(0, 5).map(h => '#' + h).join(' ');
  return t;
}
