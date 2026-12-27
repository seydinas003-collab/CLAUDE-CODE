// Chrome : Windows avec carte graphique, ou Linux (session cloud) en rendu logiciel. CHROME_PATH pour forcer un autre chemin.
import fs from 'fs';
const win=process.platform==='win32';
export const executablePath=process.env.CHROME_PATH||(win?'C:/Program Files/Google/Chrome/Application/chrome.exe':['/opt/pw-browsers/chromium','/usr/bin/google-chrome','/usr/bin/chromium'].find(f=>fs.existsSync(f)));
export const args=a=>win?a:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog'];
