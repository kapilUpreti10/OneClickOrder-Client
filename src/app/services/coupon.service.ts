import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { ApiResponse, CouponResponseDto, AddCouponDto } from '../models/coupon.model';

@Injectable({
  providedIn: 'root'
})
export class CouponService {
  private baseUrl = `${environment.apiUrl}/api/Coupon`;

  constructor(private http: HttpClient) {}

  getAllCoupons(): Observable<ApiResponse<CouponResponseDto[]>> {
    return this.http.get<ApiResponse<CouponResponseDto[]>>(this.baseUrl);
  }

  getCouponById(id: number): Observable<ApiResponse<CouponResponseDto>> {
    return this.http.get<ApiResponse<CouponResponseDto>>(`${this.baseUrl}/${id}`);
  }

  getCouponByCode(code: string): Observable<ApiResponse<CouponResponseDto>> {
    return this.http.get<ApiResponse<CouponResponseDto>>(`${this.baseUrl}/code/${code}`);
  }

  addCoupon(coupon: AddCouponDto): Observable<ApiResponse<CouponResponseDto>> {
    return this.http.post<ApiResponse<CouponResponseDto>>(`${this.baseUrl}/create`, coupon);
  }

  deleteCoupon(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.baseUrl}/delete/${id}`);
  }
}