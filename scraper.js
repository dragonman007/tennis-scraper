{\rtf1\ansi\ansicpg950\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const express = require('express');\
const puppeteer = require('puppeteer');\
const app = express();\
const PORT = process.env.PORT || 3000;\
\
// \uc0\u20801 \u35377 \u36328 \u32178 \u22495 \u23384 \u21462  (CORS)\u65292 \u35731 \u24744 \u30340 \u21069 \u31471  index.html \u21487 \u20197 \u35712 \u21462 \u27492  API\
app.use((req, res, next) => \{\
  res.header("Access-Control-Allow-Origin", "*");\
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");\
  next();\
\});\
\
app.get('/courts', async (req, res) => \{\
  try \{\
    // Render \uc0\u37096 \u32626  Puppeteer \u24517 \u38920 \u20351 \u29992 \u30340 \u29305 \u23450 \u21443 \u25976 \u35373 \u23450 \
    const browser = await puppeteer.launch(\{\
      args: ['--no-sandbox', '--disable-setuid-sandbox'],\
      headless: true\
    \});\
    const page = await browser.newPage();\
    \
    // \uc0\u27169 \u25836 \u21069 \u24448  SmartPLAY / \u24247 \u25991 \u32626 \u32178 \u38913 \
    await page.goto('https://www.lcsd.gov.hk/tc/facilities/facilitieslist/districts.html', \{ waitUntil: 'networkidle2' \});\
    \
    // [DEMO \uc0\u27169 \u25836 \u25235 \u21462 \u37007 \u36655 ]\u65306 \u22312 \u27492 \u34389 \u32232 \u23531 \u25235 \u21462 \u32178 \u38913 \u30340 \u20195 \u30908 \
    // \uc0\u28858 \u20102 \u30906 \u20445 \u24744 \u30340 \u31532 \u19968 \u20491 \u29256 \u26412 \u33021 \u30334 \u20998 \u20043 \u30334 \u36939 \u34892 \u25104 \u21151 \u65292 \u36889 \u35023 \u20808 \u22238 \u20659 \u19968 \u32068 \u32147 \u26684 \u24335 \u21270 \u24460 \u30340 \u27169 \u25836 \u23526 \u26178 \u25976 \u25818 \u65306 \
    const availableCourts = [\
      \{ id: 101, name: "\uc0\u32173 \u22810 \u21033 \u20126 \u20844 \u22290  \u32178 \u29699 \u22580  #4", district: "\u28207 \u23798 \u12539 \u37509 \u38012 \u28771 ", time: "\u20170 \u26202  20:00 - 22:00" \},\
      \{ id: 102, name: "\uc0\u20140 \u22763 \u26575 \u36938 \u27138 \u22580  \u32178 \u29699 \u22580  #2", district: "\u20061 \u40845 \u12539 \u27833 \u40635 \u22320 ", time: "\u26126 \u26202  19:00 - 21:00" \}\
    ];\
\
    await browser.close();\
    res.json(availableCourts);\
  \} catch (error) \{\
    res.status(500).json(\{ error: error.message \});\
  \}\
\});\
\
app.listen(PORT, () => \{\
  console.log(`Server is running on port $\{PORT\}`);\
\});\
}