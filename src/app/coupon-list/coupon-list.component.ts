import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CouponService } from '../services/coupon.service';
import { CouponResponseDto } from '../models/coupon.model';

@Component({
  selector: 'app-coupon-list',
  imports: [CommonModule],
  templateUrl: './coupon-list.component.html',
  styleUrl: './coupon-list.component.css'
})
export class CouponListComponent implements OnInit {
  coupons: CouponResponseDto[] = [];
  errorMessage = '';
  isLoading = true;

  constructor(private couponService: CouponService) {}

  ngOnInit(): void {
    this.loadCoupons();
  }

  loadCoupons(): void {
    this.isLoading = true;
    this.couponService.getAllCoupons().subscribe({
      next: (response) => {
        this.coupons = response.data ?? [];
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load coupons.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  deleteCoupon(id: number): void {
    if (!confirm('Delete this coupon?')) return;

    this.couponService.deleteCoupon(id).subscribe({
      next: () => this.coupons = this.coupons.filter(c => c.couponId !== id),
      error: (err) => console.error(err)
    });
  }
}