export const bi_icons = {
    "bi-person":       "F4E1",
    "bi-person-fill":  "F4DA",
    "bi-braces":       "F1C9",    // { }
    "bi-code":         "F2C8",    // < >
    "bi-code-slash":   "F2C6",    // </>
    "bi-hash":         "F40A",    // #
    "bi-at":           "F152",    // @
    "default":         "F152"
}
export const color = {
    ".melon"    : "FFE5B4",
    ".menta"    : "B2F2BB",
    ".lavanda"  : "C7CEEA",
//  ".limon"    : "FFFACD",
    ".rosa"     : "FFD6E0",
    ".cielo"    : "B5D8F7",
    ".lila"     : "E6CCFF",
    ".coral"    : "FFCBA4",
    ".aqua"     : "B2EBF2",
    ".manteca"  : "FFF5B7",
    ".salmon"   : "FFB7B2",
    ".pera"     : "D4F1A0",
    ".malva"    : "F2C4CE",
    ".celeste"  : "C9E8FF",
    ".durazno"  : "FFDAC1",
}

export const hexColor = {
    ".melon"    : "#FFE5B4",
    ".menta"    : "#B2F2BB",
    ".lavanda"  : "#C7CEEA",
//  ".limon"    : "#FFFACD",
    ".rosa"     : "#FFD6E0",
    ".cielo"    : "#B5D8F7",
    ".lila"     : "#E6CCFF",
    ".coral"    : "#FFCBA4",
    ".aqua"     : "#B2EBF2",
    ".manteca"  : "#FFF5B7",
    ".salmon"   : "#FFB7B2",
    ".pera"     : "#D4F1A0",
    ".malva"    : "#F2C4CE",
    ".celeste"  : "#C9E8FF",
    ".durazno"  : "#FFDAC1",
}


export const MODE = Object.freeze({
  CREATE: 'create',
  CREATE_DRAFT: 'create.draft',
  EDIT: 'edit',
  EDIT_DRAFT: 'edit.draft',
  VIEW: 'view',
  COPY: 'clone',  
})


export const modalQuery = Object.freeze({
    SHARE:      "share",
    LOGIN:      "login",    
    DELETE:     "delete", 
    REGISTER:   "register",  
    ACTIVATE:   "activate",
    DEACTIVATE: "deactivate",
    BAN_CREATE: "ban-create",
    BAN_UPDATE: "ban-update",
    CART_CLEAR: "clear-cart"
});


export const role = Object.freeze({
    ADMIN: "ADMIN",
    CLIENT: "CLIENT"
});

export const category = Object.freeze({
    GROCERIES: "groceries",
    FURNITURE: "furniture",
    FRAGRANCES:"fragrances",
    BEAUTY:"beauty"
});

export const tags = Object.freeze({
    GROCERIES: "groceries",
    FURNITURE: "furniture",
    FRAGRANCE:"fragrances",
    BEAUTY:"beauty",
    FRUITS: "fruits",
    VEGATBLES: "vegetables",
    BEVERAGES: "beverages ",
    DESSERTS: "desserts",
    CONDIMENTS: "condiments",
    SEAFOOD: "seafood"

});



export const userTypeQuery  = Object.freeze({
    mail:      "mail",
    username:  "username",
    firstname: "firstName",
    lastname:  "lastName",
    clientname:"clientname"
})

export const productTypeQuery  = Object.freeze({
  sku: "sku",
  brand: "brand",
  id: "id"
})



export const availabilityStock = Object.freeze({
    InStock: "In Stock",
    OutStock: "Out Stock",
    LowStock: "Low Stock",
    Pending: "Pending"
})


export const status = Object.freeze({
    ACTIVE:   "ACTIVE",
    INACTIVE: "INACTIVE",
    DRAFT:    "DRAFT",
    DELETED:  "DELETED",
});



export const userStatus = Object.freeze({
    ACTIVE:   "ACTIVE",
    INACTIVE: "INACTIVE",
    BANNED:  "BANNED",
});

export const CRUD = Object.freeze({
    CREATE: 'create',
    READ:   'read',
    UPDATE: 'update',
    DELETE: 'delete',
    EDIT:   'update',
    DRAFT:  'draft',
    VIEW:   'read',
    COPY:   'copy',
    CREATE_DRAFT: 'create.draft',
    EDIT_DRAFT: 'edit.draft'
});

export const mode = Object.freeze({
    INIT: '',
    CREATE: 'create',
    READ:   'read',
    UPDATE: 'update',
    DELETE: 'delete',
    SELECT: 'select',
});



export const pillColor = Object.freeze({
   "ADMIN":   "pill-dark",
   "CLIENT":  "pill-success",
/* --------------------------------- */
   "ACTIVE":   "pill-primary",
   "INACTIVE": "pill-secondary",
   "DELETED":  "pill-danger",
/* --------------------------------- */
   "BANNED":   "pill-danger",
   "DRAFT":    "pill-dark",
/* --------------------------------- */
   "In Stock": "pill-success",
   "Low Stock": "pill-warning",
   "Out Stock": "pill-danger",
   "Pending":   "pill-secondary"
})



export const ERROR_CODE = Object.freeze({
  // Auth & Permisos
  BAD_CREDENTIALS: 401,
  TOKEN_EXPIRED: 401,
  UNAUTHORIZED_ACCESS: 403,
  ACCOUNT_DISABLED: 403,

  // Validación, Carrito & Checkout
  INVALID_INPUT: 400,
  EMPTY_CART: 400,
  INVALID_COUPON: 422,
  COUPON_EXPIRED: 422,
  MIN_PURCHASE_NOT_MET: 422,
  INVALID_SHIPPING_ADDRESS: 422,

  // Recursos no encontrados
  PRODUCT_NOT_FOUND: 404,
  ORDER_NOT_FOUND: 404,
  USER_NOT_FOUND: 404,
  CART_ITEM_NOT_FOUND: 404,

  // Conflictos (stock, precio, estado de orden, duplicados)
  USERNAME_ALREADY_EXISTS: 409,  
  EMAIL_ALREADY_EXISTS: 409,  
  OUT_OF_STOCK: 409,
  INSUFFICIENT_STOCK: 409,
  PRICE_CHANGED: 409,
  DUPLICATE_EMAIL: 409,
  DUPLICATE_SKU: 409,
  ORDER_ALREADY_PAID: 409,
  ORDER_CANNOT_BE_CANCELLED: 409,

  // Pagos
  PAYMENT_FAILED: 402,
  PAYMENT_DECLINED: 402,
  PAYMENT_GATEWAY_ERROR: 502,
  REFUND_FAILED: 502,

  // Rate limit & Servidor
  RATE_LIMIT_EXCEEDED: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
});