import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateServiceService } from './shared/services/translate-service.service';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderComponent } from "./layouts/header/header.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslateModule, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  selectedLang = 'en';

  constructor(readonly translaservice: TranslateServiceService) {
    this.selectedLang = this.translaservice.getCurrentLanguage();
  }

  switchLanguage(lang: string) {
    console.log(lang);
    this.selectedLang = lang;
    this.translaservice.useLanguage(lang);
  }
}
