const svgContext = import.meta.glob('../assets/svg001/*.svg');
const icons = Object.keys(svgContext).map((key) => {
  const fileName = key.match(/\/([^/]+)\.svg$/)?.[1];
  return fileName;
}).filter((fileName) => fileName !== undefined) as string[];
export default icons;