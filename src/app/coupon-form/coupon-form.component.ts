import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CouponService } from '../services/coupon.service';

@Component({
  selector: 'app-coupon-form',
  imports: [ReactiveFormsModule],
  templateUrl: './coupon-form.component.html',
  styleUrl: './coupon-form.component.css'
})
export class CouponFormComponent {
  private fb = inject(FormBuilder);
  private couponService = inject(CouponService);
  private router = inject(Router);

  couponForm = this.fb.nonNullable.group({
    couponCode: ['', Validators.required],
    discountAmount: [0, [Validators.required, Validators.min(1)]],
    minAmountToSpend: [0, [Validators.min(0)]],
    expiryDate: ['', Validators.required],
    category: ['']
  });

  errorMessage = '';

  onSubmit(): void {
    if (this.couponForm.invalid) return;

    this.couponService.addCoupon(this.couponForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/coupons']),
      error: (err) => {
        this.errorMessage = 'Failed to add coupon.';
        console.error(err);
      }
    });
  }
}