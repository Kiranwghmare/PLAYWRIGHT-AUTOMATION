import fs from "fs";
import path from "path";

export class UserMasterDataProvider {
  [x: string]: string;

  static getLocationData() {
    const filePath = path.join(
      __dirname,
      "../test-data/userMasterDataTestData.json"
    );

    const jsonData = JSON.parse(
      fs.readFileSync(filePath, "utf-8")
    );

    return jsonData.locations;
  }

}