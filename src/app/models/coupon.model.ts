export interface ApiResponse<T> {
  isSuccess: boolean;
  message?: string;
  data?: T;
}

export interface CouponResponseDto {
  couponId: number;
  couponCode: string;
  discountAmount: number;
  minAmountToSpend: number | null;   // int? on the backend
  expiryDate: string | null;         // DateTime? → ISO string, not Date
  category: string | null;           // string?
}

export interface AddCouponDto {
  couponCode: string;
  discountAmount: number;
  minAmountToSpend: number;          // non-nullable int on this DTO
  expiryDate: string;                // non-nullable DateTime → required ISO string
  category?: string;                 // string?, fine as optional on a request body
}