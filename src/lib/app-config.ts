const publicBasePath = process.env.GITHUB_PAGES === "true" ? "/bratz" : "";

export const appConfig = {
  name: "BRATZ",
  publicBasePath
} as const;

export function brandAssetPath(fileName: string) {
  return `${appConfig.publicBasePath}/brand/bratz/${fileName}`;
}
