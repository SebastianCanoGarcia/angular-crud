import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {
  provideHttpClient,
  withInterceptorsFromDi
} from '@angular/common/http';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule } from '@angular/router';

// Pages (standalone components)
import { App } from './app';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProductCreateComponent } from './pages/product-create/product-create.component';
import { ProductEditComponent } from './pages/product-edit/product-edit.component';

// Services & Guards
import { AuthService } from './services/auth.service';
import { ProductService } from './services/product.service';
import { AuthGuard } from './guards/auth.guard';
import { TokenInterceptor } from './interceptor/token.interceptor';

// Routes
import { routes } from './app.routes';

@NgModule({
  declarations: [], // vacío porque los componentes son standalone
  imports: [
    BrowserModule,
    // RouterModule.forRoot(routes),
    RouterModule.forRoot(routes, { onSameUrlNavigation: 'reload' }),

    // Importar aquí los componentes standalone
    App,
    LoginComponent,
    RegisterComponent,
    ProductsComponent,
    ProductCreateComponent,
    ProductEditComponent
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    AuthService,
    ProductService,
    AuthGuard,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    },
  ],
  bootstrap: [App]
})
export class AppModule {}
