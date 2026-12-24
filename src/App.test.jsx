import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders every section of the showcase", () => {
    const html = renderToString(<App />);

    for (const heading of [
      "Smart User Interface Marketplace",
      "Technologies",
      "Deployment",
      "Creative way to showcase the store",
      "Download the Source Code",
    ]) {
      expect(html).toContain(heading);
    }
  });
});
