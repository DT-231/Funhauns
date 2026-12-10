module.exports = {
  ci: {
    collect: {
      startServerCommand:
        "node_modules/.bin/next start --hostname 127.0.0.1 --port 3192",
      url: ["http://127.0.0.1:3192/"],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
      },
    },
    upload: { target: "filesystem", outputDir: ".lighthouseci/report" },
  },
};
