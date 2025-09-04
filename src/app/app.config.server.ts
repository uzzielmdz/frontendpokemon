import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
//import { provideServerRendering } from '@angular/platform-server';
// import { provideServerRoutesConfig } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [
    //provideServerRendering()
    // If you need to provide server routes, use the correct Angular API or custom provider here.
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);