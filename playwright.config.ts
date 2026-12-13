import {defineConfig} from '@playwright/test';
import chromium from '@sparticuz/chromium';
export default defineConfig({testDir:'./tests',workers:1,use:{baseURL:'http://localhost:4173',launchOptions:{executablePath:await chromium.executablePath(),args:chromium.args}},webServer:{command:'npm run dev -- --port 4173',url:'http://localhost:4173',reuseExistingServer:true},reporter:'list'});
