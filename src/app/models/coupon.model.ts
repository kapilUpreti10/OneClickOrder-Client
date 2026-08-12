

export interface ApiResponse<T>{

IsSuccess:boolean,
Message?:string,
Data?:T


}


export interface CouponResponseDto{

        couponId:number,
        couponCode:string,
        discountAmount:number,
        minAmount:number,
        
}