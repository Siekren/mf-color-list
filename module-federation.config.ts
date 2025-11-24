export const mfConfig = {
  name: "mf_color_list",
  filename: "remoteEntry.js",
  exposes: {
    "./ColorList": "./src/components/ColorList.tsx"
  },
  shared: {
    react: {
      singleton: true,
      requiredVersion: '^18.3.1',
    },
    'react-dom': {
      singleton: true,
      requiredVersion: '^18.3.1',
    },
  },
  dts: {
    generateTypes: true,
    tsConfigPath: './tsconfig.json',
  },
};
