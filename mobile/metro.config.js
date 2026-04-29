const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const projectRoot = __dirname;
const config = getDefaultConfig(projectRoot);

// Monorepo: keep Metro’s project root and watch scope to this app only
config.projectRoot = projectRoot;
config.watchFolders = [projectRoot];

module.exports = withNativeWind(config, { input: "./global.css" });
