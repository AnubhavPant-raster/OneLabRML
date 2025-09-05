import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule, routes } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './supporting_files/shared/shared.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from '@angular/common/http';
import { ThemeService } from './supporting_files/shared/services/theme.service';
import { InitService } from './supporting_files/shared/util/init.service';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { PreloadModule } from './supporting_files/shared/services/preload-module.service';
import localeIn from '@angular/common/locales/en-IN';
import { registerLocaleData } from '@angular/common';
import { AuthHttpInterceptorService } from './supporting_files/shared/services/auth/auth-http-interceptor.service';
import { AuthService } from './supporting_files/shared/services/auth/auth.service';
import { RouterModule } from '@angular/router';

registerLocaleData(localeIn);


export const initApp = (config: InitService) => () => config.load();

export const APP_PROVIDERS = [
  InitService, AuthService, {
    provide: APP_INITIALIZER,
    useFactory: initApp,
    deps: [InitService],
    multi: true
  }
]


export const httpLoaderFactory = (httpClient: HttpClient): TranslateHttpLoader =>
  new TranslateHttpLoader(httpClient, './assets/i18n/', '.json');

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes, { useHash: true, preloadingStrategy: PreloadModule }),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: httpLoaderFactory,
        deps: [HttpClient]
      },
      isolate: false

    })
  ],
  providers: [
    APP_PROVIDERS,
    PreloadModule,
    {
      provide: APP_INITIALIZER,
      useFactory: (themingService: ThemeService) => () => themingService.initializeThemeColor(),
      deps: [ThemeService],
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthHttpInterceptorService,
      multi: true
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
