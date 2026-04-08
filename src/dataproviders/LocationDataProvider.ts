import fs from "fs";
import path from "path";

export class LocationDataProvider {

  static getLocationData() {
    const filePath = path.join(
      __dirname,
      "../test-data/locationData.json"
    );

    const jsonData = JSON.parse(
      fs.readFileSync(filePath, "utf-8")
    );

    return jsonData.locations;
  }

}