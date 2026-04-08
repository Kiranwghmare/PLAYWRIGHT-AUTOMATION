import fs from "fs";
import path from "path";

export class BulkUpdateDataProvider {

  static getBulkUpdateData() {

    const filePath = path.join(
      __dirname,
      "../test-data/bulkUpdateData.json"
    );

    const jsonData = JSON.parse(
      fs.readFileSync(filePath, "utf-8")
    );

    return jsonData.bulkUpdateUsers;
  }

}