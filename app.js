let tarix = prompt("DOgum tarxinizi zehmet olmasa  mes(2025.12.05)kimi qeyd edin");

let [il, ay, gun] = tarix.split(".");

let aylar = {
  "01": "yanvar",
  "02": "fevral",
  "03": "mart",
  "04": "aprel",
  "05": "may",
  "06": "iyun",
  "07": "iyul",
  "08": "avqust",
  "09": "sentyabr",
  "10": "oktyabr",
  "11": "noyabr",
  "12": "dekabr"
};

console.log(`${Number(gun)} ${aylar[ay]} ${il}-ci il`);