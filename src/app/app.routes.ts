import { Routes } from '@angular/router';
import { CouponListComponent } from './coupon-list/coupon-list.component';
import { CouponFormComponent } from './coupon-form/coupon-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'coupons', pathMatch: 'full' },
  { path: 'coupons', component: CouponListComponent },
  { path: 'coupons/add', component: CouponFormComponent }
];

