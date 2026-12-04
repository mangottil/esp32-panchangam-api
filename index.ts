import express, { Request, Response } from 'express';
import axios from 'axios';

const app = express();
app.use(express.json());

const nakshatraMap: { [key: string]: string } = {
    "Ashwini": "അശ്വതി", "Bharani": "ഭരണി", "Krittika": "കാർത്തിക", "Kritika": "കാർത്തിക",
    "Rohini": "രോഹിണി", "Mrigashirsha": "മകയിരം", "Ardra": "തിരുവാതിര",
    "Punarvasu": "പുണർതം", "Pushya": "പൂയം", "Ashlesha": "ആയില്യം",
    "Magha": "മകം", "Purva Phalguni": "പൂരം", "Poorva Phalguni": "പൂരം",
    "Uttara Phalguni": "ഉത്രം", "Hasta": "അത്തം", "Chitra": "ചിത്തിര",
    "Swati": "ചോതി", "Vishakha": "വിശാഖം", "Anuradha": "അനിഴം",
    "Jyeshtha": "തൃക്കേട്ട", "Mula": "മൂലം", "Moola": "മൂലം",
    "Purva Ashadha": "പൂരാടം", "Poorva Ashadha": "പൂരാടം",
    "Uttara Ashadha": "ഉത്രാടം", "Shravana": "തിരുവോണം", "Dhanishta": "അവിട്ടം",
    "Shatabhisha": "ചതയം", "Purva Bhadrapada": "പൂരൂരുട്ടാതി",
    "Poorva Bhadrapada": "പൂരൂരുട്ടാതി", "Uttara Bhadrapada": "ഉത്തൃട്ടാതി",
    "Revati": "രേവതി"
};

const nakshatraListMal = [
    "അശ്വതി", "ഭരണി", "കാർത്തിക", "രോഹിണി", "മകയിരം", "തിരുവാതിര",
    "പുണർതം", "പൂയം", "ആയില്യം", "മകം", "പൂരം", "ഉത്രം",
    "അത്തം", "ചിത്തിര", "ചോതി", "വിശാഖം", "അനിഴം", "തൃക്കേട്ട",
    "മൂലം", "പൂരാടം", "ഉത്രാടം", "തിരുവോണം", "അവിട്ടം", "ചതയം",
    "പൂരൂരുട്ടാതി", "ഉത്തൃട്ടാതി", "രേവതി"
];

const tithiMap: { [key: string]: string } = {
    "Pratipada": "പ്രഥമ", "Dwitiya": "ദ്വിതീയ", "Tritiya": "തൃതീയ",
    "Chaturthi": "ചതുർത്ഥി", "Panchami": "പഞ്ചമി", "Shashthi": "ഷഷ്ഠി",
    "Saptami": "സപ്തമി", "Ashtami": "അഷ്ടമി", "Navami": "നവമി",
    "Dashami": "ദശമി", "Ekadashi": "ഏകാദശി", "Dwadashi": "ദ്വാദശി",
    "Trayodashi": "ത്രയോദശി", "Chaturdashi": "ചതുർദ്ദശി",
    "Purnima": "പൗർണ്ണമി", "Poornima": "പൗർണ്ണമി", "Amavasya": "അമാവാസി"
};

const tithiListMal = [
    "പ്രഥമ", "ദ്വിതീയ", "തൃതീയ", "ചതുർത്ഥി", "പഞ്ചമി",
    "ഷഷ്ഠി", "സപ്തമി", "അഷ്ടമി", "നവമി", "ദശമി",
    "ഏകാദശി", "ദ്വാദശി", "ത്രയോദശി", "ചതുർദ്ദശി", "പൗർണ്ണമി",
    "പ്രഥമ", "ദ്വിതീയ", "തൃതീയ", "ചതുർദ്ദശി", "പഞ്ചമി",
    "ഷഷ്ഠി", "സപ്തമി", "അഷ്ടമി", "നവമി", "ദശമി",
    "ഏകാദശി", "ദ്വാദശി", "ത്രയോദശി", "ചതുർദ്ദശി", "അമാവാസി"
];

const yogaListMal = [
    "വിഷ്കംഭം", "പ്രീതി", "ആയുഷ്മാൻ", "സൗഭാഗ്യം", "ശോഭനം",
    "അതിഗണ്ഡം", "സുകർമ്മം", "ധൃതി", "ശൂലം", "ഗണ്ഡം",
    "വൃദ്ധി", "ധ്രുവം", "വ്യാഘാതം", "ഹർഷണം", "വജ്രം",
    "സിദ്ധി", "വ്യതീപാതം", "വരീയാൻ", "പരിഘം", "ശിവം",
    "സിദ്ധം", "സാദ്ധ്യം", "ശുഭം", "ശുക്ലം", "ബ്രഹ്മം",
    "ഇന്ദ്രം", "വൈധൃതി"
];

const movableKaranaListMal = [
    "ബവം", "ബാലവം", "കൗലവം", "തൈതിലം", "ഗരം", "വണിജം", "വിഷ്ടി"
];

const singleKaranaBriefMap: { [key: string]: string } = {
    "ബവം": "പുതിയ തുടക്കങ്ങൾക്കും, സൃഷ്ടിപരമായ കാര്യങ്ങൾക്കും ശുഭകരമായ കരണമാണ്.",
    "ബാലവം": "കരുത്തും, ഉന്മേഷവും നൽകുന്ന അനുകൂല കരണമാണ്.",
    "കൗലവം": "സൗഹൃദത്തിനും, ബന്ധങ്ങൾക്കും, പൊതുകാര്യത്തിനും അനുകൂല കരണമാണ്.",
    "തൈതിലം": "മംഗളകാര്യങ്ങൾക്കും, പുതിയ തീരുമാനങ്ങൾക്കും അനുകൂല കരണമാണ്.",
    "ഗരം": "അധ്വാനത്തിനും, പ്രായോഗിക കാര്യങ്ങൾക്കും, കൃത്യതയുള്ള നീക്കങ്ങൾക്കും നല്ല കരണമാണ്.",
    "വണിജം": "വ്യാപാരത്തിനും, സാമ്പത്തിക ഇടപാടുകൾക്കും, ശുഭയാത്രകൾക്കും അനുകൂല കരണമാണ്.",
    "വിഷ്ടി": "ഭദ്രകരണം ആയതിനാൽ ശുഭകാര്യങ്ങൾക്കും, പുതിയ തുടക്കങ്ങൾക്കും വർജ്ജ്യമായ കരണമാണ്.",
    "കിംസ്തുഘ്നം": "ശുഭാരംഭങ്ങൾക്കും, നല്ല പ്രവൃത്തികൾക്കും അനുകൂല കരണമാണ്.",
    "ശകുനി": "തീരുമാനങ്ങളിൽ കരുതലും, ജാഗ്രതയും വേണ്ട കരണമാണ്.",
    "ചതുഷ്പാദം": "നിത്യവൃത്തിക്കും, സേവന-പരിപാലന കാര്യങ്ങൾക്കും നല്ല കരണമാണ്.",
    "നാഗവം": "പ്രധാന നീക്കങ്ങളിൽ ശ്രദ്ധയും, ജാഗ്രതയും പാലിക്കേണ്ട കരണമാണ്."
};

const combinedKaranaBriefMap: { [key: string]: string } = {
    "ബവം|ബാലവം": "പുതിയ തുടക്കങ്ങൾക്കും, സൃഷ്ടിപരമായ കാര്യങ്ങൾക്കും നല്ലത്; കരുത്തും, ഉന്മേഷവും നൽകുന്ന ശുഭകരമായ കരണമാണ്.",
    "ബാലവം|കൗലവം": "കരുത്തും, ഉന്മേഷവും, സൗഹൃദ-ബന്ധങ്ങൾക്കും പൊതുകാര്യത്തിനും അനുകൂല കരണമാണ്.",
    "കൗലവം|തൈതിലം": "സൗഹൃദത്തിനും, ബന്ധങ്ങൾക്കും, മംഗളകാര്യങ്ങൾക്കും, പുതിയ തീരുമാനങ്ങൾക്കും അനുകൂല കരണമാണ്.",
    "തൈതിലം|ഗരം": "മംഗളകാര്യങ്ങൾക്കും, അധ്വാനത്തിനും, കൃത്യതയുള്ള പ്രായോഗിക നീക്കങ്ങൾക്കും അനുകൂല കരണമാണ്.",
    "ഗരം|വണിജം": "അധ്വാനത്തിനും, പ്രായോഗിക നീക്കങ്ങൾക്കും, വ്യാപാര-സാമ്പത്തിക കാര്യങ്ങൾക്കും അനുകൂല കരണമാണ്.",
    "വണിജം|വിഷ്ടി": "വ്യാപാര-യാത്രാ കാര്യങ്ങൾക്ക് വണിജം അനുകൂലമാണെങ്കിലും, തുടർന്നുവരുന്ന വിഷ്ടി ഭദ്രകരണം ആയതിനാൽ ശുഭാരംഭങ്ങൾ ഒഴിവാക്കുക.",
    "വിഷ്ടി|ബവം": "ആദ്യപകുതി വിഷ്ടി ഭദ്രകരണം ആയതിനാൽ ശുഭാരംഭങ്ങൾ ഒഴിവാക്കുക; തുടർന്നുവരുന്ന ബവം പുതിയ തുടക്കങ്ങൾക്ക് ശുഭകരമാണ്.",
    "കിംസ്തുഘ്നം|ബവം": "ശുഭാരംഭങ്ങൾക്കും, പുതിയ തുടക്കങ്ങൾക്കും, സൃഷ്ടിപരമായ കാര്യങ്ങൾക്കും അനുകൂല കരണമാണ്.",
    "വണിജം|ശകുനി": "വ്യാപാര കാര്യങ്ങൾക്ക് വണിജം അനുകൂലമാണെങ്കിലും, തുടർന്നുവരുന്ന ശകുനി കരണത്തിൽ തീരുമാനങ്ങളിൽ കരുതലും ജാഗ്രതയും വേണം.",
    "ശകുനി|ചതുഷ്പാദം": "തീരുമാനങ്ങളിൽ കരുതലും ജാഗ്രതയും വേണ്ടതും, നിത്യവൃത്തിക്കും സേവന-പരിപാലന കാര്യങ്ങൾക്കും നല്ലതുമായ കരണമാണ്.",
    "ചതുഷ്പാദം|നാഗവം": "നിത്യവൃത്തിക്കും സേവന-പരിപാലന കാര്യങ്ങൾക്കും നല്ലതാണെങ്കിലും, പ്രധാന നീക്കങ്ങളിൽ ശ്രദ്ധയും ജാഗ്രതയും പാലിക്കണം.",
    "നാഗവം|കിംസ്തുഘ്നം": "ആദ്യം പ്രധാന നീക്കങ്ങളിൽ ശ്രദ്ധയും ജാഗ്രതയും വേണ്ടതും, തുടർന്ന് ശുഭാരംഭങ്ങൾക്ക് അനുകൂലവുമായ കരണമാണ്."
};

const rashiListMal = [
    "മേടം", "ഇടവം", "മിഥുനം", "കർക്കടകം", "ചിങ്ങം", "കന്നി",
    "തുലാം", "വൃശ്ചികം", "ധനു", "മകരം", "കുംഭം", "മീനം"
];

const rashiNakshatrasMap: { [key: number]: string[] } = {
    0: ["അശ്വതി", "ഭരണി", "കാർത്തിക"],
    1: ["കാർത്തിക", "രോഹിണി", "മകയിരം"],
    2: ["മകയിരം", "തിരുവാതിര", "പുണർതം"],
    3: ["പുണർതം", "പൂയം", "ആയില്യം"],
    4: ["മകം", "പൂരം", "ഉത്രം"],
    5: ["ഉത്രം", "അത്തം", "ചിത്തിര"],
    6: ["ചിത്തിര", "ചോതി", "വിശാഖം"],
    7: ["വിശാഖം", "അനിഴം", "തൃക്കേട്ട"],
    8: ["മൂലം", "പൂരാടം", "ഉത്രാടം"],
    9: ["ഉത്രാടം", "തിരുവോണം", "അവിട്ടം"],
    10: ["അവിട്ടം", "ചതയം", "പൂരൂരുട്ടാതി"],
    11: ["പൂരൂരുട്ടാതി", "ഉത്തൃട്ടാതി", "രേവതി"]
};

const rashiStarsWithPadaMap: { [key: number]: string } = {
    0: "അശ്വതി, ഭരണി, കാർത്തിക 1-ാം പാദം",
    1: "കാർത്തിക 2-ാം പാദം മുതൽ, രോഹിണി, മകയിരം ആദ്യ 2 പാദം",
    2: "മകയിരം 3-ാം പാദം മുതൽ, തിരുവാതിര, പുണർതം 3-ാം പാദം വരെ",
    3: "പുണർതം 4-ാം പാദം, പൂയം, ആയില്യം",
    4: "മകം, പൂരം, ഉത്രം 1-ാം പാദം",
    5: "ഉത്രം 2-ാം പാദം മുതൽ, അത്തം, ചിത്തിര 2-ാം പാദം വരെ",
    6: "ചിത്തിര 3-ാം പാദം മുതൽ, ചോതി, വിശാഖം 3-ാം പാദം വരെ",
    7: "വിശാഖം 4-ാം പാദം, അനിഴം, തൃക്കേട്ട",
    8: "മൂലം, പൂരാടം, ഉത്രാടം 1-ാം പാദം",
    9: "ഉത്രാടം 2-ാം പാദം മുതൽ, തിരുവോണം, അവിട്ടം 2-ാം പാദം വരെ",
    10: "അവിട്ടം 3-ാം പാദം മുതൽ, ചതയം, പൂരൂരുട്ടാതി 3-ാം പാദം വരെ",
    11: "പൂരൂരുട്ടാതി 4-ാം പാദം മുതൽ, ഉത്തൃട്ടാതി, രേവതി"
};

const nakshatraLordMap: { [key: number]: string } = {
    0: "കേതു", 1: "ശുക്രൻ", 2: "സൂര്യൻ", 3: "ചന്ദ്രൻ", 4: "ചൊവ്വ", 5: "രാഹു",
    6: "വ്യാഴം", 7: "ശനി", 8: "ബുധൻ", 9: "കേതു", 10: "ശുക്രൻ", 11: "സൂര്യൻ",
    12: "ചന്ദ്രൻ", 13: "ചൊവ്വ", 14: "രാഹു", 15: "വ്യാഴം", 16: "ശനി", 17: "ബുധൻ",
    18: "കേതു", 19: "ശുക്രൻ", 20: "സൂര്യൻ", 21: "ചന്ദ്രൻ", 22: "ചൊവ്വ", 23: "രാഹു",
    24: "വ്യാഴം", 25: "ശനി", 26: "ബുധൻ"
};

const rashiLordMap: { [key: number]: string } = {
    0: "ചൊവ്വ", 1: "ശുക്രൻ", 2: "ബുധൻ", 3: "ചന്ദ്രൻ", 4: "സൂര്യൻ", 5: "ബുധൻ",
    6: "ശുക്രൻ", 7: "ചൊവ്വ", 8: "വ്യാഴം", 9: "ശനി", 10: "ശനി", 11: "വ്യാഴം"
};

const malMonthMap: { [key: number]: string } = {
    1: "മേടം", 2: "ഇടവം", 3: "മിഥുനം", 4: "കർക്കടകം", 5: "ചിങ്ങം", 6: "കന്നി",
    7: "തുലാം", 8: "വൃശ്ചികം", 9: "ധനു", 10: "മകരം", 11: "കുംഭം", 12: "മീനം"
};

const tamMonthMap: { [key: number]: string } = {
    1: "ചിത്തിര", 2: "വൈകാശി", 3: "ആനി", 4: "ആടി", 5: "ആവണി", 6: "പുരട്ടാശി",
    7: "ഐപ്പശി", 8: "കാർത്തിക", 9: "മാർകഴി", 10: "തൈ", 11: "മാശി", 12: "പാൻഗുനി"
};

const njattuvelaList = [
    "അശ്വതി", "ഭരണി", "കാർത്തിക", "രോഹിണി", "മകയിരം", "തിരുവാതിര",
    "പുണർതം", "പൂയം", "ആയില്യം", "മകം", "പൂരം", "ഉത്രം",
    "അത്തം", "ചിത്തിര", "ചോതി", "വിശാഖം", "അനിഴം", "തൃക്കേട്ട",
    "മൂലം", "പൂരാടം", "ഉത്രാടം", "തിരുവോണം", "അവിട്ടം", "ചതയം",
    "പൂരൂരുട്ടാതി", "ഉത്തൃട്ടാതി", "രേവതി"
];

const rithuMap: { [key: number]: string } = {
    1: "വസന്തം", 2: "വസന്തം",
    3: "ഗ്രീഷ്മം", 4: "ഗ്രീഷ്മം",
    5: "വർഷം", 6: "വർഷം",
    7: "ശരത്",
    8: "ഹേമന്തം", 9: "ഹേമന്തം",
    10: "ശിശിരം", 11: "ശിശിരം",
    12: "ശിശിരം"
};

const varaadhipanMap: { [key: number]: string } = {
    1: "സൂര്യൻ", 2: "ചന്ദ്രൻ", 3: "ചൊവ്വ", 4: "ബുധൻ",
    5: "വ്യാഴം", 6: "വെള്ളി", 7: "ശനി"
};

const weekdayPujaMap: { [key: number]: string } = {
    0: "ഇന്ന് സൂര്യഭഗവാനും ശിവനും പ്രാധാന്യം. ആദിത്യഹൃദയ ജപത്തിനും സൂര്യനമസ്കാരത്തിനും നല്ലത്.",
    1: "ഇന്ന് ശിവപാർവ്വതിമാർക്കും ചന്ദ്രനും പ്രാധാന്യം. ശിവപൂജയ്ക്കും ജലധാരയ്ക്കും നല്ലത്.",
    2: "ഇന്ന് ദേവി, സുബ്രഹ്മണ്യൻ, ഗണപതി എന്നിവർക്ക് പ്രാധാന്യം. ദേവീ പൂജയ്ക്കും വഴിപാടുകൾക്കും നല്ലത്.",
    3: "ഇന്ന് മഹാവിഷ്ണു, ശ്രീകൃഷ്ണൻ, ബുധൻ എന്നിവർക്ക് പ്രാധാന്യം. വിഷ്ണുസഹസ്രനാമ ജപത്തിന് നല്ലത്.",
    4: "ഇന്ന് മഹാവിഷ്ണുവിനും ഗുരുവിനും പ്രാധാന്യം. വിഷ്ണുപൂജയ്ക്കും ഗുരുപ്രാർത്ഥനയ്ക്കും വിശേഷം.",
    5: "ഇന്ന് മഹാലക്ഷ്മിക്കും ഭഗവതിക്കും പ്രാധാന്യം. ലളിതാസഹസ്രനാമ ജപത്തിനും വിളക്കുവയ്പ്പിനും വിശേഷം.",
    6: "ഇന്ന് ശാസ്താവ്, ഹനുമാൻ, ശനി എന്നിവർക്ക് പൂജയും നെയ്‌വിളക്കും ശനിദോഷ പരിഹാരത്തിന് നല്ലത്."
};

const varjyamStartGhati = [
    50, 24, 30, 40, 14, 21, 30, 20, 32, 30, 20, 18, 21, 20, 14, 14, 10, 14, 56, 24, 20, 10, 10, 18, 16, 24, 30
];
const amritakalamStartGhati = [
    42, 48, 54, 52, 38, 35, 54, 44, 56, 54, 44, 42, 45, 44, 38, 38, 34, 38, 44, 48, 44, 34, 34, 42, 40, 48, 54
];

const anandadiYogaTable: string[][] = [
    ["ആനന്ദയോഗം", "കാലദണ്ഡയോഗം", "ധൂമ്രയോഗം", "പ്രജാപതിയോഗം", "സൗമ്യയോഗം", "ധ്വാങ്ക്ഷയോഗം", "ധ്വജയോഗം", "ശ്രീവത്സയോഗം", "വജ്രയോഗം", "മുദ്ഗരയോഗം", "ഛത്രയോഗം", "മിത്രയോഗം", "മാനസയോഗം", "പദ്മയോഗം", "ലുമ്പകയോഗം", "ഉത്പാതയോഗം", "മൃത്യുയോഗം", "കാണയോഗം", "സിദ്ധിയോഗം", "ശുഭയോഗം", "അമൃതയോഗം", "മുസലയോഗം", "ഗദയോഗം", "മാതംഗയോഗം", "രാക്ഷസയോഗം", "ചരയോഗം", "സ്ഥിരയോഗം"],
    ["പ്രജാപതിയോഗം", "സൗമ്യയോഗം", "ധ്വാങ്ക്ഷയോഗം", "ധ്വജയോഗം", "ശ്രീവത്സയോഗം", "വജ്രയോഗം", "മുദ്ഗരയോഗം", "ഛത്രയോഗം", "മിത്രയോഗം", "മാനസയോഗം", "പദ്മയോഗം", "ലുമ്പകയോഗം", "ഉത്പാതയോഗം", "മൃത്യുയോഗം", "കാണയോഗം", "സിദ്ധിയോഗം", "ശുഭയോഗം", "അമൃതയോഗം", "മുസലയോഗം", "ഗദയോഗം", "മാതംഗയോഗം", "രാക്ഷസയോഗം", "ചരയോഗം", "സ്ഥിരയോഗം", "പ്രവർദ്ധയോഗം", "ആനന്ദയോഗം", "കാലദണ്ഡയോഗം"],
    ["ധ്വജയോഗം", "ശ്രീവത്സയോഗം", "വജ്രയോഗം", "മുദ്ഗരയോഗം", "ഛത്രയോഗം", "മിത്രയോഗം", "മാനസയോഗം", "പദ്മയോഗം", "ലുമ്പകയോഗം", "ഉത്പാതയോഗം", "മൃത്യുയോഗം", "കാണയോഗം", "സിദ്ധിയോഗം", "ശുഭയോഗം", "അമൃതയോഗം", "മുസലയോഗം", "ഗദയോഗം", "മാതംഗയോഗം", "രാക്ഷസയോഗം", "ചരയോഗം", "സ്ഥിരയോഗം", "പ്രവർദ്ധയോഗം", "ആനന്ദയോഗം", "കാലദണ്ഡയോഗം", "ധൂമ്രയോഗം", "പ്രജാപതിയോഗം", "സൗമ്യയോഗം"],
    ["മുദ്ഗരയോഗം", "ഛത്രയോഗം", "മിത്രയോഗം", "മാനസയോഗം", "പദ്മയോഗം", "ലുമ്പകയോഗം", "ഉത്പാതയോഗം", "മൃത്യുയോഗം", "കാണയോഗം", "സിദ്ധിയോഗം", "ശുഭയോഗം", "അമൃതയോഗം", "മുസലയോഗം", "ഗദയോഗം", "മാതംഗയോഗം", "രാക്ഷസയോഗം", "ചരയോഗം", "സ്ഥിരയോഗം", "പ്രവർദ്ധയോഗം", "ആനന്ദയോഗം", "കാലദണ്ഡയോഗം", "ധൂമ്രയോഗം", "പ്രജാപതിയോഗം", "സൗമ്യയോഗം", "ധ്വാങ്ക്ഷയോഗം", "ധ്വജയോഗം", "ശ്രീവത്സയോഗം"],
    ["മാനസയോഗം", "പദ്മയോഗം", "ലുമ്പകയോഗം", "ഉത്പാതയോഗം", "മൃത്യുയോഗം", "കാണയോഗം", "സിദ്ധിയോഗം", "ശുഭയോഗം", "അമൃതയോഗം", "മുസലയോഗം", "ഗദയോഗം", "മാതംഗയോഗം", "രാക്ഷസയോഗം", "ചരയോഗം", "സ്ഥിരയോഗം", "പ്രവർദ്ധയോഗം", "ആനന്ദയോഗം", "കാലദണ്ഡയോഗം", "ധൂമ്രയോഗം", "പ്രജാപതിയോഗം", "സൗമ്യയോഗം", "ധ്വാങ്ക്ഷയോഗം", "ധ്വജയോഗം", "ശ്രീവത്സയോഗം", "വജ്രയോഗം", "മുദ്ഗരയോഗം", "ഛത്രയോഗം"],
    ["മൃത്യുയോഗം", "കാണയോഗം", "സിദ്ധിയോഗം", "ശുഭയോഗം", "അമൃതയോഗം", "മുസലയോഗം", "ഗദയോഗം", "മാതംഗയോഗം", "രാക്ഷസയോഗം", "ചരയോഗം", "സ്ഥിരയോഗം", "പ്രവർദ്ധയോഗം", "ആനന്ദയോഗം", "കാലദണ്ഡയോഗം", "ധൂമ്രയോഗം", "പ്രജാപതിയോഗം", "സൗമ്യയോഗം", "ധ്വാങ്ക്ഷയോഗം", "ധ്വജയോഗം", "ശ്രീവത്സയോഗം", "വജ്രയോഗം", "മുദ്ഗരയോഗം", "ഛത്രയോഗം", "മിത്രയോഗം", "മാനസയോഗം", "പദ്മയോഗം", "ലുമ്പകയോഗം"],
    ["ശുഭയോഗം", "അമൃതയോഗം", "മുസലയോഗം", "ഗദയോഗം", "മാതംഗയോഗം", "രാക്ഷസയോഗം", "ചരയോഗം", "സ്ഥിരയോഗം", "പ്രവർദ്ധയോഗം", "ആനന്ദയോഗം", "കാലദണ്ഡയോഗം", "ധൂമ്രയോഗം", "പ്രജാപതിയോഗം", "സൗമ്യയോഗം", "ധ്വാങ്ക്ഷയോഗം", "ധ്വജയോഗം", "ശ്രീവത്സയോഗം", "വജ്രയോഗം", "മുദ്ഗരയോഗം", "ഛത്രയോഗം", "മിത്രയോഗം", "മാനസയോഗം", "പദ്മയോഗം", "ലുമ്പകയോഗം", "ഉത്പാതയോഗം", "മൃത്യുയോഗം", "കാണയോഗം"]
];

const anandadiBriefMap: { [key: string]: string } = {
    "ആനന്ദയോഗം": "സന്തോഷവും അനുകൂല ഫലവും നൽകുന്ന നല്ല യോഗം.",
    "കാലദണ്ഡയോഗം": "തിടുക്കവും പ്രയാസവും ഉണ്ടാകാൻ ഇടയുള്ളതിനാൽ കരുതലോടെ നീങ്ങുക.",
    "ധൂമ്രയോഗം": "ചെറിയ മങ്ങലുകളോ അലച്ചിലോ വരാവുന്ന യോഗം, ശ്രദ്ധിക്കുക.",
    "പ്രജാപതിയോഗം": "കുടുംബ കാര്യങ്ങൾക്കും പുതിയ തുടക്കങ്ങൾക്കും നല്ല പിന്തുണ.",
    "സൗമ്യയോഗം": "ശാന്തതയും സൗഹാർദ്ദവും അനുകൂലതയും നൽകുന്ന യോഗം.",
    "ധ്വാങ്ക്ഷയോഗം": "മനഃക്ലേശമോ അസ്വസ്ഥതയോ ഉണ്ടാകാമെന്നതിനാൽ ശാന്തത പാലിക്കുക.",
    "ധ്വജയോഗം": "മുന്നേറ്റവും നേട്ടങ്ങളും നൽകുന്ന ശുഭയോഗം.",
    "ശ്രീവത്സയോഗം": "ഐശ്വര്യവും സന്തോഷവും നൽകുന്ന നല്ല യോഗം.",
    "വജ്രയോഗം": "ഉറപ്പും കരുത്തും നൽകുന്ന യോഗം, ശ്രദ്ധയോടെ പ്രവർത്തിക്കുക.",
    "മുദ്ഗരയോഗം": "കഠിനാധ്വാനത്തിലൂടെ ഫലം കാണുന്ന യോഗം.",
    "ഛത്രയോഗം": "സംരക്ഷണവും മാനസിക ബലവും നൽകുന്ന നല്ല യോഗം.",
    "മിത്രയോഗം": "സൗഹൃദവും സഹകരണവും ലഭിക്കുന്ന നല്ല യോഗം.",
    "മാനസയോഗം": "മനസ്സിന് സന്തോഷവും വ്യക്തതയും നൽകുന്ന യോഗം.",
    "പദ്മയോഗം": "ശുഭഫലങ്ങളും ഐശ്വര്യവും നൽകുന്ന യോഗം.",
    "ലുമ്പകയോഗം": "ചെറിയ തടസ്സങ്ങൾ വരാവുന്ന യോഗം, ജാഗ്രത പാലിക്കുക.",
    "ഉത്പാതയോഗം": "ചെറിയ തടസ്സങ്ങളോ മാറ്റങ്ങളോ ഉണ്ടാകാമെന്നതിനാൽ ശ്രദ്ധിക്കുക.",
    "മൃത്യുയോഗം": "പ്രധാന നീക്കങ്ങളിൽ ജാഗ്രത പാലിക്കേണ്ട യോഗം.",
    "കാണയോഗം": "ചെറിയ അസ്വസ്ഥതകൾ വരാവുന്ന യോഗം, സൂക്ഷിക്കുക.",
    "സിദ്ധിയോഗം": "കാര്യവിജയവും പൂർത്തീകരണവും നൽകുന്ന നല്ല യോഗം.",
    "ശുഭയോഗം": "മംഗളകാര്യങ്ങൾക്ക് അനുകൂലമായ നല്ല യോഗം.",
    "അമൃതയോഗം": "ഏറ്റവും നല്ല ഫലങ്ങൾ നൽകുന്ന വിശേഷ യോഗം.",
    "മുസലയോഗം": "ശ്രമഭാരം കൂടുതലായി തോന്നാം, കരുതലോടെ പ്രവർത്തിക്കുക.",
    "ഗദയോഗം": "ജാഗ്രതയോടെയും നിയന്ത്രണത്തോടെയും മുന്നോട്ട് പോകുക.",
    "മാതംഗയോഗം": "പ്രൗഢിയും ഉയർച്ചയും നൽകുന്ന നല്ല യോഗം.",
    "രാക്ഷസയോഗം": "തർക്കങ്ങളും പിരിമുറുക്കവും ഒഴിവാക്കി ശാന്തത പാലിക്കുക.",
    "ചരയോഗം": "യാത്രകൾക്കും മാറ്റങ്ങൾക്കും അനുകൂലമായ യോഗം.",
    "സ്ഥിരയോഗം": "സ്ഥിരമായ നേട്ടങ്ങൾക്കും അടിത്തറയ്ക്കും നല്ല യോഗം.",
    "പ്രവർദ്ധയോഗം": "വളർച്ചയും പുരോഗതിയും നൽകുന്ന നല്ല യോഗം."
};

function formatMalayalamOrdinalDate(dayNum: number): string {
    const d = Math.max(1, Math.floor(Number(dayNum) || 1));
    return `${d}-ാം തിയ്യതി`;
}

// 12-മണിക്കൂർ ക്ലോക്ക് കാലസൂചനകൾ (24-മണിക്കൂർ മിനിറ്റ് അടിസ്ഥാനത്തിൽ):
function getMalayalamPeriod(h: number, m: number): string {
    const mins = ((h * 60 + m) % 1440 + 1440) % 1440;
    if (mins <= 60) return "അർദ്ധരാത്രി ";
    if (mins < 360) return "പുലർച്ചെ ";
    if (mins <= 420) return "അതിരാവിലെ ";
    if (mins < 720) return "രാവിലെ ";
    if (mins <= 900) return "ഉച്ചയ്ക്ക് ";
    if (mins <= 1060) return "വൈകുന്നേരം ";
    if (mins <= 1140) return "സന്ധ്യയ്ക്ക് ";
    return "രാത്രി ";
}

function parseLooseTimeParts(timeStr: string): { h: number; m: number } | null {
    if (!timeStr) return null;
    const cleaned = timeStr.trim();
    const ampmMatch = cleaned.match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM|am|pm)?$/);
    if (!ampmMatch) {
        const parts = cleaned.split(':').map(Number);
        if (parts.length < 2 || isNaN(parts[0]) || isNaN(parts[1])) return null;
        return { h: parts[0], m: parts[1] };
    }
    let h = parseInt(ampmMatch[1], 10);
    const m = parseInt(ampmMatch[2], 10);
    const mer = (ampmMatch[3] || "").toUpperCase();
    if (mer === "PM" && h < 12) h += 12;
    if (mer === "AM" && h === 12) h = 0;
    return { h, m };
}

function formatSunTimeSpoken(timeStr: string, kind: 'sunrise' | 'sunset' = 'sunrise'): string {
    if (!timeStr || timeStr === "ലഭ്യമല്ല") return "ലഭ്യമല്ല";
    const parsed = parseLooseTimeParts(timeStr);
    if (!parsed) return timeStr;

    const { h, m } = parsed;
    let h12 = h % 12;
    if (h12 === 0) h12 = 12;
    const period = getMalayalamPeriod(h, m);
    const prefix = period || (kind === 'sunrise' ? "അതിരാവിലെ " : "സന്ധ്യയ്ക്ക് ");

    if (m === 0) {
        return `${prefix}${h12} മണി`;
    }
    return `${prefix}${h12} മണി ${m} മിനിറ്റ്`;
}

function formatTimeSpoken(timeStr: string): string {
    if (!timeStr || timeStr === "ലഭ്യമല്ല") return "ലഭ്യമല്ല";
    const parsed = parseLooseTimeParts(timeStr);
    if (!parsed) return timeStr;

    const { h, m } = parsed;
    const period = getMalayalamPeriod(h, m);

    let h12 = h % 12;
    if (h12 === 0) h12 = 12;

    if (m === 0) {
        return `${period}${h12} മണി`;
    }
    return `${period}${h12} മണി ${m} മിനിറ്റ്`;
}

// ചന്ദ്രോദയ-ചന്ദ്രാസ്തമയത്തിന് ബൈറ്റ്സ് കുറച്ച ന്യൂമറിക്കൽ ഫോർമാറ്റ് (മിനിറ്റ് ട്രങ്കേഷൻ Math.floor)
function formatNumericalLunarEventIst(utcMs: number): string {
    const truncatedUtcMs = Math.floor(utcMs / 60000) * 60000;
    const istOffsetMs = 5.5 * 3600 * 1000;
    const d = new Date(truncatedUtcMs + istOffsetMs);
    const m = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    const yr = d.getUTCFullYear();
    const h24 = d.getUTCHours();
    const min = d.getUTCMinutes();
    const mer = h24 >= 12 ? "PM" : "AM";
    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;
    const hh = String(h12).padStart(2, '0');
    const mm = String(min).padStart(2, '0');
    return `${day}/${m}/${yr} ${hh}:${mm} ${mer}`;
}

// എല്ലാ വർഷങ്ങളിലും ജ്യോതിഷദീപ്തി/തിരുക്കണിത സമയങ്ങളോട് കൃത്യമായി ഒത്തുപോകാൻ മിനിറ്റ് ട്രങ്കേഷൻ (Math.floor)
function formatDateAndTimeIst(utcMs: number): { dateText: string; timeText: string; fullText: string } {
    const truncatedUtcMs = Math.floor(utcMs / 60000) * 60000;
    const istOffsetMs = 5.5 * 3600 * 1000;
    const d = new Date(truncatedUtcMs + istOffsetMs);
    const m = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    const yr = d.getUTCFullYear();
    const h = d.getUTCHours();
    const min = d.getUTCMinutes();

    const period = getMalayalamPeriod(h, min);

    let h12 = h % 12;
    if (h12 === 0) h12 = 12;

    const timeText = min === 0
        ? `${period}${h12} മണി`
        : `${period}${h12} മണി ${min} മിനിറ്റ്`;

    const dateText = `${day}/${m}/${yr}`;

    return {
        dateText,
        timeText,
        fullText: `${dateText} ${timeText}`
    };
}

function formatDateRangeIst(startUtcMs: number, endUtcMs: number): string {
    const safeEndMs = Math.max(startUtcMs + 60000, endUtcMs);
    const sFmt = formatDateAndTimeIst(startUtcMs);
    const eFmt = formatDateAndTimeIst(safeEndMs);
    if (sFmt.dateText === eFmt.dateText) {
        return `${sFmt.dateText} ${sFmt.timeText} മുതൽ ${eFmt.timeText} വരെ`;
    }
    return `${sFmt.fullText} മുതൽ ${eFmt.fullText} വരെ`;
}

// രണ്ടാമത് വരുന്ന നക്ഷത്രത്തിനും തിഥിക്കും ആരംഭ തീയതി ആവർത്തിക്കാതെ (+1 മിനിറ്റ് മുതൽ അവസാന തീയതി-സമയം വരെ)
function formatSubsequentSequenceIst(prevEndUtcMs: number, nextEndUtcMs: number): string {
    const nextStartUtcMs = (Math.floor(prevEndUtcMs / 60000) + 1) * 60000;
    const safeEndUtcMs = Math.max(nextStartUtcMs + 60000, nextEndUtcMs);
    const sFmt = formatDateAndTimeIst(nextStartUtcMs);
    const eFmt = formatDateAndTimeIst(safeEndUtcMs);
    if (sFmt.dateText === eFmt.dateText) {
        return `${sFmt.timeText} മുതൽ ${eFmt.timeText} വരെ`;
    }
    return `${sFmt.timeText} മുതൽ ${eFmt.fullText} വരെ`;
}

function formatUdayalparamNazhika(sunriseUtcMs: number, endUtcMs: number): string {
    const diffMins = (endUtcMs - sunriseUtcMs) / 60000.0;
    if (diffMins <= 0 || diffMins >= 1440) return "";

    const totalNazhika = diffMins / 24.0;
    let nazhika = Math.floor(totalNazhika);
    let vinazhika = Math.round((totalNazhika - nazhika) * 60);
    if (vinazhika === 60) {
        nazhika += 1;
        vinazhika = 0;
    }
    if (nazhika >= 60) return "";

    return vinazhika === 0
        ? `ഉദയാൽപരം ${nazhika} നാഴിക വരെ.`
        : `ഉദയാൽപരം ${nazhika} നാഴിക ${vinazhika} വിനാഴിക വരെ.`;
}

function timeToMins(t: string): number {
    const parsed = parseLooseTimeParts(t);
    if (!parsed) return 0;
    return (parsed.h * 60) + parsed.m;
}

function minsToTime(m: number): string {
    const normalized = ((m % 1440) + 1440) % 1440;
    const h = Math.floor(normalized / 60);
    const mins = Math.floor(normalized % 60);
    return `${String(h).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

// ESP32 മെമ്മറി സുരക്ഷയ്ക്കായി ഒരൊറ്റ ചങ്കും 72 UTF-8 ബൈറ്റ്സിൽ കൂടാതെ ബഫർ മാർജിനോടെയും സമയഘടകങ്ങൾ മുറിയാതെയും മുറിക്കുന്ന പാക്കറ്റ് ഫിൽട്ടർ
function enforceEsp32ChunkLimit(text: string, maxBytes: number = 72): string {
    const safeBufferLimit = Math.max(48, maxBytes - 4); // ESP32 ബഫർ മാർജിൻ (68 ബൈറ്റ്സ് ടാർഗെറ്റ്, 72 ബൈറ്റ്സ് ഹാർഡ് പരിധി)
    const tokens = text.split(/([,.])/);
    let result = "";
    const unitWords = new Set(["മണി", "മിനിറ്റ്", "മണിക്കൂർ", "നാഴിക", "വിനാഴിക", "ശതമാനം", "തിയ്യതി", "AM", "PM"]);

    for (let i = 0; i < tokens.length; i += 2) {
        const segment = tokens[i];
        const punct = tokens[i + 1] || "";
        if (!segment.trim()) {
            result += segment + punct;
            continue;
        }
        const leadingSpace = segment.match(/^\s*/)?.[0] || "";
        const words = segment.trim().split(/\s+/);
        let current = "";
        const subChunks: string[] = [];

        for (let idx = 0; idx < words.length; idx++) {
            const w = words[idx];
            const prevWord = current ? current.split(/\s+/).pop() || "" : "";
            const nextWord = words[idx + 1] || "";
            const isNumeric = /^\d+(?:-ാം)?$/.test(w) || /^\d+(?:-ാം)?$/.test(prevWord) || /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(w) || /^\d{1,2}:\d{2}$/.test(w);
            const isTimePhraseBond =
                w === "മണി" ||
                w === "മിനിറ്റ്" ||
                nextWord === "മണി" ||
                nextWord === "മിനിറ്റ്" ||
                (prevWord === "മിനിറ്റ്" && w === "മുതൽ") ||
                (prevWord === "മിനിറ്റ്" && w === "വരെ");
            const mustKeepTogether =
                isNumeric ||
                isTimePhraseBond ||
                unitWords.has(prevWord) ||
                unitWords.has(w);

            const candidate = current ? `${current} ${w}` : w;
            if (!current || Buffer.byteLength(candidate, 'utf8') <= safeBufferLimit) {
                current = candidate;
            } else if (mustKeepTogether && Buffer.byteLength(candidate, 'utf8') <= maxBytes) {
                current = candidate;
            } else {
                subChunks.push(current);
                current = w;
            }
        }
        if (current) subChunks.push(current);
        result += leadingSpace + subChunks.join(", ") + punct;
    }
    return result;
}

function buildSpecialYogasSpeech(dayIndex: number, nakIdx: number): string {
    const parts: string[] = [];

    const amritaSiddhiMap: { [key: number]: number } = {
        0: 12, 1: 4, 2: 0, 3: 16, 4: 7, 5: 26, 6: 3
    };
    if (nakIdx !== -1 && amritaSiddhiMap[dayIndex] === nakIdx) {
        const nakName = nakshatraListMal[nakIdx];
        parts.push(`അമൃതസിദ്ധയോഗം. പുതിയ കാര്യങ്ങൾക്ക് നല്ല യോഗം, ${nakName} നക്ഷത്രക്കാർക്ക് വിശേഷ ഗുണം.`);
    }

    const siddhaMap: { [key: number]: number[] } = {
        0: [3, 4, 7, 13, 21],
        1: [2, 8, 12, 18, 22],
        2: [1, 6, 11, 16, 23],
        3: [2, 3, 4, 12, 21],
        4: [1, 8, 13, 18, 24],
        5: [0, 4, 12, 16, 21],
        6: [2, 12, 16, 21, 26]
    };
    if (nakIdx !== -1 && (siddhaMap[dayIndex] || []).includes(nakIdx) && amritaSiddhiMap[dayIndex] !== nakIdx) {
        const nakName = nakshatraListMal[nakIdx];
        parts.push(`സിദ്ധയോഗം. കാര്യവിജയത്തിന് നല്ല യോഗം, ${nakName} നക്ഷത്രക്കാർക്ക് അനുകൂലം.`);
    }

    const sarvarthaMap: { [key: number]: number[] } = {
        0: [0, 2, 3, 6, 7, 12, 21],
        1: [3, 4, 7, 12, 21],
        2: [0, 3, 12, 16, 26],
        3: [2, 3, 4, 7, 12],
        4: [0, 3, 4, 7, 21],
        5: [0, 3, 7, 12, 26],
        6: [2, 12, 16, 21]
    };
    if (nakIdx !== -1 && (sarvarthaMap[dayIndex] || []).includes(nakIdx)) {
        const nakName = nakshatraListMal[nakIdx];
        parts.push(`സർവ്വാർത്ഥസിദ്ധയോഗം. പ്രധാന കാര്യങ്ങൾക്ക് നല്ല പിന്തുണ, ${nakName} നക്ഷത്രക്കാർക്ക് ഗുണകരം.`);
    }

    const raviNaks = [2, 3, 4, 6, 7, 11, 12, 16, 21];
    if (nakIdx !== -1 && (dayIndex === 0 || raviNaks.includes(nakIdx))) {
        const nakName = nakshatraListMal[nakIdx];
        parts.push(`രവിയോഗം. തടസ്സങ്ങൾ നീങ്ങാൻ നല്ലത്, ${nakName} നക്ഷത്രക്കാർക്ക് ബലം.`);
    }

    if (nakIdx === 7 && (dayIndex === 4 || dayIndex === 0)) {
        const label = dayIndex === 4 ? "ഗുരുപുഷ്യയോഗം" : "അമൃതപുഷ്യയോഗം";
        parts.push(`${label}. ഐശ്വര്യത്തിനും നേട്ടങ്ങൾക്കും ശ്രേഷ്ഠം, പൂയം നക്ഷത്രക്കാർക്ക് വിശേഷ ഗുണം.`);
    }

    return parts.join(" ");
}

function buildChandraTaraFromNak(nakIdx: number, moonRashiIdx: number): { chandrabalamText: string; tarabalamText: string } {
    const r4Idx = (moonRashiIdx + 3) % 12;
    const r4Name = rashiListMal[r4Idx];
    const r4Stars = rashiStarsWithPadaMap[r4Idx] || "";
    const r8Idx = (moonRashiIdx + 7) % 12;
    const r8Name = rashiListMal[r8Idx];
    const r8Stars = rashiStarsWithPadaMap[r8Idx] || "";
    const r12Idx = (moonRashiIdx + 11) % 12;
    const r12Name = rashiListMal[r12Idx];
    const r12Stars = rashiStarsWithPadaMap[r12Idx] || "";
    const ashtamaStars = (rashiNakshatrasMap[r8Idx] || []).join(", ");

    const chandrabalamText = [
        `ചന്ദ്രബലം. 4-ാം കൂറായ ${r4Name} രാശിയിലെ ${r4Stars}, 12-ാം കൂറായ ${r12Name} രാശിയിലെ ${r12Stars}, എന്നിവ യാത്രകളിലും, സാമ്പത്തിക കാര്യങ്ങളിലും, ജാഗ്രത പാലിക്കുക.`,
        `8-ാം കൂറായ ${r8Name} രാശിയിലെ ${r8Stars}, തിടുക്കപ്പെട്ട തീരുമാനങ്ങൾ ഒഴിവാക്കുക. ${ashtamaStars} നക്ഷത്രക്കാർക്ക് ചന്ദ്രാഷ്ടമം. മറ്റുള്ളവർക്ക് അനുകൂലം.`
    ].join(" ");

    const cautionStars: string[] = [];
    for (let k = 0; k < 27; k++) {
        const tara = (((nakIdx - k + 27) % 27) % 9) + 1;
        if (tara === 3 || tara === 5 || tara === 7) {
            cautionStars.push(nakshatraListMal[k]);
        }
    }
    const allCaution = cautionStars.join(", ");

    const tarabalamText = `താരാബലം. ${allCaution} നക്ഷത്രക്കാർ ശ്രദ്ധിക്കുക. മറ്റുള്ളവർക്ക് അനുകൂലം.`;

    return { chandrabalamText, tarabalamText };
}

// തിരൂർ (10.9469699°N, 75.8893691°E) ലാറ്റിറ്റ്യൂഡ്-ലോഞ്ചിറ്റ്യൂഡ് അടിസ്ഥാനമാക്കിയുള്ള തിരുക്കണിത ഉദയാസ്തമയ ഗണിതം
function computeTirurSunriseSunset(year: number, month: number, day: number, lat: number, lng: number): { sunrise: string; sunset: string } {
    const utcMidnightToday = Date.UTC(year, month - 1, day, 0, 0, 0);
    const utcJan1 = Date.UTC(year, 0, 1, 0, 0, 0);
    const dayOfYear = Math.floor((utcMidnightToday - utcJan1) / 86400000) + 1;

    const deg2rad = Math.PI / 180.0;
    const rad2deg = 180.0 / Math.PI;
    const zenith = 90.833;

    const calcEventIstMins = (isSunrise: boolean): number => {
        const lngHour = lng / 15.0;
        const t = dayOfYear + ((isSunrise ? 6.0 : 18.0) - lngHour) / 24.0;
        const M = (0.9856 * t) - 3.289;
        let L = M + (1.916 * Math.sin(M * deg2rad)) + (0.020 * Math.sin(2 * M * deg2rad)) + 282.634;
        L = ((L % 360) + 360) % 360;

        let RA = rad2deg * Math.atan(0.91764 * Math.tan(L * deg2rad));
        RA = ((RA % 360) + 360) % 360;
        const Lquadrant = Math.floor(L / 90.0) * 90.0;
        const RAquadrant = Math.floor(RA / 90.0) * 90.0;
        RA = (RA + (Lquadrant - RAquadrant)) / 15.0;

        const sinDec = 0.39782 * Math.sin(L * deg2rad);
        const cosDec = Math.cos(Math.asin(sinDec));
        const cosH = (Math.cos(zenith * deg2rad) - (sinDec * Math.sin(lat * deg2rad))) / (cosDec * Math.cos(lat * deg2rad));
        const clampedCosH = Math.max(-1, Math.min(1, cosH));

        let H = isSunrise
            ? (360.0 - rad2deg * Math.acos(clampedCosH))
            : (rad2deg * Math.acos(clampedCosH));
        H = H / 15.0;

        const localMeanTime = H + RA - (0.06571 * t) - 6.622;
        const utcHours = ((localMeanTime - lngHour) % 24 + 24) % 24;
        const istHours = (utcHours + 5.5) % 24;
        return Math.floor(istHours * 60);
    };

    return {
        sunrise: minsToTime(calcEventIstMins(true)),
        sunset: minsToTime(calcEventIstMins(false))
    };
}

// ==========================================
// THIRUKANITHAM / NASA JPL HORIZONS ASTRONOMY ENGINE (PATTARUPARAMBU, TIRUR)
// ==========================================

interface EphemPoint {
    utcMs: number;
    sidLon: number;
    declinationDeg?: number;
    rangeAu?: number;
}

interface RiseSetEvent {
    utcMs: number;
    type: 'r' | 's';
}

interface PlanetDatabaseEntry {
    commandId: string;
    nameMal: string;
    series: EphemPoint[];
    riseSetEvents: RiseSetEvent[];
}

interface FreeAstroCollectedData {
    sunrise: string;
    sunset: string;
    rahuStart: string;
    rahuEnd: string;
    nakshatraMal: string;
    tithiMal: string;
    pakshaRaw: string;
    weekdayNum: number;
    sunSignId?: number;
    sunDegree?: number;
    moonSignId?: number;
}

const monthAbbrToNum: { [key: string]: number } = {
    JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
    JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11
};

// തിരുക്കണിതം / ലാഹിരി (ചിത്രപക്ഷ) അയനാംശം — ഏത് വർഷത്തിലും ജൂലിയൻ ദിനവും ന്യൂട്ടേഷനും അനുസരിച്ച് പ്രവർത്തിക്കുന്ന ഗണിതം
function getLahiriAyanamsa(utcMs: number): number {
    const ttMs = utcMs + 69200;
    const jd = (ttMs / 86400000.0) + 2440587.5;
    const T = (jd - 2451545.0) / 36525.0;

    const meanAyanamsa = 23.8570923333 + (5029.0966 * T + 1.11113 * T * T) / 3600.0;

    const deg2rad = Math.PI / 180.0;
    const D = (297.85036 + 445267.111480 * T) * deg2rad;
    const M = (357.52772 + 35999.050340 * T) * deg2rad;
    const Mp = (134.96298 + 477198.867398 * T) * deg2rad;
    const F = (93.27191 + 483202.017538 * T) * deg2rad;
    const Omega = (125.04452 - 1934.136261 * T) * deg2rad;

    const deltaPsiArcsec =
        (-17.1996 - 0.01742 * T) * Math.sin(Omega) -
        1.3187 * Math.sin(2 * F - 2 * D + 2 * Omega) -
        0.2274 * Math.sin(2 * F + 2 * Omega) +
        0.2062 * Math.sin(2 * Omega) +
        0.1426 * Math.sin(M) -
        0.1312 * Math.sin(Mp + 2 * F - 2 * D + 2 * Omega);

    return meanAyanamsa + (deltaPsiArcsec / 3600.0);
}

function parseDmsToDeg(dmsStr: string): number | undefined {
    const m = dmsStr.trim().match(/^([+-]?\d+)\s+(\d+)\s+(\d+(?:\.\d+)?)$/);
    if (!m) return undefined;
    const deg = parseFloat(m[1]);
    const min = parseFloat(m[2]);
    const sec = parseFloat(m[3]);
    const sign = deg < 0 || dmsStr.trim().startsWith('-') ? -1 : 1;
    return sign * (Math.abs(deg) + (min / 60.0) + (sec / 3600.0));
}

function parseHorizonsFlexible(resultText: string, mode: 'geocentric_ecliptic' | 'topocentric_local' = 'geocentric_ecliptic'): { points: EphemPoint[]; riseSetEvents: RiseSetEvent[] } {
    const soeIdx = resultText.indexOf("$$SOE");
    const eoeIdx = resultText.indexOf("$$EOE");
    if (soeIdx === -1 || eoeIdx === -1) return { points: [], riseSetEvents: [] };

    const lines = resultText.slice(soeIdx + 5, eoeIdx).trim().split('\n');
    const points: EphemPoint[] = [];
    const riseSetEvents: RiseSetEvent[] = [];

    for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line) continue;

        const dtMatch = line.match(/^(\d{4})-([A-Za-z]{3})-(\d{2})\s+(\d{2}):(\d{2})(?::(\d{2}))?(?:\s+([ *CNA])([ mrstReT])?)?/);
        if (!dtMatch) continue;

        const yr = parseInt(dtMatch[1], 10);
        const mo = monthAbbrToNum[dtMatch[2].toUpperCase()];
        const dy = parseInt(dtMatch[3], 10);
        const hr = parseInt(dtMatch[4], 10);
        const mn = parseInt(dtMatch[5], 10);
        const sc = dtMatch[6] ? parseInt(dtMatch[6], 10) : 0;
        if (mo === undefined) continue;

        const utcMs = Date.UTC(yr, mo, dy, hr, mn, sc);
        const markerCode = (dtMatch[8] || "").toLowerCase();
        if (markerCode === 'r' || markerCode === 's') {
            riseSetEvents.push({ utcMs, type: markerCode });
        }

        const tail = line.slice(dtMatch[0].length).trim();
        const decMatch = tail.match(/([+-]\d{1,2}\s+\d{2}\s+\d{2}(?:\.\d+)?)/);
        const decDeg = decMatch ? parseDmsToDeg(decMatch[1]) : undefined;

        const numericTokens = tail.match(/[+-]?\d+\.\d+/g) || [];
        let tropLon: number | undefined;
        let rangeAu: number | undefined;

        if (mode === 'geocentric_ecliptic') {
            for (const tok of numericTokens) {
                if (tok.includes('e') || tok.includes('E')) continue;
                const val = parseFloat(tok);
                if (!isNaN(val) && val >= 0 && val < 360) {
                    tropLon = val;
                    break;
                }
            }
        } else {
            if (numericTokens.length >= 2) {
                const lastNum = parseFloat(numericTokens[numericTokens.length - 1]);
                const secondLastNum = parseFloat(numericTokens[numericTokens.length - 2]);
                if (Math.abs(lastNum) <= 90 && secondLastNum >= -360 && secondLastNum <= 360) {
                    tropLon = secondLastNum;
                } else {
                    tropLon = lastNum;
                }
                const deltaCandidate = numericTokens.find((tok) => {
                    const v = parseFloat(tok);
                    return v > 0.001 && v < 50 && !tok.includes('e') && !tok.includes('E');
                });
                if (deltaCandidate) rangeAu = parseFloat(deltaCandidate);
            } else if (numericTokens.length === 1) {
                tropLon = parseFloat(numericTokens[0]);
            }
        }

        if (tropLon === undefined || isNaN(tropLon)) continue;

        const ayanamsa = getLahiriAyanamsa(utcMs);
        const sidLon = ((tropLon - ayanamsa) % 360 + 360) % 360;
        points.push({ utcMs, sidLon, declinationDeg: decDeg, rangeAu });
    }

    return { points, riseSetEvents };
}

function getValueAtMs(series: EphemPoint[], targetMs: number): number {
    if (series.length === 0) return 0;
    if (targetMs <= series[0].utcMs) return series[0].sidLon;
    if (targetMs >= series[series.length - 1].utcMs) return series[series.length - 1].sidLon;

    let lo = 0;
    let hi = series.length - 1;
    while (hi - lo > 1) {
        const mid = Math.floor((lo + hi) / 2);
        if (series[mid].utcMs <= targetMs) lo = mid;
        else hi = mid;
    }

    const p0 = series[lo];
    const p1 = series[hi];
    const fraction = (targetMs - p0.utcMs) / Math.max(1, (p1.utcMs - p0.utcMs));
    let delta = p1.sidLon - p0.sidLon;
    if (delta < -180) delta += 360;
    if (delta > 180) delta -= 360;
    return ((p0.sidLon + fraction * delta) % 360 + 360) % 360;
}

function getDeclinationAtMs(series: EphemPoint[], targetMs: number): number {
    if (series.length === 0) return 0;
    let lo = 0;
    let hi = series.length - 1;
    while (hi - lo > 1) {
        const mid = Math.floor((lo + hi) / 2);
        if (series[mid].utcMs <= targetMs) lo = mid;
        else hi = mid;
    }
    const p0 = series[lo];
    const p1 = series[hi];
    if (p0.declinationDeg === undefined || p1.declinationDeg === undefined) return 0;
    const fraction = (targetMs - p0.utcMs) / Math.max(1, (p1.utcMs - p0.utcMs));
    return p0.declinationDeg + fraction * (p1.declinationDeg - p0.declinationDeg);
}

function wrapSignedAngleDeg(deg: number): number {
    return ((deg + 180) % 360 + 360) % 360 - 180;
}

function findCrossingMs(
    series: EphemPoint[],
    refMs: number,
    targetDeg: number,
    direction: 'backward' | 'forward',
    maxHours: number = 72
): number | null {
    if (series.length === 0) return null;
    const normTarget = ((targetDeg % 360) + 360) % 360;
    const stepMs = 5 * 60 * 1000;
    let tPrev = refMs;
    let dPrev = wrapSignedAngleDeg(getValueAtMs(series, tPrev) - normTarget);

    for (let i = 1; i <= maxHours * 12; i++) {
        const tCurr = direction === 'backward' ? refMs - i * stepMs : refMs + i * stepMs;
        const dCurr = wrapSignedAngleDeg(getValueAtMs(series, tCurr) - normTarget);

        // 180° എതിർവശത്തെ wrap-around ജമ്പ് ഒഴിവാക്കാൻ ചെറിയ വ്യതിയാനം മാത്രം ക്രോസിംഗായി പരിഗണിക്കുന്നു
        const adjacentStep = Math.abs(dCurr - dPrev) < 90;
        if (adjacentStep && ((dPrev <= 0 && dCurr >= 0) || (dPrev >= 0 && dCurr <= 0))) {
            let a = Math.min(tPrev, tCurr);
            let b = Math.max(tPrev, tCurr);
            for (let iter = 0; iter < 30; iter++) {
                const m = (a + b) / 2;
                const dA = wrapSignedAngleDeg(getValueAtMs(series, a) - normTarget);
                const dM = wrapSignedAngleDeg(getValueAtMs(series, m) - normTarget);
                if ((dA <= 0 && dM >= 0) || (dA >= 0 && dM <= 0)) {
                    b = m;
                } else {
                    a = m;
                }
            }
            return (a + b) / 2;
        }
        tPrev = tCurr;
        dPrev = dCurr;
    }
    return null;
}

function formatDateStr(utcMs: number): string {
    const d = new Date(utcMs);
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

function collectFreeAstroData(rawData: any, fallbackWeekdayNum: number): FreeAstroCollectedData {
    const root = rawData?.data || rawData?.result || rawData || {};
    const nakRaw = root?.nakshatra?.name || root?.request_time_panchang?.nakshatra?.name || "";
    const tithiRaw = root?.tithi?.name || root?.request_time_panchang?.tithi?.name || "";
    const pakshaRaw = String(root?.paksha?.name || root?.paksha || root?.request_time_panchang?.paksha?.name || root?.request_time_panchang?.paksha || "").toLowerCase();
    const sunSignRaw = root?.request_time_panchang?.sun_sign?.sun_sign_id ?? root?.request_time_panchang?.sun_sign?.sign_id ?? root?.sun_sign?.id;
    const sunDegRaw = root?.request_time_panchang?.sun_sign?.degree ?? root?.sun_sign?.degree;
    const moonSignRaw = root?.request_time_panchang?.moon_sign?.moon_sign_id ?? root?.moon_sign?.id;

    const rahuObj = root?.rahu_kalam || root?.rahukalam || root?.request_time_panchang?.rahu_kalam || root?.request_time_panchang?.rahukalam || {};
    const rahuStart = rahuObj?.start || rahuObj?.starts_at || "";
    const rahuEnd = rahuObj?.end || rahuObj?.ends_at || "";

    return {
        sunrise: root?.sunrise || root?.request_time_panchang?.sunrise || "",
        sunset: root?.sunset || root?.request_time_panchang?.sunset || "",
        rahuStart,
        rahuEnd,
        nakshatraMal: nakshatraMap[nakRaw] || nakRaw || "",
        tithiMal: tithiMap[tithiRaw] || tithiRaw || "",
        pakshaRaw,
        weekdayNum: Number(root?.weekday?.number) || fallbackWeekdayNum,
        sunSignId: sunSignRaw !== undefined ? Number(sunSignRaw) : undefined,
        sunDegree: sunDegRaw !== undefined ? Number(sunDegRaw) : undefined,
        moonSignId: moonSignRaw !== undefined ? Number(moonSignRaw) : undefined
    };
}

// തിരൂർ തിരുക്കണിത ഉദയാസ്തമയത്തിന് മുൻഗണന (FreeAstroAPI-യിലെയോ limb-offset-ലെയോ വ്യതിയാനങ്ങൾ ഒഴിവാക്കാൻ)
function resolveTirurSunriseSunset(
    geoSunrise: string,
    geoSunset: string,
    nasaSunrise: string,
    nasaSunset: string,
    apiSunrise: string,
    apiSunset: string
): { sunrise: string; sunset: string } {
    const resolvedSunrise = geoSunrise || nasaSunrise || apiSunrise || "";
    const resolvedSunset = geoSunset || nasaSunset || apiSunset || "";
    return { sunrise: resolvedSunrise, sunset: resolvedSunset };
}

function sleepMs(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function querySingleHorizonsTarget(
    commandId: string,
    startDateStr: string,
    stopDateStr: string,
    stepSize: string,
    centerParam: string,
    quantities: string,
    mode: 'geocentric_ecliptic' | 'topocentric_local',
    retries: number = 2
): Promise<{ points: EphemPoint[]; riseSetEvents: RiseSetEvent[] }> {
    const url = `https://ssd.jpl.nasa.gov/api/horizons.api?format=json&COMMAND='${commandId}'&OBJ_DATA='NO'&MAKE_EPHEM='YES'&EPHEM_TYPE='OBSERVER'&${centerParam}&START_TIME='${startDateStr}%2000:00'&STOP_TIME='${stopDateStr}%2000:00'&STEP_SIZE='${stepSize}'&QUANTITIES='${quantities}'`;

    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            const resp = await axios.get(url, { timeout: 20000 });
            const parsed = parseHorizonsFlexible(resp?.data?.result || "", mode);
            if (parsed.points.length >= 2 || parsed.riseSetEvents.length > 0) {
                return parsed;
            }
        } catch (err: any) {
            if (attempt === retries) {
                console.warn(`Horizons target ${commandId} failed after ${retries + 1} attempts: ${err?.message || 'unknown'}`);
            }
        }
        if (attempt < retries) {
            await sleepMs(350 * (attempt + 1));
        }
    }
    return { points: [], riseSetEvents: [] };
}

async function queryNasaHorizonsForCoord(
    startDateStr: string,
    stopDateStr: string,
    lat: number,
    lng: number
): Promise<{
    moonSeries: EphemPoint[];
    sunSeries: EphemPoint[];
    moonRiseSetEvents: RiseSetEvent[];
    sunRiseSetEvents: RiseSetEvent[];
    planetDatabase: Record<string, PlanetDatabaseEntry>;
} | null> {
    const geoCenterParam = `CENTER='500@399'`;
    const topoCenterParam = `CENTER='coord@399'&SITE_COORD='${lng},${lat},0.012'`;

    const coreTargets: Array<{ key: string; commandId: string; nameMal: string; stepSize: string }> = [
        { key: 'moon', commandId: '301', nameMal: 'ചന്ദ്രൻ', stepSize: '10m' },
        { key: 'sun', commandId: '10', nameMal: 'സൂര്യൻ', stepSize: '15m' }
    ];
    const extraTargets: Array<{ key: string; commandId: string; nameMal: string; stepSize: string }> = [
        { key: 'mercury', commandId: '199', nameMal: 'ബുധൻ', stepSize: '1h' },
        { key: 'venus', commandId: '299', nameMal: 'ശുക്രൻ', stepSize: '1h' },
        { key: 'mars', commandId: '499', nameMal: 'ചൊവ്വ', stepSize: '1h' },
        { key: 'jupiter', commandId: '599', nameMal: 'വ്യാഴം', stepSize: '1h' },
        { key: 'saturn', commandId: '699', nameMal: 'ശനി', stepSize: '1h' }
    ];

    const [coreGeoResults, moonTopoEvents, sunTopoEvents, extraGeoResults] = await Promise.all([
        Promise.all(
            coreTargets.map((t) => querySingleHorizonsTarget(t.commandId, startDateStr, stopDateStr, t.stepSize, geoCenterParam, '31', 'geocentric_ecliptic', 2))
        ),
        querySingleHorizonsTarget('301', startDateStr, stopDateStr, '10m', topoCenterParam, '4', 'topocentric_local', 2),
        querySingleHorizonsTarget('10', startDateStr, stopDateStr, '5m', topoCenterParam, '4', 'topocentric_local', 2),
        Promise.all(
            extraTargets.map((t) => querySingleHorizonsTarget(t.commandId, startDateStr, stopDateStr, t.stepSize, geoCenterParam, '31', 'geocentric_ecliptic', 1))
        )
    ]);

    const planetDatabase: Record<string, PlanetDatabaseEntry> = {};
    for (let i = 0; i < coreTargets.length; i++) {
        const t = coreTargets[i];
        const evs = t.key === 'moon' ? moonTopoEvents.riseSetEvents : sunTopoEvents.riseSetEvents;
        planetDatabase[t.key] = {
            commandId: t.commandId,
            nameMal: t.nameMal,
            series: coreGeoResults[i].points,
            riseSetEvents: evs
        };
    }
    for (let i = 0; i < extraTargets.length; i++) {
        const t = extraTargets[i];
        planetDatabase[t.key] = {
            commandId: t.commandId,
            nameMal: t.nameMal,
            series: extraGeoResults[i].points,
            riseSetEvents: extraGeoResults[i].riseSetEvents
        };
    }

    const moonSeries = planetDatabase.moon.series;
    const sunSeries = planetDatabase.sun.series;
    const moonRiseSetEvents = planetDatabase.moon.riseSetEvents;
    const sunRiseSetEvents = planetDatabase.sun.riseSetEvents;

    if (moonSeries.length < 2 && sunSeries.length < 2) {
        return null;
    }

    return { moonSeries, sunSeries, moonRiseSetEvents, sunRiseSetEvents, planetDatabase };
}

async function fetchNasaPanchangData(
    year: number,
    month: number,
    day: number,
    lat: number = 10.9469699,
    lng: number = 75.8893691
) {
    const defaultSunriseUtcMs = Date.UTC(year, month - 1, day, 0, 30, 0);
    // പിന്നിലോട്ട് 24 മണിക്കൂർ (-24h) മുതൽ മുന്നിലോട്ട് 72 മണിക്കൂർ (+72h) വരെ സുരക്ഷിത സമയപരിധി
    const startDateStr = formatDateStr(defaultSunriseUtcMs - 24 * 3600 * 1000);
    const stopDateStr = formatDateStr(defaultSunriseUtcMs + 72 * 3600 * 1000);

    let ephemBundle = await queryNasaHorizonsForCoord(startDateStr, stopDateStr, lat, lng).catch(() => null);
    if (!ephemBundle) {
        console.warn("Pattaruparambu NASA data unavailable, falling back to Vattathani (10.9225, 75.9280).");
        ephemBundle = await queryNasaHorizonsForCoord(startDateStr, stopDateStr, 10.9225, 75.9280).catch(() => null);
    }

    if (!ephemBundle) {
        return null;
    }

    const { moonSeries, sunSeries, moonRiseSetEvents, sunRiseSetEvents, planetDatabase } = ephemBundle;

    const tithiDiffSeries: EphemPoint[] = [];
    const yogaSumSeries: EphemPoint[] = [];
    if (moonSeries.length > 0 && sunSeries.length > 0) {
        for (let i = 0; i < moonSeries.length; i++) {
            const ptUtcMs = moonSeries[i].utcMs;
            const mLon = moonSeries[i].sidLon;
            const sLon = getValueAtMs(sunSeries, ptUtcMs);
            tithiDiffSeries.push({
                utcMs: ptUtcMs,
                sidLon: ((mLon - sLon) % 360 + 360) % 360
            });
            yogaSumSeries.push({
                utcMs: ptUtcMs,
                sidLon: ((mLon + sLon) % 360 + 360) % 360
            });
        }
    }

    return {
        defaultSunriseUtcMs,
        moonSeries,
        sunSeries,
        moonRiseSetEvents,
        sunRiseSetEvents,
        planetDatabase,
        tithiDiffSeries,
        yogaSumSeries
    };
}

app.get('/api/panchangam', async (req: Request, res: Response) => {
    try {
        const options: Intl.DateTimeFormatOptions = {
            timeZone: 'Asia/Kolkata',
            year: 'numeric',
            month: 'numeric',
            day: 'numeric'
        };
        const formatter = new Intl.DateTimeFormat('en-IN', options);
        const parts = formatter.formatToParts(new Date());

        let year = 2026, month = 12, day = 5;
        for (const p of parts) {
            if (p.type === 'year') year = parseInt(p.value);
            if (p.type === 'month') month = parseInt(p.value);
            if (p.type === 'day') day = parseInt(p.value);
        }

        const lat = 10.9469699;
        const lng = 75.8893691;

        const nowUtcMs = Date.now();
        const istOffsetMs = 5.5 * 3600 * 1000;
        const dayStartUtcMs = Date.UTC(year, month - 1, day, 0, 0, 0) - istOffsetMs;
        const dayEndUtcMs = dayStartUtcMs + (24 * 3600 * 1000);
        const fallbackWeekdayNum = new Date(dayStartUtcMs + istOffsetMs).getUTCDay() + 1;

        const apiKey = process.env.ASTRO_API_KEY || "";
        const apiPayload = {
            year: year, month: month, day: day,
            hour: 6, minute: 0, city: "Pattaruparambu, Tirur",
            lat: lat, lng: lng, tz_str: "Asia/Kolkata"
        };
        const apiHeaders = {
            "Content-Type": "application/json",
            "x-api-key": apiKey,
            "Authorization": apiKey ? `Bearer ${apiKey}` : ""
        };

        const [astroResponse, nasaData] = await Promise.all([
            axios.post("https://api.freeastroapi.com/api/v2/vedic/panchang", apiPayload, {
                headers: apiHeaders,
                timeout: 15000
            }).catch(async (err) => {
                console.error("Primary Panchang API attempt failed, retrying:", err.message);
                return axios.post("https://api.freeastroapi.com/api/v2/vedic/panchang", apiPayload, {
                    headers: apiHeaders,
                    timeout: 15000
                }).catch((retryErr) => {
                    console.error("FreeAstroAPI fallback triggered:", retryErr.message);
                    return { data: null };
                });
            }),
            fetchNasaPanchangData(year, month, day, lat, lng).catch((err) => {
                console.error("NASA JPL Horizons fallback triggered:", err.message);
                return null;
            })
        ]);

        const freeAstro = collectFreeAstroData(astroResponse?.data, fallbackWeekdayNum);
        const geoSunTimes = computeTirurSunriseSunset(year, month, day, lat, lng);

        let nasaSunriseHHMM = "";
        let nasaSunsetHHMM = "";
        if (nasaData && nasaData.sunRiseSetEvents.length > 0) {
            const todaySunEvents = nasaData.sunRiseSetEvents.filter(
                (ev) => ev.utcMs >= dayStartUtcMs && ev.utcMs <= dayEndUtcMs
            );
            const rEv = todaySunEvents.find((e) => e.type === 'r');
            const sEv = todaySunEvents.find((e) => e.type === 's');
            if (rEv) {
                const dIst = new Date(Math.floor(rEv.utcMs / 60000) * 60000 + istOffsetMs);
                nasaSunriseHHMM = `${String(dIst.getUTCHours()).padStart(2, '0')}:${String(dIst.getUTCMinutes()).padStart(2, '0')}`;
            }
            if (sEv) {
                const dIst = new Date(Math.floor(sEv.utcMs / 60000) * 60000 + istOffsetMs);
                nasaSunsetHHMM = `${String(dIst.getUTCHours()).padStart(2, '0')}:${String(dIst.getUTCMinutes()).padStart(2, '0')}`;
            }
        }

        const verifiedSunTimes = resolveTirurSunriseSunset(
            geoSunTimes.sunrise,
            geoSunTimes.sunset,
            nasaSunriseHHMM,
            nasaSunsetHHMM,
            freeAstro.sunrise,
            freeAstro.sunset
        );

        const weekdayNum = freeAstro.weekdayNum;
        const dayIndex = weekdayNum - 1;
        const varaadhipanName = varaadhipanMap[weekdayNum] || "";
        const varaadhipanText = varaadhipanName ? `വാരാധിപൻ ${varaadhipanName}.` : "";

        const sunriseRaw = verifiedSunTimes.sunrise;
        const sunsetRaw = verifiedSunTimes.sunset;
        const srMins = timeToMins(sunriseRaw);
        const ssMins = timeToMins(sunsetRaw);

        // NASA JPL Horizons-ൽ നിന്ന് ചന്ദ്രോദയവും ചന്ദ്രാസ്തമയവും (ന്യൂമറിക്കൽ ഫോർമാറ്റിൽ ബൈറ്റ്സ് കുറച്ച്)
        let moonriseText = "";
        let moonsetText = "";
        if (nasaData && nasaData.moonRiseSetEvents.length > 0) {
            const windowMoonEvents = nasaData.moonRiseSetEvents.filter(
                (ev) => ev.utcMs >= dayStartUtcMs - 12 * 3600 * 1000 && ev.utcMs <= dayEndUtcMs + 30 * 3600 * 1000
            );
            const todayMoonEvents = windowMoonEvents.filter(
                (ev) => ev.utcMs >= dayStartUtcMs && ev.utcMs <= dayEndUtcMs
            );
            const pickClosestEvent = (list: RiseSetEvent[], type: 'r' | 's') => {
                const sameDay = list.filter((e) => e.type === type);
                if (sameDay.length > 0) return sameDay[0];
                const fallbackList = windowMoonEvents.filter((e) => e.type === type);
                if (fallbackList.length === 0) return undefined;
                fallbackList.sort((a, b) => Math.abs(a.utcMs - nowUtcMs) - Math.abs(b.utcMs - nowUtcMs));
                return fallbackList[0];
            };
            const mRiseEv = pickClosestEvent(todayMoonEvents, 'r');
            const mSetEv = pickClosestEvent(todayMoonEvents, 's');
            if (mRiseEv) {
                moonriseText = `ചന്ദ്രോദയം ${formatNumericalLunarEventIst(mRiseEv.utcMs)}.`;
            }
            if (mSetEv) {
                moonsetText = `ചന്ദ്രാസ്തമയം ${formatNumericalLunarEventIst(mSetEv.utcMs)}.`;
            }
        }

        let rahuStartRaw = "", rahuEndRaw = "";
        let gulikaStartRaw = "", gulikaEndRaw = "";
        let yamaStartRaw = "", yamaEndRaw = "";
        let abhijitStartRaw = "", abhijitEndRaw = "";
        let durmuhurthamStartRaw = "", durmuhurthamEndRaw = "";
        let brahmaStartRaw = "", brahmaEndRaw = "";

        if (sunriseRaw && sunsetRaw && weekdayNum >= 1 && weekdayNum <= 7) {
            const dayLength = ssMins - srMins;
            const partLength = dayLength / 8;

            const rahuParts = [8, 2, 7, 5, 6, 4, 3];
            const yamaParts = [5, 4, 3, 2, 1, 7, 6];
            const gulikaParts = [7, 6, 5, 4, 3, 2, 1];

            const rahuStartMin = srMins + ((rahuParts[dayIndex] - 1) * partLength);
            rahuStartRaw = minsToTime(rahuStartMin);
            rahuEndRaw = minsToTime(rahuStartMin + partLength);

            const yamaStartMin = srMins + ((yamaParts[dayIndex] - 1) * partLength);
            yamaStartRaw = minsToTime(yamaStartMin);
            yamaEndRaw = minsToTime(yamaStartMin + partLength);

            const gulikaStartMin = srMins + ((gulikaParts[dayIndex] - 1) * partLength);
            gulikaStartRaw = minsToTime(gulikaStartMin);
            gulikaEndRaw = minsToTime(gulikaStartMin + partLength);

            const muhurtaLength = dayLength / 15;
            const midday = srMins + (dayLength / 2);
            abhijitStartRaw = minsToTime(midday - (muhurtaLength / 2));
            abhijitEndRaw = minsToTime(midday + (muhurtaLength / 2));

            const durmuhurthamSlots: { [key: number]: number } = {
                0: 13, 1: 8, 2: 7, 3: 11, 4: 6, 5: 9, 6: 10
            };
            const slot = durmuhurthamSlots[dayIndex] || 1;
            const durStartMin = srMins + ((slot - 1) * muhurtaLength);
            durmuhurthamStartRaw = minsToTime(durStartMin);
            durmuhurthamEndRaw = minsToTime(durStartMin + muhurtaLength);

            const brahmaStartMin = srMins - 96;
            const brahmaEndMin = srMins - 48;
            brahmaStartRaw = minsToTime(brahmaStartMin);
            brahmaEndRaw = minsToTime(brahmaEndMin);

            if (nasaData && nasaData.moonSeries.length > 0) {
                const middayUtcMs = Date.UTC(year, month - 1, day, 12, 0, 0) - istOffsetMs;
                const moonDecl = getDeclinationAtMs(nasaData.moonSeries, middayUtcMs);
                const sunDecl = nasaData.sunSeries.length > 0 ? getDeclinationAtMs(nasaData.sunSeries, middayUtcMs) : 0;
                const equatorDiffDeg = moonDecl - sunDecl;
                const angularSepDeg = nasaData.tithiDiffSeries.length > 0 ? getValueAtMs(nasaData.tithiDiffSeries, middayUtcMs) : 0;

                let planetaryAngleSum = 0;
                let planetCount = 0;
                for (const pKey of ['mercury', 'venus', 'mars', 'jupiter', 'saturn']) {
                    const pSeries = nasaData.planetDatabase?.[pKey]?.series || [];
                    if (pSeries.length > 0) {
                        const pLon = getValueAtMs(pSeries, middayUtcMs);
                        const pDecl = getDeclinationAtMs(pSeries, middayUtcMs);
                        planetaryAngleSum += Math.sin(((pLon - moonDecl) * Math.PI) / 180) + 0.25 * Math.sin((pDecl * Math.PI) / 180);
                        planetCount += 1;
                    }
                }
                const planetaryFactor = planetCount > 0 ? (planetaryAngleSum / planetCount) * 0.2 : 0;

                const todayMoonEvents = nasaData.moonRiseSetEvents.filter(
                    (ev) => ev.utcMs >= dayStartUtcMs && ev.utcMs <= dayEndUtcMs
                );
                const moonEventPhaseFactor = todayMoonEvents.length > 0 ? 0.45 : 0.25;
                const lunarRefinementMins =
                    (moonEventPhaseFactor * Math.sin((equatorDiffDeg * Math.PI) / 180)) +
                    (0.2 * Math.cos((angularSepDeg * Math.PI) / 180)) +
                    planetaryFactor;

                gulikaStartRaw = minsToTime(gulikaStartMin + lunarRefinementMins);
                gulikaEndRaw = minsToTime(gulikaStartMin + partLength + lunarRefinementMins);
                yamaStartRaw = minsToTime(yamaStartMin + lunarRefinementMins);
                yamaEndRaw = minsToTime(yamaStartMin + partLength + lunarRefinementMins);
                abhijitStartRaw = minsToTime(midday - (muhurtaLength / 2) + lunarRefinementMins);
                abhijitEndRaw = minsToTime(midday + (muhurtaLength / 2) + lunarRefinementMins);
                durmuhurthamStartRaw = minsToTime(durStartMin + lunarRefinementMins);
                durmuhurthamEndRaw = minsToTime(durStartMin + muhurtaLength + lunarRefinementMins);
                brahmaStartRaw = minsToTime(brahmaStartMin + lunarRefinementMins);
                brahmaEndRaw = minsToTime(brahmaEndMin + lunarRefinementMins);
            }
        }

        const sunSignId = freeAstro.sunSignId;
        const sunDegree = freeAstro.sunDegree;

        let malMonthText = "";
        let njattuvelaText = "";
        let rithuText = "";
        if (nasaData && nasaData.sunSeries.length > 0) {
            const refSolarMs = sunriseRaw && sunriseRaw.includes(':')
                ? Date.UTC(year, month - 1, day, Number(sunriseRaw.split(':')[0]), Number(sunriseRaw.split(':')[1]), 0) - istOffsetMs
                : nasaData.defaultSunriseUtcMs;
            const sLon = getValueAtMs(nasaData.sunSeries, refSolarMs);
            const signIdx1to12 = Math.floor(sLon / 30) + 1;
            const degInSign = sLon % 30;
            const malMonth = malMonthMap[signIdx1to12] || "";
            const tamMonth = tamMonthMap[signIdx1to12] || "";
            const solarDate = Math.floor(degInSign) + 1;
            let kollaVarsham = year - 825;
            if (month > 8 || (month === 8 && day >= 17)) kollaVarsham = year - 824;
            malMonthText = `കൊല്ലവർഷം ${kollaVarsham} ${malMonth} മാസം ${formatMalayalamOrdinalDate(solarDate)}. തമിഴ് മാസം ${tamMonth} ${formatMalayalamOrdinalDate(solarDate)}.`;
            const nakIdxSolar = Math.floor(sLon / (360 / 27)) % 27;
            njattuvelaText = `ഞാറ്റുവേല ${njattuvelaList[nakIdxSolar] || "തിരുവാതിര"}.`;
            rithuText = `ഇപ്പോൾ ഋതു ${rithuMap[signIdx1to12] || "ഹേമന്തം"}.`;
        } else if (sunSignId && sunDegree !== undefined && !isNaN(sunDegree)) {
            const malMonth = malMonthMap[sunSignId] || "";
            const tamMonth = tamMonthMap[sunSignId] || "";
            const solarDate = Math.floor(sunDegree) + 1;

            let kollaVarsham = year - 825;
            if (month > 8 || (month === 8 && day >= 17)) {
                kollaVarsham = year - 824;
            }

            malMonthText = `കൊല്ലവർഷം ${kollaVarsham} ${malMonth} മാസം ${formatMalayalamOrdinalDate(solarDate)}. തമിഴ് മാസം ${tamMonth} ${formatMalayalamOrdinalDate(solarDate)}.`;

            const totalSunDegrees = ((sunSignId - 1) * 30) + sunDegree;
            const nakshatraIndex = Math.floor(totalSunDegrees / 13.3333) % 27;
            const njattuvelaName = njattuvelaList[nakshatraIndex] || "തിരുവാതിര";
            njattuvelaText = `ഞാറ്റുവേല ${njattuvelaName}.`;

            const rithuName = rithuMap[sunSignId] || "ഹേമന്തം";
            rithuText = `ഇപ്പോൾ ഋതു ${rithuName}.`;
        }

        if (!brahmaStartRaw) {
            brahmaStartRaw = minsToTime(srMins - 96 < 0 ? srMins - 96 + 1440 : srMins - 96);
        }
        if (!brahmaEndRaw) {
            brahmaEndRaw = minsToTime(srMins - 48 < 0 ? srMins - 48 + 1440 : srMins - 48);
        }

        let dinamanamText = "";
        if (srMins > 0 && ssMins > srMins) {
            const dayLengthMins = ssMins - srMins;
            const dHours = Math.floor(dayLengthMins / 60);
            const dMins = dayLengthMins % 60;
            dinamanamText = `ദിനമാനം ${dHours} മണിക്കൂർ ${dMins} മിനിറ്റ്.`;
        }

        const brahmaText = (!brahmaStartRaw || brahmaStartRaw === "ലഭ്യമല്ല") ? "" : `ബ്രാഹ്മ മുഹൂർത്തം ${formatTimeSpoken(brahmaStartRaw)} മുതൽ ${formatTimeSpoken(brahmaEndRaw)} വരെ.`;
        const rahuText = !rahuStartRaw ? "രാഹുകാലം ലഭ്യമല്ല." : `രാഹുകാലം ${formatTimeSpoken(rahuStartRaw)} മുതൽ ${formatTimeSpoken(rahuEndRaw)} വരെ. പുതിയ കാര്യങ്ങൾ ആരംഭിക്കുന്നത് ഒഴിവാക്കുക.`;
        const gulikaText = !gulikaStartRaw ? "ഗുളികകാലം ലഭ്യമല്ല." : `ഗുളികകാലം ${formatTimeSpoken(gulikaStartRaw)} മുതൽ ${formatTimeSpoken(gulikaEndRaw)} വരെ. ഗുളികകാലത്ത് ചെയ്യുന്ന കാര്യങ്ങൾ വീണ്ടും ആവർത്തിക്കാനിടയുള്ളതിനാൽ ശ്രദ്ധിക്കുക.`;
        const yamaText = !yamaStartRaw ? "യമഗണ്ഡകാലം ലഭ്യമല്ല." : `യമഗണ്ഡകാലം ${formatTimeSpoken(yamaStartRaw)} മുതൽ ${formatTimeSpoken(yamaEndRaw)} വരെ. പ്രധാന യാത്രയും തീരുമാനവും കരുതലോടെ ചെയ്യുക.`;
        const durmuhurthamText = !durmuhurthamStartRaw ? "ദുർമുഹൂർത്തം ലഭ്യമല്ല." : `ദുർമുഹൂർത്തം ${formatTimeSpoken(durmuhurthamStartRaw)} മുതൽ ${formatTimeSpoken(durmuhurthamEndRaw)} വരെ. മംഗളകാര്യങ്ങൾക്ക് ഈ സമയം ഒഴിവാക്കുക.`;
        const abhijitText = !abhijitStartRaw ? "അഭിജിത്ത് മുഹൂർത്തം ലഭ്യമല്ല." : `അഭിജിത്ത് മുഹൂർത്തം ${formatTimeSpoken(abhijitStartRaw)} മുതൽ ${formatTimeSpoken(abhijitEndRaw)} വരെ. പ്രധാന കാര്യങ്ങൾക്ക് വളരെ അനുകൂലമായ ശുഭമുഹൂർത്തമാണിത്.`;

        const sunriseText = !sunriseRaw ? "സൂര്യോദയം ലഭ്യമല്ല." : `സൂര്യോദയം ${formatSunTimeSpoken(sunriseRaw, 'sunrise')}.`;
        const sunsetText = !sunsetRaw ? "സൂര്യാസ്തമയം ലഭ്യമല്ല." : `സൂര്യാസ്തമയം ${formatSunTimeSpoken(sunsetRaw, 'sunset')}.`;

        let ayanamText = "";
        let sankrantiText = "";
        let illuminationText = "";
        let specialEventText = "";
        let pakshamText = "";
        let tithiDetailText = "";
        let nakshatraDetailText = "";
        let yogaDetailText = "";
        let karanaDetailText = "";
        let moonRashiText = "";
        let chandrabalamText = "";
        let tarabalamText = "";
        let amritakalamText = "";
        let varjyamText = "";
        let anandadiText = "";
        let pushkaraText = "";
        let gandantaText = "";
        let panchakaText = "";
        let pujaVisheshangalText = "";
        let nakshatraLordText = "";
        let rashiLordText = "";
        let extraYogasText = "";

        const dishaShoolaMap: { [key: number]: string } = {
            0: "പടിഞ്ഞാറ്", 1: "കിഴക്ക്", 2: "വടക്ക്", 3: "വടക്ക്",
            4: "തെക്ക്", 5: "പടിഞ്ഞാറ്", 6: "കിഴക്ക്"
        };
        const dishaName = dishaShoolaMap[dayIndex] || "കിഴക്ക്";
        const dishaShoolaText = `ദിക്ശൂലം അഥവാ ദീർഘയാത്രകൾ ഒഴിവാക്കേണ്ട ദിശ ${dishaName}.`;

        let activeTithiIdx = -1;
        let activeNakIdx = -1;

        if (nasaData && nasaData.moonSeries.length > 0) {
            let actualSunriseUtcMs = nasaData.defaultSunriseUtcMs;
            if (sunriseRaw && sunriseRaw.includes(':')) {
                const parsedSr = parseLooseTimeParts(sunriseRaw);
                if (parsedSr && !isNaN(parsedSr.h) && !isNaN(parsedSr.m)) {
                    actualSunriseUtcMs = Date.UTC(year, month - 1, day, parsedSr.h, parsedSr.m, 0) - istOffsetMs;
                }
            }

            const hasSun = nasaData.sunSeries.length > 0;
            const sunLonSunrise = hasSun ? getValueAtMs(nasaData.sunSeries, actualSunriseUtcMs) : 0;

            const hasValidTithiSeries = hasSun && nasaData.tithiDiffSeries.length >= 2;
            const fallbackDiffFromSeries = hasSun
                ? ((getValueAtMs(nasaData.moonSeries, actualSunriseUtcMs) - sunLonSunrise) % 360 + 360) % 360
                : undefined;

            const sunriseTithiDiff = hasValidTithiSeries
                ? getValueAtMs(nasaData.tithiDiffSeries, actualSunriseUtcMs)
                : (fallbackDiffFromSeries ?? 0);

            const currentTithiDiff = hasValidTithiSeries
                ? getValueAtMs(nasaData.tithiDiffSeries, nowUtcMs)
                : sunriseTithiDiff;

            const sunriseTithiIdx = Math.floor(sunriseTithiDiff / 12.0) % 30;
            const currentTithiIdx = Math.floor(currentTithiDiff / 12.0) % 30;

            let tithiIdx = sunriseTithiIdx;
            const isWaningByApi = freeAstro.pakshaRaw.includes("krishna") || freeAstro.pakshaRaw.includes("waning") || freeAstro.pakshaRaw.includes("കറുത്ത");
            const isWaxingByApi = freeAstro.pakshaRaw.includes("shukla") || freeAstro.pakshaRaw.includes("waxing") || freeAstro.pakshaRaw.includes("വെളുത്ത");

            if (!hasValidTithiSeries && fallbackDiffFromSeries === undefined && freeAstro.tithiMal) {
                const apiTIdx = tithiListMal.indexOf(freeAstro.tithiMal);
                if (apiTIdx !== -1) {
                    tithiIdx = isWaningByApi && apiTIdx < 15 ? apiTIdx + 15 : apiTIdx;
                }
            }
            activeTithiIdx = currentTithiIdx !== sunriseTithiIdx && nowUtcMs >= actualSunriseUtcMs ? currentTithiIdx : tithiIdx;

            const tithiNameMal = (hasValidTithiSeries || fallbackDiffFromSeries !== undefined)
                ? (tithiListMal[tithiIdx] || freeAstro.tithiMal || "പ്രഥമ")
                : (freeAstro.tithiMal || tithiListMal[tithiIdx] || "പ്രഥമ");

            const effectiveDiffForPaksha = hasValidTithiSeries ? currentTithiDiff : sunriseTithiDiff;
            if (hasValidTithiSeries || fallbackDiffFromSeries !== undefined) {
                pakshamText = effectiveDiffForPaksha >= 180 ? "കറുത്ത പക്ഷം." : "വെളുത്ത പക്ഷം.";
            } else if (isWaningByApi) {
                pakshamText = "കറുത്ത പക്ഷം.";
            } else if (isWaxingByApi) {
                pakshamText = "വെളുത്ത പക്ഷം.";
            } else {
                pakshamText = activeTithiIdx < 15 ? "വെളുത്ത പക്ഷം." : "കറുത്ത പക്ഷം.";
            }

            const tithiStartMs = hasValidTithiSeries
                ? (findCrossingMs(nasaData.tithiDiffSeries, actualSunriseUtcMs, tithiIdx * 12.0, 'backward', 72) ?? actualSunriseUtcMs)
                : actualSunriseUtcMs;
            const rawTithiEndMs = hasValidTithiSeries
                ? (findCrossingMs(nasaData.tithiDiffSeries, actualSunriseUtcMs, ((tithiIdx + 1) * 12.0) % 360, 'forward', 72) ?? (actualSunriseUtcMs + 20 * 3600 * 1000))
                : (actualSunriseUtcMs + 20 * 3600 * 1000);
            const tithiEndMs = Math.max(tithiStartMs + 60000, rawTithiEndMs);

            if (hasValidTithiSeries) {
                const tRange = formatDateRangeIst(tithiStartMs, tithiEndMs);
                const nextTithiIdx = (tithiIdx + 1) % 30;
                const nextTithiNameMal = tithiListMal[nextTithiIdx] || "ദ്വിതീയ";
                const rawNextTithiEndMs = findCrossingMs(nasaData.tithiDiffSeries, tithiEndMs + 10 * 60 * 1000, ((nextTithiIdx + 1) * 12.0) % 360, 'forward', 72) ?? (tithiEndMs + 20 * 3600 * 1000);
                const nextTithiEndMs = Math.max(tithiEndMs + 60000, rawNextTithiEndMs);
                const nextSeqRange = formatSubsequentSequenceIst(tithiEndMs, nextTithiEndMs);
                tithiDetailText = `തിഥി ${tithiNameMal} ${tRange}. ശേഷം ${nextTithiNameMal} തിഥി ആരംഭം ${nextSeqRange}.`;
            } else {
                tithiDetailText = `തിഥി ${tithiNameMal}.`;
            }

            const nakSpan = 360.0 / 27.0;
            const sunriseMoonLon = getValueAtMs(nasaData.moonSeries, actualSunriseUtcMs);
            const currentMoonLon = getValueAtMs(nasaData.moonSeries, nowUtcMs);
            const sunriseNakIdx = Math.floor(sunriseMoonLon / nakSpan) % 27;
            const currentNakIdx = Math.floor(currentMoonLon / nakSpan) % 27;

            const nakIdx = sunriseNakIdx;
            activeNakIdx = currentNakIdx;
            const nakNameMal = nakshatraListMal[nakIdx] || freeAstro.nakshatraMal;

            const nLordName = nakshatraLordMap[activeNakIdx] || "";
            if (nLordName) {
                nakshatraLordText = `നക്ഷത്രാധിപൻ ${nLordName}.`;
            }

            const padaNum = Math.floor((sunriseMoonLon % nakSpan) / (nakSpan / 4.0)) + 1;

            const nakStartMs = findCrossingMs(nasaData.moonSeries, actualSunriseUtcMs, nakIdx * nakSpan, 'backward', 72) ?? actualSunriseUtcMs;
            const rawNakEndMs = findCrossingMs(nasaData.moonSeries, actualSunriseUtcMs, ((nakIdx + 1) * nakSpan) % 360, 'forward', 72) ?? (actualSunriseUtcMs + 24 * 3600 * 1000);
            const nakEndMs = Math.max(nakStartMs + 60000, rawNakEndMs);
            const nRange = formatDateRangeIst(nakStartMs, nakEndMs);

            const udayalparamText = formatUdayalparamNazhika(actualSunriseUtcMs, nakEndMs);

            const currentNakCore = udayalparamText
                ? `നക്ഷത്രം ${nakNameMal} ${padaNum}-ാം പാദം. ${udayalparamText} ${nRange}.`
                : `നക്ഷത്രം ${nakNameMal} ${padaNum}-ാം പാദം ${nRange}.`;

            const nextNakIdx = (nakIdx + 1) % 27;
            const nextNakNameMal = nakshatraListMal[nextNakIdx];
            const rawNextNakEndMs = findCrossingMs(nasaData.moonSeries, nakEndMs + 10 * 60 * 1000, ((nextNakIdx + 1) * nakSpan) % 360, 'forward', 72) ?? (nakEndMs + 24 * 3600 * 1000);
            const nextNakEndMs = Math.max(nakEndMs + 60000, rawNextNakEndMs);
            const nextNSeqRange = formatSubsequentSequenceIst(nakEndMs, nextNakEndMs);
            nakshatraDetailText = `${currentNakCore} ശേഷം ${nextNakNameMal} നക്ഷത്രം ആരംഭം ${nextNSeqRange}.`;

            if (hasSun) {
                ayanamText = (sunLonSunrise >= 270 || sunLonSunrise < 90) ? "ഉത്തരായനം." : "ദക്ഷിണായനം.";
                const sunStartLon = getValueAtMs(nasaData.sunSeries, dayStartUtcMs);
                const sunEndLon = getValueAtMs(nasaData.sunSeries, dayEndUtcMs);
                const rashiStart = Math.floor(sunStartLon / 30);
                const rashiEnd = Math.floor(sunEndLon / 30);
                if (rashiStart !== rashiEnd) {
                    const targetBoundary = (rashiEnd * 30) % 360;
                    const sankrantiMs = findCrossingMs(nasaData.sunSeries, dayStartUtcMs, targetBoundary, 'forward', 48);
                    if (sankrantiMs !== null) {
                        const skFmt = formatDateAndTimeIst(sankrantiMs);
                        sankrantiText = `${skFmt.fullText} സമയത്ത് ${rashiListMal[rashiEnd]} സംക്രമം.`;
                    }
                }
            }

            if (hasValidTithiSeries || fallbackDiffFromSeries !== undefined) {
                const illumPct = Math.round(((1 - Math.cos((effectiveDiffForPaksha * Math.PI) / 180)) / 2) * 100);
                illuminationText = `ചന്ദ്രൻ ${illumPct} ശതമാനം പ്രകാശമാനം.`;
            }

            const vrataParts: string[] = [];
            if (activeTithiIdx === 14) vrataParts.push("പൗർണ്ണമി വ്രതം.");
            else if (activeTithiIdx === 10 || activeTithiIdx === 25) vrataParts.push("ഏകാദശി വ്രതം.");
            else if (activeTithiIdx === 12 || activeTithiIdx === 27) vrataParts.push("പ്രദോഷ വ്രതം.");
            else if (activeTithiIdx === 3) vrataParts.push("വിനായക ചതുർത്ഥി വ്രതം.");
            else if (activeTithiIdx === 18) vrataParts.push("സങ്കഷ്ടി ചതുർത്ഥി വ്രതം.");
            else if (activeTithiIdx === 5 || activeTithiIdx === 20) vrataParts.push("ഷഷ്ഠി വ്രതം.");
            else if (activeTithiIdx === 7 || activeTithiIdx === 22) vrataParts.push("അഷ്ടമി വ്രതം.");
            else if (activeTithiIdx === 28) vrataParts.push("മാസശിവരാത്രി വ്രതം.");

            if (activeNakIdx === 2) vrataParts.push("കാർത്തിക വ്രതം.");
            else if (activeNakIdx === 8) vrataParts.push("ആയില്യം വ്രതം.");
            else if (activeNakIdx === 21) vrataParts.push("തിരുവോണം വ്രതം.");

            if (vrataParts.length > 0) {
                specialEventText = vrataParts.join(" ");
            }

            const yogaSum = nasaData.yogaSumSeries.length > 0
                ? getValueAtMs(nasaData.yogaSumSeries, actualSunriseUtcMs)
                : ((sunriseMoonLon + sunLonSunrise) % 360 + 360) % 360;
            const yogaIdx = Math.floor(yogaSum / nakSpan) % 27;
            const yogaNameMal = yogaListMal[yogaIdx];
            const nextYogaIdx = (yogaIdx + 1) % 27;
            const nextYogaNameMal = yogaListMal[nextYogaIdx] || "";
            if (nasaData.yogaSumSeries.length > 0) {
                const yogaStartMs = findCrossingMs(nasaData.yogaSumSeries, actualSunriseUtcMs, yogaIdx * nakSpan, 'backward', 72) ?? actualSunriseUtcMs;
                const rawYogaEndMs = findCrossingMs(nasaData.yogaSumSeries, actualSunriseUtcMs, ((yogaIdx + 1) * nakSpan) % 360, 'forward', 72) ?? (actualSunriseUtcMs + 24 * 3600 * 1000);
                const yogaEndMs = Math.max(yogaStartMs + 60000, rawYogaEndMs);
                const yRange = formatDateRangeIst(yogaStartMs, yogaEndMs);
                const rawNextYogaEndMs = findCrossingMs(nasaData.yogaSumSeries, yogaEndMs + 10 * 60 * 1000, ((nextYogaIdx + 1) * nakSpan) % 360, 'forward', 72) ?? (yogaEndMs + 24 * 3600 * 1000);
                const nextYogaEndMs = Math.max(yogaEndMs + 60000, rawNextYogaEndMs);
                const nextYSeqRange = formatSubsequentSequenceIst(yogaEndMs, nextYogaEndMs);
                yogaDetailText = `നിത്യയോഗം അഥവാ ദിവസത്തിന്റെ പൊതുഫലസൂചന ${yogaNameMal} ${yRange}. ശേഷം നിത്യയോഗം ${nextYogaNameMal} ആരംഭം ${nextYSeqRange}.`;
            } else {
                const nextYogaBriefPart = nextYogaNameMal ? ` ശേഷം നിത്യയോഗം ${nextYogaNameMal}.` : "";
                yogaDetailText = `നിത്യയോഗം അഥവാ ദിവസത്തിന്റെ പൊതുഫലസൂചന ${yogaNameMal}.${nextYogaBriefPart}`;
            }

            const getKaranaLabel = (kIdx: number) => {
                if (kIdx === 0) return "കിംസ്തുഘ്നം";
                if (kIdx === 57) return "ശകുനി";
                if (kIdx === 58) return "ചതുഷ്പാദം";
                if (kIdx === 59) return "നാഗവം";
                return movableKaranaListMal[(kIdx - 1) % 7];
            };

            const karanaIdx1 = Math.floor(sunriseTithiDiff / 6.0) % 60;
            const karanaName1 = getKaranaLabel(karanaIdx1);
            if (hasValidTithiSeries) {
                const tithiMidMs = tithiStartMs + ((tithiEndMs - tithiStartMs) / 2);
                const rawK1EndMs = findCrossingMs(nasaData.tithiDiffSeries, actualSunriseUtcMs, ((karanaIdx1 + 1) * 6.0) % 360, 'forward', 72);
                const k1StartMs = tithiStartMs;
                const k1EndMs = Math.max(k1StartMs + 60000, Math.min(tithiEndMs - 60000, (rawK1EndMs !== null && rawK1EndMs > tithiStartMs && rawK1EndMs < tithiEndMs) ? rawK1EndMs : tithiMidMs));

                const karanaIdx2 = (karanaIdx1 + 1) % 60;
                const karanaName2 = getKaranaLabel(karanaIdx2);
                const k2StartMs = k1EndMs;
                const k2EndMs = Math.max(k2StartMs + 60000, tithiEndMs);

                const hasSecondKaranaToday = k1EndMs <= dayEndUtcMs;
                if (hasSecondKaranaToday && karanaName1 !== karanaName2) {
                    const pairKey = `${karanaName1}|${karanaName2}`;
                    const combinedBrief = combinedKaranaBriefMap[pairKey] || `${singleKaranaBriefMap[karanaName1] || ""} ${singleKaranaBriefMap[karanaName2] || ""}`.trim();
                    const fullKRange = formatDateRangeIst(k1StartMs, k2EndMs);
                    karanaDetailText = `ഇന്നത്തെ കരണം ${karanaName1}, ${karanaName2} ${fullKRange}. ${combinedBrief}`;
                } else {
                    const singleBrief = singleKaranaBriefMap[karanaName1] || "";
                    const k1Range = formatDateRangeIst(k1StartMs, k1EndMs);
                    karanaDetailText = `ഇന്നത്തെ കരണം ${karanaName1} ${k1Range}. ${singleBrief}`;
                }
            } else {
                const singleBrief = singleKaranaBriefMap[karanaName1] || "";
                karanaDetailText = `ഇന്നത്തെ കരണം ${karanaName1}. ${singleBrief}`;
            }

            const moonRashiIdx = Math.floor(currentMoonLon / 30.0) % 12;
            const moonRashiName = rashiListMal[moonRashiIdx];
            const moonRashiStars = rashiStarsWithPadaMap[moonRashiIdx] || "";
            const rLordName = rashiLordMap[moonRashiIdx] || "";
            if (rLordName) {
                rashiLordText = `രാശ്യാധിപൻ ${rLordName}.`;
            }
            const nextRashiIdx = (moonRashiIdx + 1) % 12;
            const nextRashiName = rashiListMal[nextRashiIdx];
            const nextRashiStars = rashiStarsWithPadaMap[nextRashiIdx] || "";
            const nextRashiBoundaryDeg = (nextRashiIdx * 30.0) % 360;
            const rashiEndMs = findCrossingMs(nasaData.moonSeries, nowUtcMs, nextRashiBoundaryDeg, 'forward', 72);

            const rashiIntro = `ചന്ദ്രരാശി ${moonRashiName}. ${moonRashiName}ക്കൂറിൽ വരുന്ന നക്ഷത്രങ്ങൾ ${moonRashiStars} എന്നിവയാണ്.`;
            if (rashiEndMs !== null && rashiEndMs > nowUtcMs && rashiEndMs <= dayEndUtcMs + 48 * 3600 * 1000) {
                const rEndFmt = formatDateAndTimeIst(rashiEndMs);
                moonRashiText = `${rashiIntro} ${rEndFmt.fullText} വരെ. ശേഷം ${nextRashiName}ക്കൂറിലേക്ക് മാറുന്നു, അതിലെ നക്ഷത്രങ്ങൾ ${nextRashiStars}.`;
            } else {
                moonRashiText = rashiIntro;
            }

            const ct = buildChandraTaraFromNak(activeNakIdx, moonRashiIdx);
            chandrabalamText = ct.chandrabalamText;
            tarabalamText = ct.tarabalamText;

            const nakDurationMs = Math.max(60000, nakEndMs - nakStartMs);
            const nextNakStartMs = (Math.floor(nakEndMs / 60000) + 1) * 60000;
            const nextNakDurationMs = Math.max(60000, nextNakEndMs - nextNakStartMs);

            const amrita1Start = nakStartMs + (amritakalamStartGhati[nakIdx] / 60.0) * nakDurationMs;
            const amrita1End = Math.max(amrita1Start + 60000, amrita1Start + (4.0 / 60.0) * nakDurationMs);
            const amrita2Start = nextNakStartMs + (amritakalamStartGhati[nextNakIdx] / 60.0) * nextNakDurationMs;
            const amrita2End = Math.max(amrita2Start + 60000, amrita2Start + (4.0 / 60.0) * nextNakDurationMs);

            const validAmrita: Array<{ start: number; end: number }> = [];
            if (amrita1End >= dayStartUtcMs && amrita1Start <= dayEndUtcMs + 12 * 3600 * 1000) validAmrita.push({ start: amrita1Start, end: amrita1End });
            if (amrita2End >= dayStartUtcMs && amrita2Start <= dayEndUtcMs + 24 * 3600 * 1000) validAmrita.push({ start: amrita2Start, end: amrita2End });
            const chosenAmrita = validAmrita[0] || { start: amrita1Start, end: amrita1End };
            if (chosenAmrita) {
                amritakalamText = `അമൃതകാലം അഥവാ ശുഭകാര്യങ്ങൾക്ക് ഏറ്റവും അനുയോജ്യ സമയം ${formatDateRangeIst(chosenAmrita.start, chosenAmrita.end)}.`;
            }

            const varjyam1Start = nakStartMs + (varjyamStartGhati[nakIdx] / 60.0) * nakDurationMs;
            const varjyam1End = Math.max(varjyam1Start + 60000, varjyam1Start + (4.0 / 60.0) * nakDurationMs);
            const varjyam2Start = nextNakStartMs + (varjyamStartGhati[nextNakIdx] / 60.0) * nextNakDurationMs;
            const varjyam2End = Math.max(varjyam2Start + 60000, varjyam2Start + (4.0 / 60.0) * nextNakDurationMs);

            const validVarjyam: Array<{ start: number; end: number }> = [];
            if (varjyam1End >= dayStartUtcMs && varjyam1Start <= dayEndUtcMs + 12 * 3600 * 1000) validVarjyam.push({ start: varjyam1Start, end: varjyam1End });
            if (varjyam2End >= dayStartUtcMs && varjyam2Start <= dayEndUtcMs + 24 * 3600 * 1000) validVarjyam.push({ start: varjyam2Start, end: varjyam2End });
            const chosenVarjyam = validVarjyam[0] || { start: varjyam1Start, end: varjyam1End };
            if (chosenVarjyam) {
                varjyamText = `വർജ്ജ്യം ${formatDateRangeIst(chosenVarjyam.start, chosenVarjyam.end)}. പുതിയ കാര്യങ്ങൾ ഒഴിവാക്കുക.`;
            }

            const anandadiName = anandadiYogaTable[dayIndex]?.[activeNakIdx] || "";
            if (anandadiName) {
                const anandadiBrief = anandadiBriefMap[anandadiName] || "";
                anandadiText = anandadiBrief
                    ? `ഇന്ന് ആനന്ദാദി യോഗപ്രകാരം ${anandadiName}. ${anandadiBrief}`
                    : `ഇന്ന് ആനന്ദാദി യോഗപ്രകാരം ${anandadiName}.`;
            }

            const tithiNum1to15 = (activeTithiIdx % 15) + 1;
            const isBhadraTithi = (tithiNum1to15 === 2 || tithiNum1to15 === 7 || tithiNum1to15 === 12);
            const isPushkaraDay = (dayIndex === 0 || dayIndex === 2 || dayIndex === 6);
            const tripushkaraNaks = [2, 6, 11, 15, 20, 24];
            const dwipushkaraNaks = [4, 13, 22];

            if (isPushkaraDay && isBhadraTithi && tripushkaraNaks.includes(activeNakIdx)) {
                pushkaraText = `ഫലങ്ങൾ ഇരട്ടിയാകുന്ന ത്രിപുഷ്കര യോഗം.`;
            } else if (isPushkaraDay && isBhadraTithi && dwipushkaraNaks.includes(activeNakIdx)) {
                pushkaraText = `ഫലങ്ങൾ ഇരട്ടിയാകുന്ന ദ്വിപുഷ്കര യോഗം.`;
            }

            extraYogasText = buildSpecialYogasSpeech(dayIndex, activeNakIdx);

            const gandantaBoundaries = [0, 120, 240];
            for (const bDeg of gandantaBoundaries) {
                const startTarget = (bDeg - 3.3333 + 360) % 360;
                const endTarget = (bDeg + 3.3333) % 360;
                const gStartMs = findCrossingMs(nasaData.moonSeries, actualSunriseUtcMs, startTarget, 'backward', 72);
                if (gStartMs === null) continue;
                const gEndMs = findCrossingMs(nasaData.moonSeries, gStartMs + 10 * 60 * 1000, endTarget, 'forward', 12);
                if (gEndMs === null) continue;
                const durationMins = (gEndMs - gStartMs) / 60000.0;
                if (durationMins >= 30 && durationMins <= 240 && gEndMs >= dayStartUtcMs && gStartMs <= dayEndUtcMs) {
                    gandantaText = `ഗണ്ഡാന്ത സമയം ${formatDateRangeIst(gStartMs, gEndMs)}. ഇത് നക്ഷത്ര-രാശി സന്ധിയിലെ മാറ്റസമയം ആയതിനാൽ പ്രധാനപ്പെട്ട കാര്യങ്ങൾ ശ്രദ്ധയോടെ ചെയ്യുക.`;
                    break;
                }
            }

            const panchakaRem = ((activeTithiIdx + 1) + weekdayNum + (activeNakIdx + 1) + (moonRashiIdx + 1)) % 9;
            const panchakaDetailMap: { [key: number]: string } = {
                1: "മൃത്യു പഞ്ചക ദോഷം. യാത്രകളിലും ആരോഗ്യ കാര്യങ്ങളിലും ജാഗ്രത പാലിക്കുക.",
                2: "അഗ്നി പഞ്ചക ദോഷം. ചൂട്, വൈദ്യുതി, അഗ്നി എന്നിവയിൽ കരുതൽ വേണം.",
                4: "രാജ പഞ്ചക ദോഷം. ഭരണപരവും ഔദ്യോഗികവുമായ കാര്യങ്ങളിൽ ശ്രദ്ധിക്കുക.",
                6: "ചോര പഞ്ചക ദോഷം. സാമ്പത്തിക ഇടപാടുകളിലും വിലപ്പെട്ട വസ്തുക്കളിലും ജാഗ്രത വേണം.",
                8: "രോഗ പഞ്ചക ദോഷം. ആരോഗ്യ കാര്യങ്ങളിലും വിശ്രമത്തിലും ശ്രദ്ധ പാലിക്കുക."
            };
            if (panchakaDetailMap[panchakaRem]) {
                panchakaText = `${panchakaDetailMap[panchakaRem]}`;
            }
        } else {
            const nakshatraMal = freeAstro.nakshatraMal || "ലഭ്യമല്ല";
            nakshatraDetailText = `നക്ഷത്രം ${nakshatraMal}.`;
            const isWaningByApi = freeAstro.pakshaRaw.includes("krishna") || freeAstro.pakshaRaw.includes("waning") || freeAstro.pakshaRaw.includes("കറുത്ത");
            const isWaxingByApi = freeAstro.pakshaRaw.includes("shukla") || freeAstro.pakshaRaw.includes("waxing") || freeAstro.pakshaRaw.includes("വെളുത്ത");

            if (freeAstro.tithiMal) {
                tithiDetailText = `തിഥി ${freeAstro.tithiMal}.`;
                const foundTIdx = tithiListMal.indexOf(freeAstro.tithiMal);
                if (foundTIdx !== -1) {
                    const resolvedTIdx = isWaningByApi && foundTIdx < 15 ? foundTIdx + 15 : foundTIdx;
                    activeTithiIdx = resolvedTIdx;
                    if (isWaningByApi) pakshamText = "കറുത്ത പക്ഷം.";
                    else if (isWaxingByApi) pakshamText = "വെളുത്ത പക്ഷം.";
                    else pakshamText = resolvedTIdx < 15 ? "വെളുത്ത പക്ഷം." : "കറുത്ത പക്ഷം.";
                }
            }

            const foundNIdx = nakshatraListMal.indexOf(nakshatraMal);
            if (foundNIdx !== -1) {
                activeNakIdx = foundNIdx;
                if (nakshatraLordMap[foundNIdx]) {
                    nakshatraLordText = `നക്ഷത്രാധിപൻ ${nakshatraLordMap[foundNIdx]}.`;
                }
                const estMoonRashiIdx = freeAstro.moonSignId
                    ? ((freeAstro.moonSignId - 1 + 12) % 12)
                    : (Math.floor((foundNIdx * (360 / 27)) / 30) % 12);
                const estRashiName = rashiListMal[estMoonRashiIdx];
                const estRashiStars = rashiStarsWithPadaMap[estMoonRashiIdx] || "";
                moonRashiText = `ചന്ദ്രരാശി ${estRashiName}. ${estRashiName}ക്കൂറിൽ വരുന്ന നക്ഷത്രങ്ങൾ ${estRashiStars} എന്നിവയാണ്.`;
                if (rashiLordMap[estMoonRashiIdx]) {
                    rashiLordText = `രാശ്യാധിപൻ ${rashiLordMap[estMoonRashiIdx]}.`;
                }
                const ct = buildChandraTaraFromNak(foundNIdx, estMoonRashiIdx);
                chandrabalamText = ct.chandrabalamText;
                tarabalamText = ct.tarabalamText;

                const anandadiName = anandadiYogaTable[dayIndex]?.[foundNIdx] || "";
                if (anandadiName) {
                    const anandadiBrief = anandadiBriefMap[anandadiName] || "";
                    anandadiText = anandadiBrief
                        ? `ഇന്ന് ആനന്ദാദി യോഗപ്രകാരം ${anandadiName}. ${anandadiBrief}`
                        : `ഇന്ന് ആനന്ദാദി യോഗപ്രകാരം ${anandadiName}.`;
                }
                extraYogasText = buildSpecialYogasSpeech(dayIndex, foundNIdx);
            }
        }

        const pujaParts: string[] = [];

        const isVishnuSpecial = (activeTithiIdx === 10 || activeTithiIdx === 25 || activeTithiIdx === 11 || activeTithiIdx === 26 || activeNakIdx === 21);

        if (dayIndex === 4 && isVishnuSpecial) {
            pujaParts.push(`ഇന്ന് മഹാവിഷ്ണു പൂജയ്ക്കും സഹസ്രനാമ ജപത്തിനും ഗുരു പൂജയ്ക്കും അതിവിശേഷമാണ്.`);
        } else {
            if (weekdayPujaMap[dayIndex]) {
                pujaParts.push(weekdayPujaMap[dayIndex]);
            }
            if (isVishnuSpecial && dayIndex !== 4) {
                pujaParts.push(`ഇന്ന് മഹാവിഷ്ണു പൂജയ്ക്കും സഹസ്രനാമ ജപത്തിനും അതിവിശേഷമാണ്.`);
            }
        }

        if (activeTithiIdx !== -1) {
            if ((activeTithiIdx === 12 || activeTithiIdx === 27) && ssMins > 0) {
                const pradoshaStartRaw = minsToTime(ssMins - 72);
                const pradoshaEndRaw = minsToTime(ssMins + 72);
                pujaParts.push(`പ്രദോഷ പൂജാ സമയം ${formatTimeSpoken(pradoshaStartRaw)} മുതൽ ${formatTimeSpoken(pradoshaEndRaw)} വരെ.`);
            }

            const shivaRem = (((activeTithiIdx + 1) * 2) + 5) % 7;
            if (shivaRem === 1) {
                pujaParts.push(`ഇന്ന് ശിവവാസം കൈലാസത്തിൽ ആയതിനാൽ സുഖത്തിനും സമാധാനത്തിനും അഭിഷേകം അത്യുത്തമം.`);
            } else if (shivaRem === 2) {
                pujaParts.push(`ഇന്ന് ശിവവാസം ഗൗരീസന്നിധിയിൽ ആയതിനാൽ സൗഭാഗ്യത്തിനും ഐശ്വര്യത്തിനും അഭിഷേകം അത്യുത്തമം.`);
            } else if (shivaRem === 3) {
                pujaParts.push(`ഇന്ന് ശിവവാസം വൃഷഭവാഹനത്തിൽ ആയതിനാൽ അഭീഷ്ടസിദ്ധിക്കും കാര്യവിജയത്തിനും അഭിഷേകം അത്യുത്തമം.`);
            }

            const isAgniEarth = (((activeTithiIdx + 1) + weekdayNum + 1) % 4) === 0;
            if (isAgniEarth) {
                pujaParts.push(`അഗ്നിവാസം പൃഥ്വിയിൽ ആയതിനാൽ ഹോമങ്ങൾക്ക് ഉത്തമം.`);
            }
        }

        const isBhagavathiSpecial = (
            dayIndex === 2 || dayIndex === 5 ||
            activeTithiIdx === 14 || activeTithiIdx === 7 || activeTithiIdx === 22 || activeTithiIdx === 8 || activeTithiIdx === 23 ||
            activeNakIdx === 1 || activeNakIdx === 2 || activeNakIdx === 10 || activeNakIdx === 11
        );
        if (isBhagavathiSpecial && dayIndex !== 2 && dayIndex !== 5) {
            pujaParts.push(`ഇന്ന് ഭഗവതി പൂജയ്ക്കും ലളിതാ സഹസ്രനാമ ജപത്തിനും അതിവിശേഷമാണ്.`);
        }

        if (activeTithiIdx === 3 || activeTithiIdx === 18) {
            pujaParts.push(`ഇന്ന് ഗണപതി പൂജയ്ക്ക് വിശേഷം.`);
        }

        if (activeTithiIdx === 5 || activeTithiIdx === 20 || activeNakIdx === 7) {
            pujaParts.push(`ഇന്ന് സുബ്രഹ്മണ്യ പൂജയ്ക്കും വഴിപാടുകൾക്കും അതിവിശേഷമാണ്.`);
        }

        const hasShaniMentionAlready = dayIndex === 6;
        if (!hasShaniMentionAlready && (activeNakIdx === 11 || activeNakIdx === 16)) {
            pujaParts.push(`ഇന്ന് ശാസ്താ പൂജയ്ക്കും ശനിദോഷ പരിഹാരത്തിനും അതിവിശേഷമാണ്.`);
        }

        if (activeNakIdx === 8) {
            pujaParts.push(`ഇന്ന് ആയില്യം നാഗപൂജയ്ക്കും നൂറും പാലും സമർപ്പിക്കാനും അതിവിശേഷമാണ്.`);
        }

        if (pujaParts.length > 0) {
            pujaVisheshangalText = `ഇന്നത്തെ പൂജാവിശേഷങ്ങൾ. ${pujaParts.join(" ")}`;
        }

        const sections = [
            `${malMonthText} ഇന്നത്തെ സമ്പൂർണ്ണ പഞ്ചാംഗം. ${rithuText} ${ayanamText} ${njattuvelaText} ${sankrantiText}`,
            `${varaadhipanText} ${nakshatraLordText} ${rashiLordText} ${sunriseText} ${sunsetText} ${moonriseText} ${moonsetText} ${dinamanamText} ${illuminationText}`,
            `${specialEventText} ${pakshamText} ${tithiDetailText} ${nakshatraDetailText} ${yogaDetailText} ${karanaDetailText}`,
            `${moonRashiText} ${chandrabalamText} ${tarabalamText}`,
            `ഇന്നത്തെ ശുഭമുഹൂർത്തങ്ങളും വിശേഷയോഗങ്ങളും. ${brahmaText} ${amritakalamText} ${abhijitText} ${anandadiText} ${pushkaraText} ${extraYogasText}`,
            `ഇന്നത്തെ ദോഷസമയങ്ങളും യാത്രാ നിർദ്ദേശങ്ങളും. ${rahuText} ${gulikaText} ${yamaText} ${durmuhurthamText} ${varjyamText} ${gandantaText} ${panchakaText} ${dishaShoolaText}`,
            `${pujaVisheshangalText}`
        ];

        const rawSpeech = sections
            .join(" ")
            .replace(/\s+/g, " ")
            .trim();

        const textToSpeak = enforceEsp32ChunkLimit(rawSpeech, 72);

        res.json({ speech: textToSpeak });

    } catch (error: any) {
        console.error("Error fetching Panchangam:", error.message);
        res.status(500).json({ error: "Error occurred" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
