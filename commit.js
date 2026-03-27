const simpleGit = require("simple-git");
const moment = require("moment");
const fs = require("fs");

const git = simpleGit();

const makeCommit = async (date) => {
  const data = { date };

  fs.writeFileSync("data.json", JSON.stringify(data));

  await git.add(["data.json"]);
  await git.commit(`commit for ${date}`, { "--date": date });

  console.log(`✅ Commit made for ${date}`);
};

const run = async () => {
  for (let i = 0; i < 30; i++) {
    const date = moment().subtract(i, "days").format();
    await makeCommit(date);
  }
};

run();