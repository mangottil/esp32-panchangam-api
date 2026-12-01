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
    0: "അശ്വതി, ഭരണി, കാർത്തിക ഒന്നാം പാദം",
    1: "കാർത്തിക രണ്ടാം പാദം മുതൽ, രോഹിണി, മകയിരം ആദ്യ രണ്ട് പാദം",
    2: "മകയിരം മൂന്നാം പാദം മുതൽ, തിരുവാതിര, പുണർതം മൂന്നാം പാദം വരെ",
    3: "പുണർതം നാലാം പാദം, പൂയം, ആയില്യം",
    4: "മകം, പൂരം, ഉത്രം ഒന്നാം പാദം",
    5: "ഉത്രം രണ്ടാം പാദം മുതൽ, അത്തം, ചിത്തിര രണ്ടാം പാദം വരെ",
    6: "ചിത്തിര മൂന്നാം പാദം മുതൽ, ചോതി, വിശാഖം മൂന്നാം പാദം വരെ",
    7: "വിശാഖം നാലാം പാദം, അനിഴം, തൃക്കേട്ട",
    8: "മൂലം, പൂരാടം, ഉത്രാടം ഒന്നാം പാദം",
    9: "ഉത്രാടം രണ്ടാം പാദം മുതൽ, തിരുവോണം, അവിട്ടം രണ്ടാം പാദം വരെ",
    10: "അവിട്ടം മൂന്നാം പാദം മുതൽ, ചതയം, പൂരൂരുട്ടാതി മൂന്നാം പാദം വരെ",
    11: "പൂരൂരുട്ടാതി നാലാം പാദം മുതൽ, ഉത്തൃട്ടാതി, രേവതി"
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

const malGregorianMonthMap: { [key: number]: string } = {
    1: "ജനുവരി", 2: "ഫെബ്രുവരി", 3: "മാർച്ച്", 4: "ഏപ്രിൽ",
    5: "മെയ്", 6: "ജൂൺ", 7: "ജൂലൈ", 8: "ഓഗസ്റ്റ്",
    9: "സെപ്റ്റംബർ", 10: "ഒക്ടോബർ", 11: "നവംബർ", 12: "ഡിസംബർ"
};

const njattuvelaList = [
    "അശ്വതി", "ഭരണി", "കാർത്തിക", "രോഹിണി", "മകയിരം", "തിരുവാതിര",
    "പുണർതം", "പൂയം", "ആയില്യം", "മകം", "പൂരം", "ഉത്രം",
    "അത്തം", "ചിത്തിര", "ചോതി", "വിശാഖം", "അനിഴം", "തൃക്കേട്ട",
    "മൂലം", "പൂരാടം", "ഉത്രാടം", "തിരുവോണം", "അവിട്ടം", "ചതയം",
    "പൂരൂരുട്ടാതി", "ഉത്തൃട്ടാതി", "രേവതി"
];

const rithuMap: { [key: number]: string } = {
    1: "വസന്ത ഋതു", 2: "വസന്ത ഋതു",
    3: "ഗ്രീഷ്മ ഋതു", 4: "ഗ്രീഷ്മ ഋതു",
    5: "വർഷ ഋതു", 6: "വർഷ ഋതു",
    7: "ശരത് ഋതു", 8: "ശരത് ഋതു",
    9: "ഹേമന്ത ഋതു", 10: "ഹേമന്ത ഋതു",
    11: "ശിശിര ഋതു", 12: "ശിശിര ഋതു"
};

const varaadhipanMap: { [key: number]: string } = {
    1: "സൂര്യൻ", 2: "ചന്ദ്രൻ", 3: "ചൊവ്വ", 4: "ബുധൻ",
    5: "വ്യാഴം", 6: "വെള്ളി", 7: "ശനി"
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
    "ആനന്ദയോഗം": "സന്തോഷവും, അനുകൂല ഫലങ്ങളും നൽകുന്ന നല്ല യോഗമാണ്.",
    "കാലദണ്ഡയോഗം": "തിടുക്കവും, പ്രയാസങ്ങളും ഉണ്ടാകാൻ ഇടയുള്ളതിനാൽ, കരുതലോടെ നീങ്ങുക.",
    "ധൂമ്രയോഗം": "ചെറിയ മങ്ങലുകളോ, അലച്ചിലോ വരാവുന്ന യോഗമാണ്, ശ്രദ്ധിക്കുക.",
    "പ്രജാപതിയോഗം": "കുടുംബ കാര്യങ്ങൾക്കും, പുതിയ തുടക്കങ്ങൾക്കും, നല്ല പിന്തുണ നൽകും.",
    "സൗമ്യയോഗം": "ശാന്തതയും, സൗഹാർദ്ദവും, അനുകൂലതയും, നൽകുന്ന യോഗമാണ്.",
    "ധ്വാങ്ക്ഷയോഗം": "മനഃക്ലേശമോ, അസ്വസ്ഥതയോ, ഉണ്ടാകാമെന്നതിനാൽ, ശാന്തത പാലിക്കുക.",
    "ധ്വജയോഗം": "മുന്നേറ്റവും, നേട്ടങ്ങളും, നൽകുന്ന ശുഭയോഗമാണ്.",
    "ശ്രീവത്സയോഗം": "ഐശ്വര്യവും, സന്തോഷവും, നൽകുന്ന നല്ല യോഗമാണ്.",
    "വജ്രയോഗം": "ഉറപ്പും, കരുത്തും, നൽകുന്ന യോഗമാണ്, ശ്രദ്ധയോടെ പ്രവർത്തിക്കുക.",
    "മുദ്ഗരയോഗം": "കഠിനാധ്വാനത്തിലൂടെ, ഫലം കാണുന്ന യോഗമാണ്.",
    "ഛത്രയോഗം": "സംരക്ഷണവും, മാനസിക ബലവും, നൽകുന്ന നല്ല യോഗമാണ്.",
    "മിത്രയോഗം": "സൗഹൃദവും, സഹകരണവും, ലഭിക്കുന്ന നല്ല യോഗമാണ്.",
    "മാനസയോഗം": "മനസ്സിന് സന്തോഷവും, വ്യക്തതയും, നൽകുന്ന യോഗമാണ്.",
    "പദ്മയോഗം": "ശുഭഫലങ്ങളും, ഐശ്വര്യവും, നൽകുന്ന യോഗമാണ്.",
    "ലുമ്പകയോഗം": "ചെറിയ തടസ്സങ്ങൾ വരാവുന്ന യോഗമാണ്, ജാഗ്രത പാലിക്കുക.",
    "ഉത്പാതയോഗം": "ചെറിയ തടസ്സങ്ങളോ, മാറ്റങ്ങളോ ഉണ്ടാകാമെന്നതിനാൽ, ശ്രദ്ധയോടെ നീങ്ങുക.",
    "മൃത്യുയോഗം": "പ്രധാന നീക്കങ്ങളിൽ, ജാഗ്രത പാലിക്കേണ്ട യോഗമാണ്.",
    "കാണയോഗം": "ചെറിയ അസ്വസ്ഥതകൾ വരാവുന്ന യോഗമാണ്, സൂക്ഷിക്കുക.",
    "സിദ്ധിയോഗം": "കാര്യവിജയവും, പൂർത്തീകരണവും, നൽകുന്ന നല്ല യോഗമാണ്.",
    "ശുഭയോഗം": "മംഗളകാര്യങ്ങൾക്ക്, അനുകൂലമായ നല്ല യോഗമാണ്.",
    "അമൃതയോഗം": "ഏറ്റവും നല്ല ഫലങ്ങൾ നൽകുന്ന, വിശേഷ യോഗമാണ്.",
    "മുസലയോഗം": "ശ്രമഭാരം കൂടുതലായി തോന്നാം, കരുതലോടെ പ്രവർത്തിക്കുക.",
    "ഗദയോഗം": "ജാഗ്രതയോടെയും, നിയന്ത്രണത്തോടെയും, മുന്നോട്ട് പോകുക.",
    "മാതംഗയോഗം": "പ്രൗഢിയും, ഉയർച്ചയും, നൽകുന്ന നല്ല യോഗമാണ്.",
    "രാക്ഷസയോഗം": "തർക്കങ്ങളും, പിരിമുറുക്കവും, ഒഴിവാക്കി, ശാന്തത പാലിക്കുക.",
    "ചരയോഗം": "യാത്രകൾക്കും, മാറ്റങ്ങൾക്കും, അനുകൂലമായ യോഗമാണ്.",
    "സ്ഥിരയോഗം": "സ്ഥിരമായ നേട്ടങ്ങൾക്കും, അടിത്തറയ്ക്കും, നല്ല യോഗമാണ്.",
    "പ്രവർദ്ധയോഗം": "വളർച്ചയും, പുരോഗതിയും, നൽകുന്ന നല്ല യോഗമാണ്."
};

const numToMal: { [key: number]: string } = {
    0: "പൂജ്യം", 1: "ഒന്ന്", 2: "രണ്ട്", 3: "മൂന്ന്", 4: "നാല്", 5: "അഞ്ച്",
    6: "ആറ്", 7: "ഏഴ്", 8: "എട്ട്", 9: "ഒൻപത്", 10: "പത്ത്",
    11: "പതിനൊന്ന്", 12: "പന്ത്രണ്ട്", 13: "പതിമൂന്ന്", 14: "പതിനാല്", 15: "പതിനഞ്ച്",
    16: "പതിനാറ്", 17: "പതിനേഴ്", 18: "പതിനെട്ട്", 19: "പത്തൊൻപത്", 20: "ഇരുപത്",
    30: "മുപ്പത്", 40: "നാൽപത്", 50: "അമ്പത്", 60: "അറുപത്", 70: "എഴുപത്",
    80: "എൺപത്", 90: "തൊണ്ണൂറ്", 100: "നൂറ്"
};

const tensPrefixMal: { [key: number]: string } = {
    20: "ഇരുപത്തി",
    30: "മുപ്പത്തി",
    40: "നാൽപത്തി",
    50: "അമ്പത്തി",
    60: "അറുപത്തി",
    70: "എഴുപത്തി",
    80: "എൺപത്തി",
    90: "തൊണ്ണൂറ്റി"
};

function numberToMalayalam(n: number): string {
    const val = Math.max(0, Math.floor(Number(n) || 0));
    if (numToMal[val]) return numToMal[val];
    if (val > 20 && val < 100) {
        const tens = Math.floor(val / 10) * 10;
        const units = val % 10;
        if (units === 0) return numToMal[tens];
        const prefix = tensPrefixMal[tens] || numToMal[tens];
        return `${prefix}${numToMal[units]}`;
    }
    return String(val);
}

const ordinalMalMap: { [key: number]: string } = {
    1: "ഒന്നാം", 2: "രണ്ടാം", 3: "മൂന്നാം", 4: "നാലാം", 5: "അഞ്ചാം",
    6: "ആറാം", 7: "ഏഴാം", 8: "എട്ടാം", 9: "ഒൻപതാം", 10: "പത്താം",
    11: "പതിനൊന്നാം", 12: "പന്ത്രണ്ടാം", 13: "പതിമൂന്നാം", 14: "പതിനാലാം", 15: "പതിനഞ്ചാം",
    16: "പതിനാറാം", 17: "പതിനേഴാം", 18: "പതിനെട്ടാം", 19: "പത്തൊൻപതാം", 20: "ഇരുപതാം",
    21: "ഇരുപത്തിയൊന്നാം", 22: "ഇരുപത്തിരണ്ടാം", 23: "ഇരുപത്തിമൂന്നാം", 24: "ഇരുപത്തിനാലാം", 25: "ഇരുപത്തിയഞ്ചാം",
    26: "ഇരുപത്തിയാറാം", 27: "ഇരുപത്തിയേഴാം", 28: "ഇരുപത്തിയെട്ടാം", 29: "ഇരുപത്തിയൊൻപതാം", 30: "മുപ്പതാം",
    31: "മുപ്പത്തിയൊന്നാം", 32: "മുപ്പത്തിരണ്ടാം"
};

function formatMalayalamOrdinalDate(dayNum: number): string {
    const d = Math.max(1, Math.floor(Number(dayNum) || 1));
    const ord = ordinalMalMap[d] || `${numberToMalayalam(d)}ാം`;
    return `${ord} തിയ്യതി`;
}

// സമയവിഭജന നിയമം:
// 12:00 AM - 1:00 AM (00:00 - 01:00) -> അർദ്ധരാത്രി
// 1:00 AM ശേഷം - 5:59 AM (01:01 - 05:59) -> പുലർച്ചെ
// 6:00 AM - 7:00 AM (06:00 - 07:00) -> അതിരാവിലെ
// 7:00 AM ശേഷം - 11:59 AM (07:01 - 11:59) -> രാവിലെ
// 12:00 PM - 3:00 PM (12:00 - 15:00) -> ഉച്ചയ്ക്ക്
// 3:00 PM ശേഷം - 5:30 PM (15:01 - 17:30) -> വൈകുന്നേരം
// 5:30 PM ശേഷം - 7:00 PM (17:31 - 19:00) -> സന്ധ്യയ്ക്ക്
// 7:00 PM ശേഷം - 11:59 PM (19:01 - 23:59) -> രാത്രി
function getMalayalamPeriod(h: number, m: number): string {
    const mins = h * 60 + m;
    if (mins <= 60) return "അർദ്ധരാത്രി ";
    if (mins < 360) return "പുലർച്ചെ ";
    if (mins <= 420) return "അതിരാവിലെ ";
    if (mins < 720) return "രാവിലെ ";
    if (mins <= 900) return "ഉച്ചയ്ക്ക് ";
    if (mins <= 1050) return "വൈകുന്നേരം ";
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
    const hWord = numberToMalayalam(h12);
    const prefix = kind === 'sunrise' ? "അതിരാവിലെ " : "സന്ധ്യയ്ക്ക് ";

    if (m === 0) {
        return `${prefix}${hWord} മണി`;
    }
    const mWord = numberToMalayalam(m);
    return `${prefix}${hWord} മണി, ${mWord} മിനിറ്റ്`;
}

function formatTimeSpoken(timeStr: string): string {
    if (!timeStr || timeStr === "ലഭ്യമല്ല") return "ലഭ്യമല്ല";
    const parsed = parseLooseTimeParts(timeStr);
    if (!parsed) return timeStr;

    const { h, m } = parsed;
    const period = getMalayalamPeriod(h, m);

    let h12 = h % 12;
    if (h12 === 0) h12 = 12;
    const hWord = numberToMalayalam(h12);

    if (m === 0) {
        return `${period}${hWord} മണി`;
    } else if (m === 30) {
        const halfWords: { [key: number]: string } = {
            1: "ഒന്നര", 2: "രണ്ടര", 3: "മൂന്നര", 4: "നാലര", 5: "അഞ്ചര", 6: "ആറര",
            7: "ഏഴര", 8: "എട്ടര", 9: "ഒൻപതര", 10: "പത്തര", 11: "പതിനൊന്നര", 12: "പന്ത്രണ്ടര"
        };
        return `${period}${halfWords[h12] || `${hWord} മണി, മുപ്പത് മിനിറ്റ്`}`;
    } else {
        const mWord = numberToMalayalam(m);
        return `${period}${hWord} മണി, ${mWord} മിനിറ്റ്`;
    }
}

// UTC മില്ലിസെക്കൻഡിനെ ഇന്ത്യൻ സ്റ്റാൻഡേർഡ് ടൈം (+5:30) ആക്കി ശാസ്ത്രീയമായി തീയതിയും സമയവും രൂപപ്പെടുത്തുന്നു
function formatDateAndTimeIst(utcMs: number): { dateText: string; timeText: string; fullText: string } {
    const roundedUtcMs = Math.round(utcMs / 60000) * 60000;
    const istOffsetMs = 5.5 * 3600 * 1000;
    const d = new Date(roundedUtcMs + istOffsetMs);
    const m = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    const h = d.getUTCHours();
    const min = d.getUTCMinutes();

    const period = getMalayalamPeriod(h, min);

    let h12 = h % 12;
    if (h12 === 0) h12 = 12;
    const hWord = numberToMalayalam(h12);
    const mWord = numberToMalayalam(min);

    const timeText = min === 0
        ? `${period}${hWord} മണി`
        : `${period}${hWord} മണി, ${mWord} മിനിറ്റ്`;

    const monthName = malGregorianMonthMap[m] || String(m);
    const dateText = `${monthName} ${formatMalayalamOrdinalDate(day)}`;

    return {
        dateText,
        timeText,
        fullText: `${dateText}, ${timeText}`
    };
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

    const nWord = numberToMalayalam(nazhika);
    const vWord = numberToMalayalam(vinazhika);
    return vinazhika === 0
        ? `ഉദയാൽപരം, ${nWord} നാഴിക, വരെ ആണ്.`
        : `ഉദയാൽപരം, ${nWord} നാഴിക, ${vWord} വിനാഴിക, വരെ ആണ്.`;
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

// ESP32 മെമ്മറി സുരക്ഷയ്ക്കായി ഒരൊറ്റ ചങ്കും 74 UTF-8 ബൈറ്റ്സിൽ കൂടാതെ സൂക്ഷിക്കുന്ന ഫിൽട്ടർ
function enforceEsp32ChunkLimit(text: string, maxBytes: number = 74): string {
    const tokens = text.split(/([,.])/);
    let result = "";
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

        for (const w of words) {
            const candidate = current ? `${current} ${w}` : w;
            if (Buffer.byteLength(candidate, 'utf8') <= maxBytes) {
                current = candidate;
            } else {
                if (current) subChunks.push(current);
                current = w;
            }
        }
        if (current) subChunks.push(current);
        result += leadingSpace + subChunks.join(", ") + punct;
    }
    return result;
}

// വിശേഷ യോഗങ്ങൾ
function buildSpecialYogasSpeech(dayIndex: number, nakIdx: number): string {
    const parts: string[] = [];

    const amritaSiddhiMap: { [key: number]: number } = {
        0: 12, 1: 4, 2: 0, 3: 16, 4: 7, 5: 26, 6: 3
    };
    if (nakIdx !== -1 && amritaSiddhiMap[dayIndex] === nakIdx) {
        const nakName = nakshatraListMal[nakIdx];
        parts.push(`ഇന്ന് അമൃതസിദ്ധയോഗം. പുതിയ കാര്യങ്ങൾ തുടങ്ങാനും, വിജയം നേടാനും, നല്ല യോഗമാണിത്. മനസ്സമാധാനവും, ശുഭഫലവും നൽകും. ${nakName} നക്ഷത്രക്കാർക്കും, അനുകൂല നാളുകൾക്കും, വിശേഷ ഗുണമുണ്ട്.`);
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
        parts.push(`ഇന്ന് സിദ്ധയോഗം. തുടങ്ങിവെച്ച കാര്യങ്ങൾ, തടസ്സമില്ലാതെ, പൂർത്തിയാക്കാൻ, ബലം നൽകും. സ്ഥിരതയും, കാര്യവിജയവും ഉണ്ടാകും. ${nakName} നക്ഷത്രക്കാർക്ക്, അനുകൂല ഫലം ലഭിക്കും.`);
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
        parts.push(`ഇന്ന് സർവ്വാർത്ഥസിദ്ധയോഗം. പലവിധ കാര്യങ്ങളിലും, അനുകൂല ഫലവും, മുന്നേറ്റവും, ലഭിക്കും. പ്രധാന നീക്കങ്ങൾക്ക്, നല്ല പിന്തുണയുണ്ട്. ${nakName} നക്ഷത്രക്കാർക്ക്, ഗുണകരമായ ദിവസമാണിത്.`);
    }

    const raviNaks = [2, 3, 4, 6, 7, 11, 12, 16, 21];
    if (nakIdx !== -1 && (dayIndex === 0 || raviNaks.includes(nakIdx))) {
        const nakName = nakshatraListMal[nakIdx];
        parts.push(`ഇന്ന് രവിയോഗം. ആത്മവിശ്വാസവും, വ്യക്തതയും, വർദ്ധിപ്പിക്കുന്ന യോഗമാണിത്. തടസ്സങ്ങൾ നീങ്ങി, മുന്നോട്ട് പോകാൻ സഹായിക്കും. ${nakName} നക്ഷത്രക്കാർക്ക്, നല്ല ബലം നൽകും.`);
    }

    if (nakIdx === 7 && (dayIndex === 4 || dayIndex === 0)) {
        const label = dayIndex === 4 ? "ഗുരുപുഷ്യയോഗം" : "അമൃതപുഷ്യയോഗം";
        parts.push(`ഇന്ന് ${label}. ധനവളർച്ചയ്ക്കും, കുടുംബ ഐശ്വര്യത്തിനും, ദീർഘകാല, നേട്ടങ്ങൾക്കും, വളരെ ശ്രേഷ്ഠമാണ്. പൂയം നക്ഷത്രക്കാർക്കും, ശുഭനാളുകൾക്കും, വലിയ ഗുണം ചെയ്യും.`);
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
        `ചന്ദ്രബല പ്രകാരം, നാലാം കൂറായ, ${r4Stars}, എന്ന ${r4Name}ക്കൂറും, പന്ത്രണ്ടാം കൂറായ, ${r12Stars}, എന്ന ${r12Name}ക്കൂറും, ശ്രദ്ധിക്കുക.`,
        `ഇവർ, യാത്രകളിലും, സാമ്പത്തിക, ഇടപാടുകളിലും, ജാഗ്രത പാലിക്കുക.`,
        `അഷ്ടമക്കൂറായ, ${r8Stars}, എന്ന ${r8Name} കൂറുകാർ, തിടുക്കത്തിലുള്ള, തീരുമാനങ്ങൾ, ഒഴിവാക്കുക.`,
        `പ്രത്യേകിച്ച്, ${ashtamaStars}, നക്ഷത്രക്കാർക്ക്, ഇന്ന് ചന്ദ്രാഷ്ടമം, ആണ്.`,
        `ബാക്കിയുള്ള, എല്ലാ കൂറുകാർക്കും, ഇന്ന് ചന്ദ്രബലം, അനുകൂലമാണ്.`
    ].join(" ");

    const cautionStars: string[] = [];
    for (let k = 0; k < 27; k++) {
        const tara = (((nakIdx - k + 27) % 27) % 9) + 1;
        if (tara === 3 || tara === 5 || tara === 7) {
            cautionStars.push(nakshatraListMal[k]);
        }
    }
    const tGroup1 = cautionStars.slice(0, 3).join(", ");
    const tGroup2 = cautionStars.slice(3, 6).join(", ");
    const tGroup3 = cautionStars.slice(6).join(", ");

    const tarabalamText = [
        `താരാബല പ്രകാരം, ${tGroup1}, നക്ഷത്രക്കാർ, ശ്രദ്ധിക്കുക.`,
        `കൂടാതെ, ${tGroup2}, നക്ഷത്രക്കാരും, ശ്രദ്ധിക്കുക.`,
        `അതുപോലെ, ${tGroup3}, നക്ഷത്രക്കാർക്കും, ജാഗ്രത വേണം.`,
        `ബാക്കിയുള്ള, എല്ലാ നക്ഷത്രക്കാർക്കും, ഇന്ന് താരാബലം, അനുകൂലമാണ്.`
    ].join(" ");

    return { chandrabalamText, tarabalamText };
}

// ==========================================
// NASA JPL HORIZONS ASTRONOMY ENGINE (PATTARUPARAMBU, TIRUR)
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
    weekdayNum: number;
    sunSignId?: number;
    sunDegree?: number;
    moonSignId?: number;
}

const monthAbbrToNum: { [key: string]: number } = {
    JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
    JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11
};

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

function parseHorizonsFlexible(resultText: string): { points: EphemPoint[]; riseSetEvents: RiseSetEvent[] } {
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

function findCrossingMs(
    series: EphemPoint[],
    refMs: number,
    targetDeg: number,
    direction: 'backward' | 'forward'
): number {
    if (series.length === 0) return refMs;
    const stepMs = 15 * 60 * 1000;
    const maxHours = 36;
    let tPrev = refMs;
    let dPrev = ((getValueAtMs(series, tPrev) - targetDeg + 180) % 360 + 360) % 360 - 180;

    for (let i = 1; i <= maxHours * 4; i++) {
        const tCurr = direction === 'backward' ? refMs - i * stepMs : refMs + i * stepMs;
        const dCurr = ((getValueAtMs(series, tCurr) - targetDeg + 180) % 360 + 360) % 360 - 180;

        if ((dPrev <= 0 && dCurr >= 0) || (dPrev >= 0 && dCurr <= 0)) {
            let a = Math.min(tPrev, tCurr);
            let b = Math.max(tPrev, tCurr);
            for (let iter = 0; iter < 24; iter++) {
                const m = (a + b) / 2;
                const dA = ((getValueAtMs(series, a) - targetDeg + 180) % 360 + 360) % 360 - 180;
                const dM = ((getValueAtMs(series, m) - targetDeg + 180) % 360 + 360) % 360 - 180;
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
    return refMs;
}

function formatDateStr(utcMs: number): string {
    const d = new Date(utcMs);
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

function collectFreeAstroData(rawData: any, fallbackWeekdayNum: number): FreeAstroCollectedData {
    const nakRaw = rawData?.nakshatra?.name || rawData?.request_time_panchang?.nakshatra?.name || "";
    const tithiRaw = rawData?.tithi?.name || rawData?.request_time_panchang?.tithi?.name || "";
    const sunSignRaw = rawData?.request_time_panchang?.sun_sign?.sun_sign_id ?? rawData?.request_time_panchang?.sun_sign?.sign_id;
    const sunDegRaw = rawData?.request_time_panchang?.sun_sign?.degree;
    const moonSignRaw = rawData?.request_time_panchang?.moon_sign?.moon_sign_id;

    return {
        sunrise: rawData?.sunrise || rawData?.request_time_panchang?.sunrise || "",
        sunset: rawData?.sunset || rawData?.request_time_panchang?.sunset || "",
        rahuStart: rawData?.rahu_kalam?.start || rawData?.request_time_panchang?.rahu_kalam?.start || "",
        rahuEnd: rawData?.rahu_kalam?.end || rawData?.request_time_panchang?.rahu_kalam?.end || "",
        nakshatraMal: nakshatraMap[nakRaw] || nakRaw || "",
        tithiMal: tithiMap[tithiRaw] || tithiRaw || "",
        weekdayNum: Number(rawData?.weekday?.number) || fallbackWeekdayNum,
        sunSignId: sunSignRaw !== undefined ? Number(sunSignRaw) : undefined,
        sunDegree: sunDegRaw !== undefined ? Number(sunDegRaw) : undefined,
        moonSignId: moonSignRaw !== undefined ? Number(moonSignRaw) : undefined
    };
}

function crossMatchSunriseSunset(
    apiSunrise: string,
    apiSunset: string,
    nasaSunrise: string,
    nasaSunset: string
): { sunrise: string; sunset: string } {
    const resolvedSunrise = apiSunrise || nasaSunrise || "";
    const resolvedSunset = apiSunset || nasaSunset || "";

    if (apiSunrise && nasaSunrise && Math.abs(timeToMins(apiSunrise) - timeToMins(nasaSunrise)) > 20) {
        console.warn(`Cross-match note (Sunrise): FreeAstroAPI=${apiSunrise}, NASA=${nasaSunrise}`);
    }
    if (apiSunset && nasaSunset && Math.abs(timeToMins(apiSunset) - timeToMins(nasaSunset)) > 20) {
        console.warn(`Cross-match note (Sunset): FreeAstroAPI=${apiSunset}, NASA=${nasaSunset}`);
    }

    return { sunrise: resolvedSunrise, sunset: resolvedSunset };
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
    const siteCoordParam = `SITE_COORD='${lng},${lat},0.012'`;
    const targets: Array<{ key: string; commandId: string; nameMal: string; stepSize: string }> = [
        { key: 'moon', commandId: '301', nameMal: 'ചന്ദ്രൻ', stepSize: '15m' },
        { key: 'sun', commandId: '10', nameMal: 'സൂര്യൻ', stepSize: '15m' },
        { key: 'mercury', commandId: '199', nameMal: 'ബുധൻ', stepSize: '1h' },
        { key: 'venus', commandId: '299', nameMal: 'ശുക്രൻ', stepSize: '1h' },
        { key: 'mars', commandId: '499', nameMal: 'ചൊവ്വ', stepSize: '1h' },
        { key: 'jupiter', commandId: '599', nameMal: 'വ്യാഴം', stepSize: '1h' },
        { key: 'saturn', commandId: '699', nameMal: 'ശനി', stepSize: '1h' }
    ];

    const responses = await Promise.all(
        targets.map((t) => {
            const url = `https://ssd.jpl.nasa.gov/api/horizons.api?format=json&COMMAND='${t.commandId}'&OBJ_DATA='NO'&MAKE_EPHEM='YES'&EPHEM_TYPE='OBSERVER'&CENTER='coord@399'&${siteCoordParam}&START_TIME='${startDateStr}%2000:00'&STOP_TIME='${stopDateStr}%2000:00'&STEP_SIZE='${t.stepSize}'&QUANTITIES='1,4,20,31'`;
            return axios.get(url, { timeout: 15000 }).catch(() => ({ data: { result: "" } }));
        })
    );

    const planetDatabase: Record<string, PlanetDatabaseEntry> = {};
    for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        const parsed = parseHorizonsFlexible(responses[i]?.data?.result || "");
        planetDatabase[t.key] = {
            commandId: t.commandId,
            nameMal: t.nameMal,
            series: parsed.points,
            riseSetEvents: parsed.riseSetEvents
        };
    }

    const moonSeries = planetDatabase.moon.series;
    const sunSeries = planetDatabase.sun.series;
    const moonRiseSetEvents = planetDatabase.moon.riseSetEvents;
    const sunRiseSetEvents = planetDatabase.sun.riseSetEvents;

    if (moonSeries.length < 4 && sunSeries.length < 4) {
        return null;
    }

    return { moonSeries, sunSeries, moonRiseSetEvents, sunRiseSetEvents, planetDatabase };
}

// ഇന്നലെ, ഇന്ന്, നാളെ എന്നിവയ്ക്കുള്ള വേഗതയേറിയ 3-ദിവസ NASA Horizons വിൻഡോ (-36h മുതൽ +48h)
// പട്ടരുപറമ്പ് (10.9469699, 75.8893691) പ്രാഥമികമായി; ലഭ്യമല്ലെങ്കിൽ വട്ടത്താണി (10.9225, 75.9280) ഫാൾബാക്ക്
async function fetchNasaPanchangData(
    year: number,
    month: number,
    day: number,
    lat: number = 10.9469699,
    lng: number = 75.8893691
) {
    const defaultSunriseUtcMs = Date.UTC(year, month - 1, day, 0, 30, 0);
    const startDateStr = formatDateStr(defaultSunriseUtcMs - 36 * 3600 * 1000);
    const stopDateStr = formatDateStr(defaultSunriseUtcMs + 48 * 3600 * 1000);

    let ephemBundle = await queryNasaHorizonsForCoord(startDateStr, stopDateStr, lat, lng).catch(() => null);
    if (!ephemBundle) {
        console.warn("Pattaruparambu NASA data unavailable, falling back to Vattathani (10.9225, 75.9280).");
        ephemBundle = await queryNasaHorizonsForCoord(startDateStr, stopDateStr, 10.9225, 75.9280).catch(() => null);
    }

    if (!ephemBundle) {
        return null;
    }

    const { moonSeries, sunSeries, moonRiseSetEvents, sunRiseSetEvents, planetDatabase } = ephemBundle;

    const minLen = Math.min(moonSeries.length, sunSeries.length);
    const tithiDiffSeries: EphemPoint[] = [];
    const yogaSumSeries: EphemPoint[] = [];
    for (let i = 0; i < minLen; i++) {
        const mLon = moonSeries[i].sidLon;
        const sLon = sunSeries[i].sidLon;
        tithiDiffSeries.push({
            utcMs: moonSeries[i].utcMs,
            sidLon: ((mLon - sLon) % 360 + 360) % 360
        });
        yogaSumSeries.push({
            utcMs: moonSeries[i].utcMs,
            sidLon: ((mLon + sLon) % 360 + 360) % 360
        });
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

        let year = 2026, month = 12, day = 2;
        for (const p of parts) {
            if (p.type === 'year') year = parseInt(p.value);
            if (p.type === 'month') month = parseInt(p.value);
            if (p.type === 'day') day = parseInt(p.value);
        }

        // പട്ടരുപറമ്പ് യഥാർത്ഥ GPS കോർഡിനേറ്റുകൾ (ലഭ്യമല്ലെങ്കിൽ വട്ടത്താണി fallback)
        const lat = 10.9469699;
        const lng = 75.8893691;

        const nowUtcMs = Date.now();
        const istOffsetMs = 5.5 * 3600 * 1000;
        const dayStartUtcMs = Date.UTC(year, month - 1, day, 0, 0, 0) - istOffsetMs;
        const dayEndUtcMs = dayStartUtcMs + (24 * 3600 * 1000);
        const fallbackWeekdayNum = new Date(dayStartUtcMs + istOffsetMs).getUTCDay() + 1;

        const [astroResponse, nasaData] = await Promise.all([
            axios.post("https://api.freeastroapi.com/api/v2/vedic/panchang", {
                year: year, month: month, day: day,
                hour: 6, minute: 0, city: "Pattaruparambu, Tirur",
                lat: lat, lng: lng, tz_str: "Asia/Kolkata"
            }, {
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": process.env.ASTRO_API_KEY
                },
                timeout: 15000
            }).catch((err) => {
                console.error("FreeAstroAPI fallback triggered:", err.message);
                return { data: null };
            }),
            fetchNasaPanchangData(year, month, day, lat, lng).catch((err) => {
                console.error("NASA JPL Horizons fallback triggered:", err.message);
                return null;
            })
        ]);

        const freeAstro = collectFreeAstroData(astroResponse?.data, fallbackWeekdayNum);

        let nasaSunriseHHMM = "";
        let nasaSunsetHHMM = "";
        if (nasaData && nasaData.sunRiseSetEvents.length > 0) {
            const todaySunEvents = nasaData.sunRiseSetEvents.filter(
                (ev) => ev.utcMs >= dayStartUtcMs && ev.utcMs <= dayEndUtcMs
            );
            const rEv = todaySunEvents.find((e) => e.type === 'r');
            const sEv = todaySunEvents.find((e) => e.type === 's');
            if (rEv) {
                const dIst = new Date(rEv.utcMs + istOffsetMs);
                nasaSunriseHHMM = `${String(dIst.getUTCHours()).padStart(2, '0')}:${String(dIst.getUTCMinutes()).padStart(2, '0')}`;
            }
            if (sEv) {
                const dIst = new Date(sEv.utcMs + istOffsetMs);
                nasaSunsetHHMM = `${String(dIst.getUTCHours()).padStart(2, '0')}:${String(dIst.getUTCMinutes()).padStart(2, '0')}`;
            }
        }

        const verifiedSunTimes = crossMatchSunriseSunset(
            freeAstro.sunrise,
            freeAstro.sunset,
            nasaSunriseHHMM,
            nasaSunsetHHMM
        );

        const weekdayNum = freeAstro.weekdayNum;
        const dayIndex = weekdayNum - 1;
        const varaadhipanName = varaadhipanMap[weekdayNum] || "";
        const varaadhipanText = varaadhipanName ? `ഇന്നത്തെ വാരാധിപൻ, ${varaadhipanName}, ആണ്.` : "";

        const sunriseRaw = verifiedSunTimes.sunrise;
        const sunsetRaw = verifiedSunTimes.sunset;
        const srMins = timeToMins(sunriseRaw);
        const ssMins = timeToMins(sunsetRaw);

        let gulikaStartRaw = "", gulikaEndRaw = "";
        let yamaStartRaw = "", yamaEndRaw = "";
        let abhijitStartRaw = "", abhijitEndRaw = "";
        let durmuhurthamStartRaw = "", durmuhurthamEndRaw = "";
        let brahmaStartRaw = "", brahmaEndRaw = "";

        if (sunriseRaw && sunsetRaw && weekdayNum >= 1 && weekdayNum <= 7) {
            const dayLength = ssMins - srMins;
            const partLength = dayLength / 8;

            const yamaParts = [5, 4, 3, 2, 1, 7, 6];
            const gulikaParts = [7, 6, 5, 4, 3, 2, 1];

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
        if (sunSignId && sunDegree !== undefined && !isNaN(sunDegree)) {
            const malMonth = malMonthMap[sunSignId] || "";
            const tamMonth = tamMonthMap[sunSignId] || "";
            const solarDate = Math.floor(sunDegree) + 1;

            let kollaVarsham = year - 825;
            if (month > 8 || (month === 8 && day >= 17)) {
                kollaVarsham = year - 824;
            }

            malMonthText = `കൊല്ലവർഷം ${numberToMalayalam(kollaVarsham)} ${malMonth} മാസം, ${formatMalayalamOrdinalDate(solarDate)}. തമിഴ് മാസം, ${tamMonth}, ${formatMalayalamOrdinalDate(solarDate)}.`;

            const totalSunDegrees = ((sunSignId - 1) * 30) + sunDegree;
            const nakshatraIndex = Math.floor(totalSunDegrees / 13.3333) % 27;
            const njattuvelaName = njattuvelaList[nakshatraIndex] || "തിരുവാതിര";
            njattuvelaText = `ഇന്നത്തെ ഞാറ്റുവേല, ${njattuvelaName}, ഞാറ്റുവേലയാണ്.`;

            const rithuName = rithuMap[sunSignId] || "വസന്ത ഋതു";
            rithuText = `ഇന്നത്തെ ഋതു, ${rithuName}, ആണ്.`;
        } else if (nasaData && nasaData.sunSeries.length > 0) {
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
            malMonthText = `കൊല്ലവർഷം ${numberToMalayalam(kollaVarsham)} ${malMonth} മാസം, ${formatMalayalamOrdinalDate(solarDate)}. തമിഴ് മാസം, ${tamMonth}, ${formatMalayalamOrdinalDate(solarDate)}.`;
            const nakIdxSolar = Math.floor(sLon / (360 / 27)) % 27;
            njattuvelaText = `ഇന്നത്തെ ഞാറ്റുവേല, ${njattuvelaList[nakIdxSolar] || "തിരുവാതിര"}, ഞാറ്റുവേലയാണ്.`;
            rithuText = `ഇന്നത്തെ ഋതു, ${rithuMap[signIdx1to12] || "വസന്ത ഋതു"}, ആണ്.`;
        }

        if (!brahmaStartRaw) {
            brahmaStartRaw = minsToTime(srMins - 96 < 0 ? srMins - 96 + 1440 : srMins - 96);
        }
        if (!brahmaEndRaw) {
            brahmaEndRaw = minsToTime(srMins - 48 < 0 ? srMins - 48 + 1440 : srMins - 48);
        }

        const rahuStartRaw = freeAstro.rahuStart;
        const rahuEndRaw = freeAstro.rahuEnd;

        let dinamanamText = "";
        if (srMins > 0 && ssMins > srMins) {
            const dayLengthMins = ssMins - srMins;
            const dHours = Math.floor(dayLengthMins / 60);
            const dMins = dayLengthMins % 60;
            const hWord = numberToMalayalam(dHours);
            const mWord = numberToMalayalam(dMins);
            dinamanamText = `ഇന്നത്തെ ദിനമാനം, അഥവാ പകലിന്റെ ദൈർഘ്യം, ${hWord} മണിക്കൂർ, ${mWord} മിനിറ്റ്, ആണ്.`;
        }

        const brahmaText = (!brahmaStartRaw || brahmaStartRaw === "ലഭ്യമല്ല") ? "" : `ഇന്നത്തെ ബ്രാഹ്മ മുഹൂർത്തം, ${formatTimeSpoken(brahmaStartRaw)}, മുതൽ, ${formatTimeSpoken(brahmaEndRaw)}, വരെ ആണ്.`;
        const rahuText = !rahuStartRaw ? "രാഹുകാലം ലഭ്യമല്ല." : `രാഹുകാലം, ${formatTimeSpoken(rahuStartRaw)}, മുതൽ, ${formatTimeSpoken(rahuEndRaw)}, വരെ ആണ്. പുതിയ കാര്യങ്ങൾ, ആരംഭിക്കുന്നത്, ഒഴിവാക്കുക.`;
        const gulikaText = !gulikaStartRaw ? "ഗുളികകാലം ലഭ്യമല്ല." : `ഗുളികകാലം, ${formatTimeSpoken(gulikaStartRaw)}, മുതൽ, ${formatTimeSpoken(gulikaEndRaw)}, വരെ ആണ്. ഗുളികകാലത്ത് ചെയ്യുന്ന കാര്യങ്ങൾ, വീണ്ടും ആവർത്തിക്കാനിടയുള്ളതിനാൽ, ശ്രദ്ധിക്കുക.`;
        const yamaText = !yamaStartRaw ? "യമഗണ്ഡകാലം ലഭ്യമല്ല." : `യമഗണ്ഡകാലം, ${formatTimeSpoken(yamaStartRaw)}, മുതൽ, ${formatTimeSpoken(yamaEndRaw)}, വരെ ആണ്. പ്രധാന യാത്രകളും, തീരുമാനങ്ങളും, കരുതലോടെ ചെയ്യുക.`;
        const durmuhurthamText = !durmuhurthamStartRaw ? "ദുർമുഹൂർത്തം ലഭ്യമല്ല." : `ദുർമുഹൂർത്തം, ${formatTimeSpoken(durmuhurthamStartRaw)}, മുതൽ, ${formatTimeSpoken(durmuhurthamEndRaw)}, വരെ ആണ്. മംഗളകരമായ കാര്യങ്ങൾക്ക്, ഈ സമയം, ഒഴിവാക്കുക.`;
        const abhijitText = !abhijitStartRaw ? "അഭിജിത്ത് മുഹൂർത്തം ലഭ്യമല്ല." : `അഭിജിത്ത് മുഹൂർത്തം, ${formatTimeSpoken(abhijitStartRaw)}, മുതൽ, ${formatTimeSpoken(abhijitEndRaw)}, വരെ ആണ്. പ്രധാന കാര്യങ്ങൾക്ക്, വളരെ അനുകൂലമായ, ശുഭമുഹൂർത്തമാണിത്.`;

        const sunriseText = !sunriseRaw ? "സൂര്യോദയം ലഭ്യമല്ല." : `ഇന്നത്തെ സൂര്യോദയം, ${formatSunTimeSpoken(sunriseRaw, 'sunrise')}, ആണ്.`;
        const sunsetText = !sunsetRaw ? "സൂര്യാസ്തമയം ലഭ്യമല്ല." : `ഇന്നത്തെ സൂര്യാസ്തമയം, ${formatSunTimeSpoken(sunsetRaw, 'sunset')}, ആണ്.`;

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
        const dishaShoolaText = `ഇന്നത്തെ ദിക്ശൂലം, ദീർഘയാത്രകൾ, ഒഴിവാക്കേണ്ട ദിശ, ${dishaName}, ആണ്.`;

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
            const actualSunsetUtcMs = (sunsetRaw && sunsetRaw.includes(':'))
                ? (() => {
                    const parsedSs = parseLooseTimeParts(sunsetRaw);
                    if (parsedSs && !isNaN(parsedSs.h) && !isNaN(parsedSs.m)) {
                        return Date.UTC(year, month - 1, day, parsedSs.h, parsedSs.m, 0) - istOffsetMs;
                    }
                    return actualSunriseUtcMs + 12 * 3600 * 1000;
                })()
                : actualSunriseUtcMs + 12 * 3600 * 1000;

            const hasSun = nasaData.sunSeries.length > 0;
            const sunLonSunrise = hasSun ? getValueAtMs(nasaData.sunSeries, actualSunriseUtcMs) : 0;

            // ==========================================
            // ഇന്റലിജന്റ് തിഥി ലോജിക് (nowUtcMs അടിസ്ഥാനമാക്കി)
            // ==========================================
            const sunriseTithiDiff = nasaData.tithiDiffSeries.length > 0
                ? getValueAtMs(nasaData.tithiDiffSeries, actualSunriseUtcMs)
                : ((getValueAtMs(nasaData.moonSeries, actualSunriseUtcMs) - sunLonSunrise) % 360 + 360) % 360;
            const sunriseTithiIdx = Math.floor(sunriseTithiDiff / 12.0) % 30;
            const sunriseTithiEndMs = nasaData.tithiDiffSeries.length > 0
                ? findCrossingMs(nasaData.tithiDiffSeries, actualSunriseUtcMs, ((sunriseTithiIdx + 1) * 12.0) % 360, 'forward')
                : actualSunriseUtcMs + 20 * 3600 * 1000;

            const isTithiTransitionPassed = nowUtcMs >= sunriseTithiEndMs;
            const refTithiMs = isTithiTransitionPassed ? nowUtcMs : actualSunriseUtcMs;
            const tithiDiff = nasaData.tithiDiffSeries.length > 0
                ? getValueAtMs(nasaData.tithiDiffSeries, refTithiMs)
                : sunriseTithiDiff;

            const tithiIdx = Math.floor(tithiDiff / 12.0) % 30;
            activeTithiIdx = tithiIdx;
            const tithiNameMal = tithiListMal[tithiIdx] || freeAstro.tithiMal || "പ്രഥമ";
            if (freeAstro.tithiMal && freeAstro.tithiMal !== tithiNameMal) {
                console.warn(`Cross-match note (Tithi): FreeAstroAPI=${freeAstro.tithiMal}, NASA JPL=${tithiNameMal}`);
            }
            pakshamText = tithiIdx < 15 ? "ഇന്ന് വെളുത്ത പക്ഷം." : "ഇന്ന് കറുത്ത പക്ഷം.";

            if (nasaData.tithiDiffSeries.length > 0) {
                const tithiStartMs = findCrossingMs(nasaData.tithiDiffSeries, refTithiMs, tithiIdx * 12.0, 'backward');
                const tithiEndMs = findCrossingMs(nasaData.tithiDiffSeries, refTithiMs, ((tithiIdx + 1) * 12.0) % 360, 'forward');
                const tStartFmt = formatDateAndTimeIst(tithiStartMs);
                const tEndFmt = formatDateAndTimeIst(tithiEndMs);

                if (!isTithiTransitionPassed && nowUtcMs < tithiEndMs && tithiEndMs <= dayEndUtcMs) {
                    const nextTithiIdx = (tithiIdx + 1) % 30;
                    const nextTithiNameMal = tithiListMal[nextTithiIdx] || "ദ്വിതീയ";
                    const nextTithiEndMs = findCrossingMs(nasaData.tithiDiffSeries, tithiEndMs + 60000, ((nextTithiIdx + 1) * 12.0) % 360, 'forward');
                    const nextTEndFmt = formatDateAndTimeIst(nextTithiEndMs);
                    tithiDetailText = `ഇന്നത്തെ തിഥി, ${tithiNameMal}. ആരംഭം, ${tStartFmt.fullText}, മുതൽ. അവസാനം, ${tEndFmt.fullText}, വരെ ആണ്. ശേഷം, ${nextTithiNameMal} തിഥി, ആരംഭിക്കുന്നു. ആരംഭം, ${tEndFmt.fullText}, മുതൽ. അവസാനം, ${nextTEndFmt.fullText}, വരെ ആണ്.`;
                } else {
                    tithiDetailText = `ഇന്നത്തെ തിഥി, ${tithiNameMal}. ആരംഭം, ${tStartFmt.fullText}, മുതൽ. അവസാനം, ${tEndFmt.fullText}, വരെ ആണ്.`;
                }
            } else {
                tithiDetailText = `ഇന്നത്തെ തിഥി, ${tithiNameMal}.`;
            }

            // ==========================================
            // ഇന്റലിജന്റ് നക്ഷത്ര ലോജിക് (nowUtcMs അടിസ്ഥാനമാക്കി)
            // ==========================================
            const nakSpan = 360.0 / 27.0;
            const sunriseMoonLon = getValueAtMs(nasaData.moonSeries, actualSunriseUtcMs);
            const sunriseNakIdx = Math.floor(sunriseMoonLon / nakSpan) % 27;
            const sunriseNakEndMs = findCrossingMs(nasaData.moonSeries, actualSunriseUtcMs, ((sunriseNakIdx + 1) * nakSpan) % 360, 'forward');

            const isNakTransitionPassed = nowUtcMs >= sunriseNakEndMs;
            const refNakMs = isNakTransitionPassed ? nowUtcMs : actualSunriseUtcMs;
            const moonLon = getValueAtMs(nasaData.moonSeries, refNakMs);

            const nakIdx = Math.floor(moonLon / nakSpan) % 27;
            activeNakIdx = nakIdx;
            const nakNameMal = nakshatraListMal[nakIdx] || freeAstro.nakshatraMal;
            if (freeAstro.nakshatraMal && freeAstro.nakshatraMal !== nakNameMal) {
                console.warn(`Cross-match note (Nakshatra): FreeAstroAPI=${freeAstro.nakshatraMal}, NASA JPL=${nakNameMal}`);
            }

            const nLordName = nakshatraLordMap[nakIdx] || "";
            if (nLordName) {
                nakshatraLordText = `ഇന്നത്തെ നക്ഷത്രാധിപൻ, ${nLordName}, ആണ്.`;
            }

            const padaNum = Math.floor((moonLon % nakSpan) / (nakSpan / 4.0)) + 1;
            const padaWords: { [key: number]: string } = {
                1: "ഒന്നാം പാദം", 2: "രണ്ടാം പാദം", 3: "മൂന്നാം പാദം", 4: "നാലാം പാദം"
            };

            const nakStartMs = findCrossingMs(nasaData.moonSeries, refNakMs, nakIdx * nakSpan, 'backward');
            const nakEndMs = findCrossingMs(nasaData.moonSeries, refNakMs, ((nakIdx + 1) * nakSpan) % 360, 'forward');
            const nStartFmt = formatDateAndTimeIst(nakStartMs);
            const nEndFmt = formatDateAndTimeIst(nakEndMs);

            const spansSunriseToSunset = nakStartMs <= actualSunriseUtcMs && nakEndMs >= actualSunsetUtcMs;
            const shouldIncludeUdayalparam = !isNakTransitionPassed && (nakEndMs <= dayEndUtcMs || spansSunriseToSunset);
            const udayalparamText = shouldIncludeUdayalparam ? formatUdayalparamNazhika(actualSunriseUtcMs, nakEndMs) : "";

            const currentNakCore = udayalparamText
                ? `ഇന്നത്തെ നക്ഷത്രം, ${nakNameMal}, ${padaWords[padaNum]}. ${udayalparamText} ആരംഭം, ${nStartFmt.fullText}, മുതൽ. അവസാനം, ${nEndFmt.fullText}, വരെ ആണ്.`
                : `ഇന്നത്തെ നക്ഷത്രം, ${nakNameMal}, ${padaWords[padaNum]}. ആരംഭം, ${nStartFmt.fullText}, മുതൽ. അവസാനം, ${nEndFmt.fullText}, വരെ ആണ്.`;

            if (!isNakTransitionPassed && nowUtcMs < nakEndMs && nakEndMs <= dayEndUtcMs) {
                const nextNakIdx = (nakIdx + 1) % 27;
                const nextNakNameMal = nakshatraListMal[nextNakIdx];
                const nextNakStartLon = (nextNakIdx * nakSpan) % 360;
                const nextNakStartMs = findCrossingMs(nasaData.moonSeries, nakEndMs - 60000, nextNakStartLon, 'forward');
                const nextNakEndMs = findCrossingMs(nasaData.moonSeries, nextNakStartMs + 60000, ((nextNakIdx + 1) * nakSpan) % 360, 'forward');
                const nextNStartFmt = formatDateAndTimeIst(nextNakStartMs);
                const nextNEndFmt = formatDateAndTimeIst(nextNakEndMs);
                nakshatraDetailText = `${currentNakCore} ശേഷം, ${nextNakNameMal} നക്ഷത്രം, ആരംഭിക്കുന്നു. ആരംഭം, ${nextNStartFmt.fullText}, മുതൽ. അവസാനം, ${nextNEndFmt.fullText}, വരെ ആണ്.`;
            } else {
                nakshatraDetailText = currentNakCore;
            }

            // A. അയനം & മാസസംക്രമം
            if (hasSun) {
                ayanamText = (sunLonSunrise >= 270 || sunLonSunrise < 90) ? "ഉത്തരായനം." : "ദക്ഷിണായനം.";
                const sunStartLon = getValueAtMs(nasaData.sunSeries, dayStartUtcMs);
                const sunEndLon = getValueAtMs(nasaData.sunSeries, dayEndUtcMs);
                const rashiStart = Math.floor(sunStartLon / 30);
                const rashiEnd = Math.floor(sunEndLon / 30);
                if (rashiStart !== rashiEnd) {
                    const targetBoundary = (rashiEnd * 30) % 360;
                    const sankrantiMs = findCrossingMs(nasaData.sunSeries, dayStartUtcMs, targetBoundary, 'forward');
                    const skFmt = formatDateAndTimeIst(sankrantiMs);
                    sankrantiText = `ഇന്ന്, ${skFmt.fullText}, സമയത്ത്, ${rashiListMal[rashiEnd]} സംക്രമം, നടക്കുന്നു.`;
                }
            }

            // B. ചന്ദ്രന്റെ പ്രകാശമാനത
            const illumPct = Math.round(((1 - Math.cos((tithiDiff * Math.PI) / 180)) / 2) * 100);
            illuminationText = `ഇന്ന് ചന്ദ്രൻ, ${numberToMalayalam(illumPct)}, ശതമാനം പ്രകാശമാനമാണ്.`;

            // C. വ്രതങ്ങൾ (പിതൃതർപ്പണം ഒഴിവാക്കി)
            const vrataParts: string[] = [];
            if (tithiIdx === 14) vrataParts.push("ഇന്ന്, പൗർണ്ണമി വ്രതമാണ്.");
            else if (tithiIdx === 10 || tithiIdx === 25) vrataParts.push("ഇന്ന്, ഏകാദശി വ്രതമാണ്.");
            else if (tithiIdx === 12 || tithiIdx === 27) vrataParts.push("ഇന്ന്, പ്രദോഷ വ്രതമാണ്.");
            else if (tithiIdx === 3) vrataParts.push("ഇന്ന്, വിനായക ചതുർത്ഥി, വ്രതമാണ്.");
            else if (tithiIdx === 18) vrataParts.push("ഇന്ന്, സങ്കഷ്ടി ചതുർത്ഥി, വ്രതമാണ്.");
            else if (tithiIdx === 5 || tithiIdx === 20) vrataParts.push("ഇന്ന്, ഷഷ്ഠി വ്രതമാണ്.");
            else if (tithiIdx === 7 || tithiIdx === 22) vrataParts.push("ഇന്ന്, അഷ്ടമി വ്രതമാണ്.");
            else if (tithiIdx === 28) vrataParts.push("ഇന്ന്, മാസശിവരാത്രി, വ്രതമാണ്.");

            if (nakIdx === 2) vrataParts.push("ഇന്ന്, കാർത്തിക വ്രതമാണ്.");
            else if (nakIdx === 8) vrataParts.push("ഇന്ന്, ആയില്യം വ്രതമാണ്.");
            else if (nakIdx === 21) vrataParts.push("ഇന്ന്, തിരുവോണം വ്രതമാണ്.");

            if (vrataParts.length > 0) {
                specialEventText = vrataParts.join(" ");
            }

            // D. നിത്യയോഗം + ലഘു വിവരണം
            const yogaSum = nasaData.yogaSumSeries.length > 0
                ? getValueAtMs(nasaData.yogaSumSeries, refNakMs)
                : ((moonLon + sunLonSunrise) % 360 + 360) % 360;
            const yogaIdx = Math.floor(yogaSum / nakSpan) % 27;
            const yogaNameMal = yogaListMal[yogaIdx];
            if (nasaData.yogaSumSeries.length > 0) {
                const yogaStartMs = findCrossingMs(nasaData.yogaSumSeries, refNakMs, yogaIdx * nakSpan, 'backward');
                const yogaEndMs = findCrossingMs(nasaData.yogaSumSeries, refNakMs, ((yogaIdx + 1) * nakSpan) % 360, 'forward');
                const yStartFmt = formatDateAndTimeIst(yogaStartMs);
                const yEndFmt = formatDateAndTimeIst(yogaEndMs);
                yogaDetailText = `ഇന്നത്തെ നിത്യയോഗം, ${yogaNameMal}. ആരംഭം, ${yStartFmt.fullText}, മുതൽ. അവസാനം, ${yEndFmt.fullText}, വരെ ആണ്. നിത്യയോഗം, ആ ദിവസത്തെ, പൊതുവായ ഫലസൂചന നൽകുന്നു.`;
            } else {
                yogaDetailText = `ഇന്നത്തെ നിത്യയോഗം, ${yogaNameMal}, ആണ്.`;
            }

            // E. കരണം & വിഷ്ടി (ഭദ്ര) കരണം + ലഘു വിവരണം
            const getKaranaLabel = (kIdx: number) => {
                if (kIdx === 0) return "കിംസ്തുഘ്നം";
                if (kIdx === 57) return "ശകുനി";
                if (kIdx === 58) return "ചതുഷ്പാദം";
                if (kIdx === 59) return "നാഗവം";
                return movableKaranaListMal[(kIdx - 1) % 7];
            };

            const karanaIdx1 = Math.floor(tithiDiff / 6.0) % 60;
            const karanaName1 = getKaranaLabel(karanaIdx1);
            if (nasaData.tithiDiffSeries.length > 0) {
                const k1StartMs = findCrossingMs(nasaData.tithiDiffSeries, refTithiMs, karanaIdx1 * 6.0, 'backward');
                const k1EndMs = findCrossingMs(nasaData.tithiDiffSeries, refTithiMs, ((karanaIdx1 + 1) * 6.0) % 360, 'forward');
                const k1StartFmt = formatDateAndTimeIst(k1StartMs);
                const k1EndFmt = formatDateAndTimeIst(k1EndMs);

                const karanaIdx2 = (karanaIdx1 + 1) % 60;
                const karanaName2 = getKaranaLabel(karanaIdx2);
                const k2EndMs = findCrossingMs(nasaData.tithiDiffSeries, k1EndMs + 60000, ((karanaIdx2 + 1) * 6.0) % 360, 'forward');
                const k2EndFmt = formatDateAndTimeIst(k2EndMs);

                const karanaIdx3 = (karanaIdx1 + 2) % 60;
                const karanaName3 = getKaranaLabel(karanaIdx3);
                const k3EndMs = findCrossingMs(nasaData.tithiDiffSeries, k2EndMs + 60000, ((karanaIdx3 + 1) * 6.0) % 360, 'forward');
                const k3EndFmt = formatDateAndTimeIst(k3EndMs);

                let vishtiWarning = "";
                if (karanaName1 === "വിഷ്ടി") {
                    vishtiWarning = ` വിഷ്ടി കരണം, അഥവാ ഭദ്ര കരണം, ആരംഭം, ${k1StartFmt.fullText}, മുതൽ. അവസാനം, ${k1EndFmt.fullText}, വരെ ആണ്. വിഷ്ടി ദോഷസമയത്ത്, ശുഭകരവും, മംഗളകരവുമായ, എല്ലാ കാര്യങ്ങളും, ഒഴിവാക്കുക.`;
                } else if (karanaName2 === "വിഷ്ടി" && k1EndMs < dayEndUtcMs) {
                    vishtiWarning = ` വിഷ്ടി കരണം, അഥവാ ഭദ്ര കരണം, ആരംഭം, ${k1EndFmt.fullText}, മുതൽ. അവസാനം, ${k2EndFmt.fullText}, വരെ ആണ്. വിഷ്ടി ദോഷസമയത്ത്, ശുഭകരവും, മംഗളകരവുമായ, എല്ലാ കാര്യങ്ങളും, ഒഴിവാക്കുക.`;
                } else if (karanaName3 === "വിഷ്ടി" && k2EndMs < dayEndUtcMs) {
                    vishtiWarning = ` വിഷ്ടി കരണം, അഥവാ ഭദ്ര കരണം, ആരംഭം, ${k2EndFmt.fullText}, മുതൽ. അവസാനം, ${k3EndFmt.fullText}, വരെ ആണ്. വിഷ്ടി ദോഷസമയത്ത്, ശുഭകരവും, മംഗളകരവുമായ, എല്ലാ കാര്യങ്ങളും, ഒഴിവാക്കുക.`;
                }

                karanaDetailText = `ഇന്നത്തെ കരണം, ${karanaName1}. ആരംഭം, ${k1StartFmt.fullText}, മുതൽ. അവസാനം, ${k1EndFmt.fullText}, വരെ ആണ്. കരണം, തിഥിയുടെ പകുതി കാലയളവാണ്.${vishtiWarning}`;
            } else {
                karanaDetailText = `ഇന്നത്തെ കരണം, ${karanaName1}, ആണ്.`;
            }

            // F. ചന്ദ്രരാശി & കൂറ് & രാശ്യാധിപൻ
            const moonRashiIdx = Math.floor(moonLon / 30.0) % 12;
            const moonRashiName = rashiListMal[moonRashiIdx];
            const moonRashiStars = rashiStarsWithPadaMap[moonRashiIdx] || "";
            const rLordName = rashiLordMap[moonRashiIdx] || "";
            if (rLordName) {
                rashiLordText = `ഇന്നത്തെ രാശ്യാധിപൻ, ${rLordName}, ആണ്.`;
            }
            const nextRashiIdx = (moonRashiIdx + 1) % 12;
            const nextRashiName = rashiListMal[nextRashiIdx];
            const nextRashiStars = rashiStarsWithPadaMap[nextRashiIdx] || "";
            const rashiEndMs = findCrossingMs(nasaData.moonSeries, refNakMs, (nextRashiIdx * 30.0) % 360, 'forward');

            const rashiIntro = `ഇന്നത്തെ ചന്ദ്രരാശി, ${moonRashiName} ആണ്. ${moonRashiName}ക്കൂറിൽ വരുന്ന നക്ഷത്രങ്ങൾ, ${moonRashiStars}, എന്നിവയാണ്.`;
            if (rashiEndMs >= dayStartUtcMs && rashiEndMs <= dayEndUtcMs && nowUtcMs < rashiEndMs) {
                const rEndFmt = formatDateAndTimeIst(rashiEndMs);
                moonRashiText = `${rashiIntro} ഈ ചന്ദ്രരാശി, ${rEndFmt.fullText}, വരെ ആണ്. ശേഷം, ${nextRashiName}ക്കൂറിലേക്ക്, മാറുന്നു. അതിൽ വരുന്ന നക്ഷത്രങ്ങൾ, ${nextRashiStars}, എന്നിവയാണ്.`;
            } else {
                moonRashiText = rashiIntro;
            }

            // G. ചന്ദ്രബലവും താരാബലവും (നിലവിലെ നക്ഷത്ര-രാശി അനുസരിച്ച്)
            const ct = buildChandraTaraFromNak(nakIdx, moonRashiIdx);
            chandrabalamText = ct.chandrabalamText;
            tarabalamText = ct.tarabalamText;

            // H. അമൃതകാലം & വർജ്ജ്യം (രണ്ട് 'ജ' ചേർത്ത് ശരിയായ മലയാളം അക്ഷരശുദ്ധിയോടെ)
            const nakDurationMs = Math.max(60000, nakEndMs - nakStartMs);
            const nextNakIdx = (nakIdx + 1) % 27;
            const nextNakEndMs = findCrossingMs(nasaData.moonSeries, nakEndMs + 60000, ((nextNakIdx + 1) * nakSpan) % 360, 'forward');
            const nextNakDurationMs = Math.max(60000, nextNakEndMs - nakEndMs);

            const amrita1Start = nakStartMs + (amritakalamStartGhati[nakIdx] / 60.0) * nakDurationMs;
            const amrita1End = amrita1Start + (4.0 / 60.0) * nakDurationMs;
            const amrita2Start = nakEndMs + (amritakalamStartGhati[nextNakIdx] / 60.0) * nextNakDurationMs;
            const amrita2End = amrita2Start + (4.0 / 60.0) * nextNakDurationMs;

            if (amrita1End >= dayStartUtcMs && amrita1Start <= dayEndUtcMs) {
                const aS = formatDateAndTimeIst(amrita1Start);
                const aE = formatDateAndTimeIst(amrita1End);
                amritakalamText = `അമൃതകാലം, ആരംഭം, ${aS.fullText}, മുതൽ. അവസാനം, ${aE.fullText}, വരെ ആണ്. അമൃതകാലം, ശുഭകാര്യങ്ങൾക്ക്, വളരെ അനുകൂലമാണ്.`;
            } else if (amrita2End >= dayStartUtcMs && amrita2Start <= dayEndUtcMs) {
                const aS = formatDateAndTimeIst(amrita2Start);
                const aE = formatDateAndTimeIst(amrita2End);
                amritakalamText = `അമൃതകാലം, ആരംഭം, ${aS.fullText}, മുതൽ. അവസാനം, ${aE.fullText}, വരെ ആണ്. അമൃതകാലം, ശുഭകാര്യങ്ങൾക്ക്, വളരെ അനുകൂലമാണ്.`;
            }

            const varjyam1Start = nakStartMs + (varjyamStartGhati[nakIdx] / 60.0) * nakDurationMs;
            const varjyam1End = varjyam1Start + (4.0 / 60.0) * nakDurationMs;
            const varjyam2Start = nakEndMs + (varjyamStartGhati[nextNakIdx] / 60.0) * nextNakDurationMs;
            const varjyam2End = varjyam2Start + (4.0 / 60.0) * nextNakDurationMs;

            if (varjyam1End >= dayStartUtcMs && varjyam1Start <= dayEndUtcMs) {
                const vS = formatDateAndTimeIst(varjyam1Start);
                const vE = formatDateAndTimeIst(varjyam1End);
                varjyamText = `വർജ്ജ്യം, ആരംഭം, ${vS.fullText}, മുതൽ. അവസാനം, ${vE.fullText}, വരെ ആണ്. വർജ്ജ്യകാലത്ത്, പുതിയ കാര്യങ്ങൾ, ആരംഭിക്കുന്നത്, ഒഴിവാക്കുക.`;
            } else if (varjyam2End >= dayStartUtcMs && varjyam2Start <= dayEndUtcMs) {
                const vS = formatDateAndTimeIst(varjyam2Start);
                const vE = formatDateAndTimeIst(varjyam2End);
                varjyamText = `വർജ്ജ്യം, ആരംഭം, ${vS.fullText}, മുതൽ. അവസാനം, ${vE.fullText}, വരെ ആണ്. വർജ്ജ്യകാലത്ത്, പുതിയ കാര്യങ്ങൾ, ആരംഭിക്കുന്നത്, ഒഴിവാക്കുക.`;
            }

            // I. ആനന്ദാദി യോഗം & ത്രിപുഷ്കര / ദ്വിപുഷ്കര യോഗം & അധിക വിശേഷ യോഗങ്ങൾ
            const anandadiName = anandadiYogaTable[dayIndex]?.[nakIdx] || "";
            if (anandadiName) {
                const anandadiBrief = anandadiBriefMap[anandadiName] || "";
                anandadiText = anandadiBrief
                    ? `ഇന്ന്, ആനന്ദാദി യോഗപ്രകാരം, ${anandadiName}, ആണ്. ${anandadiBrief}`
                    : `ഇന്ന്, ആനന്ദാദി യോഗപ്രകാരം, ${anandadiName}, ആണ്.`;
            }

            const tithiNum1to15 = (tithiIdx % 15) + 1;
            const isBhadraTithi = (tithiNum1to15 === 2 || tithiNum1to15 === 7 || tithiNum1to15 === 12);
            const isPushkaraDay = (dayIndex === 0 || dayIndex === 2 || dayIndex === 6);
            const tripushkaraNaks = [2, 6, 11, 15, 20, 24];
            const dwipushkaraNaks = [4, 13, 22];

            if (isPushkaraDay && isBhadraTithi && tripushkaraNaks.includes(nakIdx)) {
                pushkaraText = `ഇന്ന്, ഫലങ്ങൾ ഇരട്ടിയാകുന്ന, ത്രിപുഷ്കര യോഗം, ഉണ്ട്.`;
            } else if (isPushkaraDay && isBhadraTithi && dwipushkaraNaks.includes(nakIdx)) {
                pushkaraText = `ഇന്ന്, ഫലങ്ങൾ ഇരട്ടിയാകുന്ന, ദ്വിപുഷ്കര യോഗം, ഉണ്ട്.`;
            }

            extraYogasText = buildSpecialYogasSpeech(dayIndex, nakIdx);

            // J. ഗണ്ഡാന്ത സമയം + ലഘു വിവരണം
            const gandantaZones = [
                { start: 356.6667, nextEnd: 3.3333, isZeroCross: true },
                { start: 116.6667, nextEnd: 123.3333, isZeroCross: false },
                { start: 236.6667, nextEnd: 243.3333, isZeroCross: false }
            ];
            for (const gz of gandantaZones) {
                const gStartMs = findCrossingMs(nasaData.moonSeries, refNakMs, gz.start, 'backward');
                const gEndMs = findCrossingMs(nasaData.moonSeries, gStartMs + 3600000, gz.nextEnd, 'forward');
                if (gEndMs >= dayStartUtcMs && gStartMs <= dayEndUtcMs) {
                    const gStartFmt = formatDateAndTimeIst(gStartMs);
                    const gEndFmt = formatDateAndTimeIst(gEndMs);
                    gandantaText = `ഗണ്ഡാന്ത സമയം, ആരംഭം, ${gStartFmt.fullText}, മുതൽ. അവസാനം, ${gEndFmt.fullText}, വരെ ആണ്. ഗണ്ഡാന്ത ദോഷം എന്നാൽ, നക്ഷത്ര-രാശി സന്ധിയിലെ മാറ്റസമയമാണ്. ഈ നേരത്ത്, പ്രധാന കാര്യങ്ങൾ, ശ്രദ്ധയോടെ ചെയ്യുക.`;
                    break;
                }
            }

            // K. പഞ്ചക ദോഷം + ലഘു വിവരണം
            const panchakaRem = ((tithiIdx + 1) + weekdayNum + (nakIdx + 1) + (moonRashiIdx + 1)) % 9;
            const panchakaDetailMap: { [key: number]: string } = {
                1: "മൃത്യു പഞ്ചക ദോഷം. യാത്രകളിലും, ആരോഗ്യ കാര്യങ്ങളിലും, ജാഗ്രത പാലിക്കുക.",
                2: "അഗ്നി പഞ്ചക ദോഷം. ചൂട്, വൈദ്യുതി, അഗ്നി എന്നിവയിൽ, കരുതൽ വേണം.",
                4: "രാജ പഞ്ചക ദോഷം. ഭരണപരവും, ഔദ്യോഗികവുമായ, കാര്യങ്ങളിൽ, ശ്രദ്ധിക്കുക.",
                6: "ചോര പഞ്ചക ദോഷം. സാമ്പത്തിക ഇടപാടുകളിലും, വിലപ്പെട്ട വസ്തുക്കളിലും, ജാഗ്രത വേണം.",
                8: "രോഗ പഞ്ചക ദോഷം. ആരോഗ്യ കാര്യങ്ങളിലും, വിശ്രമത്തിലും, ശ്രദ്ധ പാലിക്കുക."
            };
            if (panchakaDetailMap[panchakaRem]) {
                panchakaText = `ഇന്ന്, ${panchakaDetailMap[panchakaRem]}`;
            }
        } else {
            const nakshatraMal = freeAstro.nakshatraMal || "ലഭ്യമല്ല";
            nakshatraDetailText = `ഇന്നത്തെ നക്ഷത്രം, ${nakshatraMal}.`;
            if (freeAstro.tithiMal) {
                tithiDetailText = `ഇന്നത്തെ തിഥി, ${freeAstro.tithiMal}.`;
                const foundTIdx = tithiListMal.indexOf(freeAstro.tithiMal);
                if (foundTIdx !== -1) {
                    activeTithiIdx = foundTIdx;
                    pakshamText = foundTIdx < 15 ? "ഇന്ന് വെളുത്ത പക്ഷം." : "ഇന്ന് കറുത്ത പക്ഷം.";
                }
            }

            const foundNIdx = nakshatraListMal.indexOf(nakshatraMal);
            if (foundNIdx !== -1) {
                activeNakIdx = foundNIdx;
                if (nakshatraLordMap[foundNIdx]) {
                    nakshatraLordText = `ഇന്നത്തെ നക്ഷത്രാധിപൻ, ${nakshatraLordMap[foundNIdx]}, ആണ്.`;
                }
                const estMoonRashiIdx = freeAstro.moonSignId
                    ? ((freeAstro.moonSignId - 1 + 12) % 12)
                    : (Math.floor((foundNIdx * (360 / 27)) / 30) % 12);
                const estRashiName = rashiListMal[estMoonRashiIdx];
                const estRashiStars = rashiStarsWithPadaMap[estMoonRashiIdx] || "";
                moonRashiText = `ഇന്നത്തെ ചന്ദ്രരാശി, ${estRashiName} ആണ്. ${estRashiName}ക്കൂറിൽ വരുന്ന നക്ഷത്രങ്ങൾ, ${estRashiStars}, എന്നിവയാണ്.`;
                if (rashiLordMap[estMoonRashiIdx]) {
                    rashiLordText = `ഇന്നത്തെ രാശ്യാധിപൻ, ${rashiLordMap[estMoonRashiIdx]}, ആണ്.`;
                }
                const ct = buildChandraTaraFromNak(foundNIdx, estMoonRashiIdx);
                chandrabalamText = ct.chandrabalamText;
                tarabalamText = ct.tarabalamText;

                const anandadiName = anandadiYogaTable[dayIndex]?.[foundNIdx] || "";
                if (anandadiName) {
                    const anandadiBrief = anandadiBriefMap[anandadiName] || "";
                    anandadiText = anandadiBrief
                        ? `ഇന്ന്, ആനന്ദാദി യോഗപ്രകാരം, ${anandadiName}, ആണ്. ${anandadiBrief}`
                        : `ഇന്ന്, ആനന്ദാദി യോഗപ്രകാരം, ${anandadiName}, ആണ്.`;
                }
                extraYogasText = buildSpecialYogasSpeech(dayIndex, foundNIdx);
            }
        }

        // L. ഇന്നത്തെ പൂജാവിശേഷങ്ങൾ (ഒന്നും വെട്ടിച്ചുരുക്കാതെ; പിതൃതർപ്പണം ഒഴിവാക്കി)
        const pujaParts: string[] = [];

        if (activeTithiIdx !== -1) {
            if ((activeTithiIdx === 12 || activeTithiIdx === 27) && ssMins > 0) {
                const pradoshaStartRaw = minsToTime(ssMins - 72);
                const pradoshaEndRaw = minsToTime(ssMins + 72);
                pujaParts.push(`ഇന്ന്, പ്രദോഷ പൂജാ സമയം, ${formatTimeSpoken(pradoshaStartRaw)}, മുതൽ. അവസാനം, ${formatTimeSpoken(pradoshaEndRaw)}, വരെ ആണ്.`);
            }

            const shivaRem = (((activeTithiIdx + 1) * 2) + 5) % 7;
            if (shivaRem === 1) {
                pujaParts.push(`ഇന്ന് ശിവവാസം, കൈലാസത്തിൽ ആണ്. ഇത് സുഖവും, സമാധാനവും നൽകുന്നു. അതിനാൽ, അഭിഷേകത്തിന് ഉത്തമമാണ്.`);
            } else if (shivaRem === 2) {
                pujaParts.push(`ഇന്ന് ശിവവാസം, ഗൗരീസന്നിധിയിൽ ആണ്. ഇത് സൗഭാഗ്യവും, ഐശ്വര്യവും നൽകുന്നു. അതിനാൽ, അഭിഷേകത്തിന് ഉത്തമമാണ്.`);
            } else if (shivaRem === 3) {
                pujaParts.push(`ഇന്ന് ശിവവാസം, വൃഷഭവാഹനത്തിൽ ആണ്. ഇത്, അഭീഷ്ടസിദ്ധിയും, കാര്യവിജയവും നൽകുന്നു. അതിനാൽ, അഭിഷേകത്തിന് ഉത്തമമാണ്.`);
            }

            const isAgniEarth = (((activeTithiIdx + 1) + weekdayNum + 1) % 4) === 0;
            if (isAgniEarth) {
                pujaParts.push(`ഇന്ന്, അഗ്നിവാസം പൃഥ്വിയിൽ, ആയതിനാൽ, ഹോമങ്ങൾക്ക് ഉത്തമമാണ്.`);
            }
        }

        const isVishnuSpecial = (activeTithiIdx === 10 || activeTithiIdx === 25 || activeTithiIdx === 11 || activeTithiIdx === 26 || activeNakIdx === 21);
        if (isVishnuSpecial) {
            pujaParts.push(`ഇന്ന്, മഹാവിഷ്ണു പൂജയ്ക്കും, സഹസ്രനാമ ജപത്തിനും, അതിവിശേഷമാണ്.`);
        }

        const isBhagavathiSpecial = (
            dayIndex === 2 || dayIndex === 5 ||
            activeTithiIdx === 14 || activeTithiIdx === 7 || activeTithiIdx === 22 || activeTithiIdx === 8 || activeTithiIdx === 23 ||
            activeNakIdx === 1 || activeNakIdx === 2 || activeNakIdx === 10 || activeNakIdx === 11
        );
        if (isBhagavathiSpecial) {
            pujaParts.push(`ഇന്ന്, ഭഗവതി പൂജയ്ക്കും, ലളിതാ സഹസ്രനാമ, ജപത്തിനും, അതിവിശേഷമാണ്.`);
        }

        if (activeTithiIdx === 3 || activeTithiIdx === 18) {
            pujaParts.push(`ഇന്ന്, ഗണപതി പൂജയ്ക്കും, വിഘ്നനിവാരണത്തിനും, അതിവിശേഷമാണ്.`);
        }

        if (activeTithiIdx === 5 || activeTithiIdx === 20 || activeNakIdx === 7) {
            pujaParts.push(`ഇന്ന്, സുബ്രഹ്മണ്യ പൂജയ്ക്കും, വഴിപാടുകൾക്കും, അതിവിശേഷമാണ്.`);
        }

        if (dayIndex === 6 || activeNakIdx === 11 || activeNakIdx === 16) {
            pujaParts.push(`ഇന്ന്, ശാസ്താ പൂജയ്ക്കും, ശനിദോഷ പരിഹാരത്തിനും, അതിവിശേഷമാണ്.`);
        }

        if (activeNakIdx === 8) {
            pujaParts.push(`ഇന്ന് ആയില്യം, ആയതിനാൽ, നാഗപൂജയ്ക്കും, നൂറും പാലും, സമർപ്പിക്കാനും, ഉത്തമമാണ്.`);
        }

        if (pujaParts.length > 0) {
            pujaVisheshangalText = `ഇന്നത്തെ, പൂജാവിശേഷങ്ങൾ. ${pujaParts.join(" ")}`;
        }

        // ==========================================
        // 3. സമ്പൂർണ്ണ സോർട്ടിംഗ് & അനൗൺസ്മെന്റ് ഘടന
        // ==========================================
        const sections = [
            `${malMonthText} ഇന്നത്തെ, സമ്പൂർണ്ണ പഞ്ചാംഗം. ${rithuText} ${ayanamText} ${njattuvelaText} ${sankrantiText}`,
            `${varaadhipanText} ${nakshatraLordText} ${rashiLordText} ${sunriseText} ${sunsetText} ${dinamanamText} ${illuminationText}`,
            `${specialEventText} ${pakshamText} ${tithiDetailText} ${nakshatraDetailText} ${yogaDetailText} ${karanaDetailText}`,
            `${moonRashiText} ${chandrabalamText} ${tarabalamText}`,
            `ഇന്നത്തെ, ശുഭമുഹൂർത്തങ്ങളും, വിശേഷയോഗങ്ങളും. ${brahmaText} ${amritakalamText} ${abhijitText} ${anandadiText} ${pushkaraText} ${extraYogasText}`,
            `ഇന്നത്തെ, ദോഷസമയങ്ങളും, യാത്രാ നിർദ്ദേശങ്ങളും. ${rahuText} ${gulikaText} ${yamaText} ${durmuhurthamText} ${varjyamText} ${gandantaText} ${panchakaText} ${dishaShoolaText}`,
            `${pujaVisheshangalText}`
        ];

        const rawSpeech = sections
            .join(" ")
            .replace(/\s+/g, " ")
            .trim();

        const textToSpeak = enforceEsp32ChunkLimit(rawSpeech, 74);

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
