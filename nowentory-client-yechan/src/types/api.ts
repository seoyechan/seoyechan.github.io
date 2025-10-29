// API 공통 타입 정의

/**
 * 로그인 요청/응답
 */
export interface LoginRequest {
  userId: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    userId: string;
    userName: string;
    comCode: string;
    comName: string;
    comType: 'I' | 'D'; // I: 수입업체, D: 유통업체
  };
}

/**
 * 사용자 정보
 */
export interface UserInfo {
  userId: string;
  comCode: string;
  comName: string;
  comType: 'I' | 'D';
  comTypeName: string | null;
  userName: string;
  email: string;
  phone: string;
  approved: 'Y' | 'N';
  approvedName: string | null;
  approvedAt: string;
  createdAt: string;
  regiUser: string;
  regiDate: string;
  modiUser: string;
  modiDate: string;
  approvalStatusName: string;
  comTypeDisplayName: string;
}

/**
 * 상품 관련 타입
 */
export interface Product {
  prodCode: string;
  prodName: string;
  groupCode: string;
  groupName: string;
  subgroupCode: string;
  subgroupName: string;
  imageUrl: string;
  assemblyRequired: 'Y' | 'N';
  statusCode: string;
  statusName: string;
  options: ProductOption[];
}

export interface ProductOption {
  optionCode: number;
  colorCode: string;
  colorName: string;
  sizeName: string;
  costPrice: number;
  assemblyCost: number;
  stockQty: number;
}

/**
 * 상품 목록 조회 파라미터
 */
export interface ProductListParams {
  groupCode?: string;
  subgroupCode?: string;
  keyword?: string;
  cursor?: string;
  limit?: number;
}

/**
 * 장바구니 관련 타입
 */
export interface CartItem {
  itemCode: number;
  optionCode: number;
  prodCode: string;
  prodName: string;
  colorName: string;
  sizeName: string;
  qty: number;
  unitPrice: number;
  assemblyCost: number;
  itemTotal: number;
  stockQty: number;
  imageUrl: string;
}

export interface Cart {
  cartCode: string;
  projectName?: string;
  items: CartItem[];
  itemCount: number;
  totalAmount: number;
  totalAssemblyCost: number;
}

export interface CartResponse {
  projectCarts: Cart[];
  generalCart: Cart;
}

/**
 * 구매요청서 관련 타입
 */
export interface PurchaseRequest {
  purchaseCode: string;
  importerComCode: string;
  importerComName: string;
  distributorComCode: string;
  distributorComName: string;
  status: string;
  statusName: string;
  statusDate: string;
  deliveryMethod: string;
  deliveryRequestDate: string;
  totalAmount: number;
  itemCount: number;
  submittedDate: string;
}

export interface PurchaseRequestDetail extends PurchaseRequest {
  cartId: string;
  deliveryMethodName: string;
  deliveryPostcode: string;
  deliveryAddress: string;
  deliveryAddress2: string;
  deliveryPhone: string;
  requestMemo: string;
  totalProductAmount: number;
  totalAssemblyCost: number;
  deliveryCost: number;
  items: PurchaseRequestItem[];
}

export interface PurchaseRequestItem {
  itemSeq: number;
  optionCode: number;
  prodCode: string;
  prodName: string;
  colorName: string;
  sizeName: string;
  qty: number;
  unitPrice: number;
  assemblyCost: number;
  itemTotalAmount: number;
  stockStatus: string;
  approvalStatus: string;
}

/**
 * 배송 주소 정보 타입
 */
export interface DeliveryAddress {
  deliveryAddressCode?: string;
  alias?: string;
  postcode: string;
  address: string;
  address2?: string;
  addressDetail?: string;
  phone: string;
}

/**
 * 구매요청서 데이터 타입
 */
export interface PurchaseRequestData {
  cartId: string;
  importerComCode: string;
  deliveryMethod: string;
  deliveryAddress: DeliveryAddress;
  deliveryRequestDate: string;
  requestMemo: string;
}

/**
 * 구매요청서 폼 데이터 타입
 */
export interface PurchaseRequestFormData {
  deliveryDate: string;
  deliveryAddressCode: string;
  memo: string;
  items: {
    itemCode: number;
    qty: number;
    unitPrice: number;
    assemblyCost: number;
  }[];
}

/**
 * 구매요청서 작성 요청
 */
export interface CreatePurchaseRequestData {
  cartId: string;
  importerComCode: string;
  deliveryMethod: string;
  deliveryPostcode: string;
  deliveryAddress: string;
  deliveryAddress2: string;
  deliveryPhone: string;
  deliveryRequestDate: string;
  requestMemo: string;
  items: {
    optionCode: number;
    qty: number;
    unitPrice: number;
    assemblyCost: number;
  }[];
}

/**
 * 거래처 관련 타입
 */
export interface Partner {
  partnerComCode: string;
  partnerComName: string;
  bizNo: string;
  repName: string;
  contactName: string;
  contactPhone: string;
  lastOrderDate: string;
  orderCount: number;
  status: string;
  approvedDate: string;
}

export interface PartnerRequest {
  requestId: string;
  distributorComCode: string;
  distributorComName: string;
  bizNo: string;
  repName: string;
  contactName: string;
  contactPhone: string;
  requestDate: string;
  status: string;
}

/**
 * 대시보드 관련 타입
 */
export interface ImporterDashboard {
  orderStatus: {
    requested: number;
    paymentPending: number;
    preparing: number;
    loaded: number;
    delivered: number;
  };
  monthlyStats: {
    totalOrders: number;
    canceledOrders: number;
    completedOrders: number;
  };
  topProducts: {
    prodCode: string;
    prodName: string;
    salesQty: number;
    stockQty: number;
  }[];
  searchRanking: {
    rank: number;
    category: string;
    searchCount: number;
  }[];
  partnerStatus: {
    pending: number;
    active: number;
    suspended: number;
  };
  productStatus: {
    selling: number;
    newProducts: number;
    discontinuing: number;
    outOfStock: number;
  };
}

export interface DistributorDashboard {
  orderStatus: {
    requested: number;
    paymentPending: number;
    preparing: number;
    loaded: number;
    delivered: number;
  };
  cartSummary: {
    projectCarts: {
      count: number;
      itemCount: number;
      totalAmount: number;
    };
    generalCart: {
      itemCount: number;
      totalAmount: number;
    };
  };
  partnerProducts: {
    comCode: string;
    comName: string;
    newProductCount: number;
  }[];
}

/**
 * 배송 폼 데이터 타입
 */
export interface DeliveryFormData {
  orderCode: string;
  deliveryCompany: string;
  trackingNumber: string;
  deliveryDate: string;
  driverName?: string;
  driverPhone?: string;
  memo?: string;
}

/**
 * 주문 정보 타입
 */
export interface Order {
  orderCode: string;
  orderBy: string;
  orderDate: string;
  deliveryAddress: string;
  totalAmount: number;
  status: string;
  statusName: string;
}

/**
 * 회사 정보 타입
 */
export interface Company {
  companyCode: string;
  companyName: string;
  companyType: 'I' | 'D';
  ceoName: string;
  businessNumber?: string;
  address?: string;
  phone?: string;
  email?: string;
  registrationDate?: string;
}

/**
 * 공통코드 타입
 */
export interface CommonCode {
  commondtlCode: string;
  commondtlName: string;
  sortOrder: number;
}