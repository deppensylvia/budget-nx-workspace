import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import btnProps from './btn-props.json';

interface IButtonProps {
  color: string;
  colorAlpha: number;
  bgColor: string;
  bgColorAlpha: number;
  borderRadius: string;
  borderColor: string;
  borderAlpha: number;
  borderWidth: string;
  boxShadow: 'none' | (number | string)[];
  bgImage: string;
}

@Component({
  selector: 'lib-iridsnt-btn',
  imports: [CommonModule],
  templateUrl: './iridsnt-btn.html',
  styleUrls: ['./iridsnt-btn.css', './iridescent-theme.scss'],
})
export class IridsntBtn {
  @Input() btnText = "Click Here";
  @Input() mode: 'light' | 'dark' = 'light';
  @Input() type: 'primary' | 'secondary' | 'large' | 'danger' = 'primary';
  @Input() color: 'pink' | 'blue'| 'purple' | 'green' = 'blue';
  @Input() state: 'default' | 'hover' | 'active' = 'default';
  @Input() disabled = false;

  iridescentColors = {
    'iridescent-gray': '#808080',
    'iridescent-lavender': '#C9A0F8',
    'iridescent-pink': '#FFADFA',
    'iridescent-mint': '#85F4B7',
    'iridescent-sky': '#70C6FF',
    'iridescent-purple': '#61309A',
    'iridescent-maroon': '#8D2446',
    'iridescent-teal': '#186363',
    'iridescent-blue': '#1443B8',
    'iridescent-slate': '#414F54',
    'iridescent-black': '#0B0B0B',
    'iridescent-white': '#F3F3F3',
  };

  // Base styles that all buttons share
  baseButtonStyle: Record<string, string> = {
    'font': 'Arial, sans-serif', //default
    'font-size': '16px', //default
    'padding': '10px 20px', //default
    'margin': '5px', //default
    'font-weight': 'bold', //default
    'cursor': 'pointer', //default
  };

  buttonStyle: Record<string, string> = {};

  constructor() {
    this.buttonStyle = {...this.baseButtonStyle};
  }

  // Return the style object for disabled state so it can be composed
  setDisabledStyle(): Record<string, string> {
    let textColor, bgColor;
    if (this.mode ==='light'){
      textColor = this.hexToHexWithAlpha(this.iridescentColors['iridescent-black'], 0.25);
      bgColor = this.hexToHexWithAlpha(this.iridescentColors['iridescent-black'], 0.5);
    }
    else {
      textColor = this.hexToHexWithAlpha(this.iridescentColors['iridescent-white'], 0.25);
      bgColor = this.hexToHexWithAlpha(this.iridescentColors['iridescent-white'], 0.5);
    }

    return {
      'background-color': bgColor,
      'color': textColor,
      'cursor': 'not-allowed',
      'box-shadow': 'none',
      'border': 'none'
    };
  }

  setDangerStyle(): Record<string, string> {
    let textColor, bgColor, borderColor;
    if (this.mode ==='light'){
      textColor = this.iridescentColors['iridescent-white'];
      bgColor = this.iridescentColors['iridescent-maroon'];
      borderColor = this.iridescentColors['iridescent-black'];
    }
    else {
      textColor = this.iridescentColors['iridescent-black'];
      bgColor = this.iridescentColors['iridescent-pink'];
      borderColor = this.iridescentColors['iridescent-white'];
    }
    return {
      ...this.baseButtonStyle,
        'color': textColor,
        'background-color': bgColor,
        'border-radius': '16px',
        'border-width': '1px',
        'border-color': borderColor
        
    };
  }

  setHoverStyle(): Record<string, string> {
    return {
      'box-shadow': '0 0 10px rgba(0, 0, 0, 0.3)',
      'transform': 'translateY(-2px)',
    };
  }

  setActiveStyle(): Record<string, string> {
    return {
      'box-shadow': '0 2px 2px rgba(0, 0, 0, 0.2)',
      'transform': 'translateY(2px)',
    };
  }

  // Return base styles depending on type (does not mutate buttonStyle)
  setButtonStyle(): Record<string, string> {
    if (this.type === 'danger') {
      return this.setDangerStyle();
    }
    else {
      console.log(this.makeButtonStyle());
      return {
          ...this.baseButtonStyle,
          ...this.makeButtonStyle(),
            // 'border-radius': '32px',
            // 'border-color': 'none',
            // 'border-width': 'none',
            // 'height': '15vh',
            // 'width': '75%',
            // 'box-shadow': '0 4px 4px rgba(0, 0, 0, 0.25)',
            // 'background-color': this.iridescentColors['iridescent-white'],
            // 'background-image': this.createGradient(this.iridescentColors['iridescent-mint'], 0.5, this.iridescentColors['iridescent-teal'], 0.5),
            // 'color': 'black',
      };
    }
  }

  // Public helper used by template to compose current style based on state
  getButtonStyle(): Record<string, string> {
    let style = {...this.setButtonStyle()};
    if (this.disabled) {
      style = {...style, ...this.setDisabledStyle()};
    }
    return style;
  }

   private hexToHexWithAlpha(hexValue: string, alphaValue: number) {
    const alpha = Math.round(alphaValue * 255);
    const hex = hexValue + alpha.toString(16).padStart(2, '0');
    return hex;
  }

  private createGradient(color1: string, alpha1: number, color2: string, alpha2: number): string {

    return `linear-gradient(90deg, ${this.hexToHexWithAlpha(color1, alpha1)}, ${this.hexToHexWithAlpha(color2, alpha2)})`;
  }

  private createButtonStyle(
    color: string,
    colorAlpha: number,
    bgColor: string,
    bgColorAlpha: number,
    borderRadius: string,
    borderColor = 'none',
    borderAlpha = 0,
    borderWidth = 'none',
    boxShadow = 'none',
    bgImage = 'none'
  ){
    return { 
      'color': this.hexToHexWithAlpha(color, colorAlpha),
      'background-color': this.hexToHexWithAlpha(bgColor, bgColorAlpha),
      'background-image': bgImage,
      'border-color': this.hexToHexWithAlpha(borderColor, borderAlpha),
      'border-radius': borderRadius,
      'border-width': borderWidth,
      'box-shadow': boxShadow,
    }
  }

  private getBtnProps(): IButtonProps {
    const buttonProps = btnProps;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let props: any;
    if (this.type === 'danger'){
      props = buttonProps[this.mode]['danger'][this.state];
    } else {
      props = buttonProps[this.mode][this.type][this.state][this.color];
    }

    // Normalize boxShadow to always be an array
    if (props && typeof props.boxShadow === 'string') {
      props.boxShadow = [props.boxShadow];
    }

    return props as IButtonProps;
  }

  makeButtonStyle() {
    const buttonProps: IButtonProps = this.getBtnProps();
    return this.createButtonStyle(
      buttonProps.color,
      buttonProps.colorAlpha,
      buttonProps.bgColor,
      buttonProps.bgColorAlpha,
      buttonProps.borderRadius,
      buttonProps.borderColor,
      buttonProps.borderAlpha,
      buttonProps.borderWidth,
      Array.isArray(buttonProps.boxShadow) ? buttonProps.boxShadow.join(' ') : buttonProps.boxShadow,
      buttonProps.bgImage
    )
  }
}

