import { Injectable, Inject, Renderer2, RendererFactory2 } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Subject } from 'rxjs';
import tinycolor from 'tinycolor2';
import { OverlayContainer } from '@angular/cdk/overlay';
import { isPresentString, showErrorMessage, updateUserDetailsWithoutDate } from '../util/raster-utils';
import { HttpCoreApiService } from './common/http-core-api.service';
import { User } from '../models/base-entity';
import { MatSnackBar } from '@angular/material/snack-bar';
import { lisBaseUrl } from '../util/constants';
import { AuthService } from './auth/auth.service';
import { Users } from '../models/users';


interface ITheme {
    name: string;
    baseColor?: string;
    isActive?: boolean;
}

export interface ColorConfig {
    colorVariant: string;
    colorHexValue: string;
    shouldHaveDarkContrast: boolean;
}

@Injectable(
    {
        providedIn: 'root'
    }
)
export class ThemeService {
    private static readonly themeVariablePrefix = '--theme';
    public baseThemeHexCode = '#215ba8';
    public themeCombinations = {
        mainColors: {
            primaryColor: '#215ba8',
            accentColor: '#215ba8',
            warnColor: '#f44336'
        }
    };

    private updateUserUrl = lisBaseUrl + 'update-users';

    // public settings: ITheme[] = [{
    //     'name': 'custom-indigo',
    //     'baseColor': '#3f51b5',
    //     'isActive': true
    // }];

    ngOnDestroy(): void {
        this.renderer?.destroy();
    }

    // Allows listening to theme changes
    currentTheme = new Subject();
    public activatedTheme!: ITheme;
    private readonly renderer!: Renderer2;

    constructor(@Inject(DOCUMENT) private document: Document,
        private matSnackBar: MatSnackBar,
        private authService: AuthService,
        private rendererFactory: RendererFactory2,
        overlayContainer: OverlayContainer,
        private coreApiService: HttpCoreApiService) {
        this.renderer = this.rendererFactory.createRenderer(null, null);
        overlayContainer.getContainerElement().classList.add('custom-indigo');
    }

    applyMatTheme(renderer2: Renderer2) {
        // this.activatedTheme = this.settings[0];
        // renderer2.addClass(this.document.body, this.activatedTheme.name);
    }

    public applyDefaultTheme(hexCode?: string) {
        this.currentTheme.next({
            mainColors: {
                primaryColor: hexCode ?? this.baseThemeHexCode,
                accentColor: hexCode ?? this.baseThemeHexCode,
                warnColor: '#f44336'
            }
        });
    }


    private setColorVariable(variable: string, color: string): void {
        this.renderer.addClass(document.body, 'custom-indigo');
        document.documentElement.style.setProperty(variable, color);
    }


    private prependVariableName(key: string): string {
        return `${ThemeService.themeVariablePrefix}-${key}`;
    }



    private multiply(rgb1: tinycolor.ColorFormats.RGBA, rgb2: tinycolor.ColorFormats.RGBA): tinycolor.Instance {
        rgb1.r = Math.floor((rgb1.r * rgb2.r) / 255);
        rgb1.g = Math.floor((rgb1.g * rgb2.g) / 255);
        rgb1.b = Math.floor((rgb1.b * rgb2.b) / 255);
        rgb1.a = Math.floor((rgb1.a * rgb2.a) / 255);
        const { r, g, b } = rgb1;
        return tinycolor(`rgb ${r} ${g} ${b}`);
    }


    private mapColorConfig(tinyColorInstance: tinycolor.Instance, colorVariant: string): ColorConfig {
        return {
            colorVariant,
            colorHexValue: tinyColorInstance.toHexString(),
            shouldHaveDarkContrast: tinyColorInstance.isLight()
        };
    }


    private generateColorPalette(hexColor: string, index: number): Array<ColorConfig> {
        const baseLight = tinycolor('#ffffff');
        var color = tinycolor(hexColor);
        const baseDark = this.multiply(color.toRgb(), color.toRgb());
        const baseTriad = color.tetrad();
        const x = [
            this.mapColorConfig(tinycolor.mix(baseLight, hexColor, 3), '25'),
            this.mapColorConfig(tinycolor.mix(baseLight, hexColor, 12), '50'),
            this.mapColorConfig(tinycolor.mix(baseLight, hexColor, 30), '100'),
            this.mapColorConfig(tinycolor.mix(baseLight, hexColor, 50), '200'),
            this.mapColorConfig(tinycolor.mix(baseLight, hexColor, 70), '300'),
            this.mapColorConfig(tinycolor.mix(baseLight, hexColor, 85), '400'),
            this.mapColorConfig(tinycolor.mix(baseLight, hexColor, 100), '500'),
            this.mapColorConfig(tinycolor.mix(baseDark, hexColor, 87), '600'),
            this.mapColorConfig(tinycolor.mix(baseDark, hexColor, 70), '700'),
            this.mapColorConfig(tinycolor.mix(baseDark, hexColor, 54), '800'),
            this.mapColorConfig(tinycolor.mix(baseDark, hexColor, 25), '900'),
            this.mapColorConfig(tinycolor.mix(baseDark, baseTriad[3], 15).saturate(80).lighten(65), 'A100'),
            this.mapColorConfig(tinycolor.mix(baseDark, baseTriad[3], 15).saturate(80).lighten(55), 'A200'),
            this.mapColorConfig(tinycolor.mix(baseDark, baseTriad[3], 15).saturate(100).lighten(45), 'A400'),
            this.mapColorConfig(tinycolor.mix(baseDark, baseTriad[3], 15).saturate(100).lighten(40), 'A700')
        ];
        return x;
    }


    private setupMainPalettes(themeConfig: any): void {
        Object.keys(themeConfig.mainColors).forEach((key: string, index) => {
            const selectedColorValue: string = themeConfig.mainColors[key];

            // Should be for example: --theme-primary or --theme-accent etc..
            const variableName: string = this.prependVariableName(this.convertCamelCaseToKebabCase(key));

            // Generate the palette colors
            const colorPalette: Array<ColorConfig> = this.generateColorPalette(selectedColorValue, index);
            colorPalette.forEach((colorConfig: ColorConfig) => {
                // Destructure the color config
                // eslint-disable-next-line prefer-const
                let { colorVariant, colorHexValue, shouldHaveDarkContrast } = colorConfig;

                // Set the color variable
                const colorVariableName = `${variableName}-${colorVariant}`;
                this.setColorVariable(colorVariableName, colorHexValue);

                // By Angular material, contrasted colors are either white, or a darker color
                // Set the contrast color
                const contrastedColorVariableName = `${variableName}-contrast-${colorVariant}`;
                const contrastedColorValue = shouldHaveDarkContrast ? 'rgba(0, 0, 0, 0.87)' : '#fff';
                this.setColorVariable(contrastedColorVariableName, contrastedColorValue);
            });
        });
    }


    private subscribeToThemeChanges(): void {
        this.currentTheme.subscribe((themeConfig) => {
            this.setupMainPalettes(themeConfig);
        });
    }


    public initializeThemeColor() {
        this.subscribeToThemeChanges();
        const themeColor = localStorage.getItem('themeColor');
        if (themeColor !== null && themeColor !== undefined && themeColor !== 'null' && themeColor !== 'undefined') {
            this.applyDefaultTheme(themeColor);
        } else {
            this.applyDefaultTheme();
        }
    }

    private convertCamelCaseToKebabCase(key: string): string {
        return key.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
    }


    public updateThemeForUser(hexCode: string) {

        const user = new Users();
        user.id = Number(this.authService.getUserId());
        user.themeColor = hexCode;
        this.coreApiService.update(this.updateUserUrl, updateUserDetailsWithoutDate(user), (userRes: Users) => {
            localStorage.setItem('themeColor', userRes.themeColor)
            this.currentTheme.next({
                mainColors: {
                    primaryColor: hexCode,
                    accentColor: hexCode,
                    warnColor: '#f44336'
                }
            });
        }, error => {
            showErrorMessage(this.matSnackBar, error);
        });

    }


    /**
  * @description - Apply dark or light theme.
  * @param isLight
  */
    public applyDarkOrLightTheme(isLight: boolean) {
        var bodyElement = this.document.body;
        if (isLight !== null && isLight !== undefined) {
            if (!isLight) {
                // constantLinguistics.dark = 'dark';
                bodyElement.classList.add('dark');
            } else {
                // constantLinguistics.dark = '';
                bodyElement.classList.remove('dark');
            }
        }
    }

}
