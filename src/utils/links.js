


export const URL_ADMIN = "/admin"
export const URL_DASHBOARD = `${URL_ADMIN}/dashboard`
export const URL_LISTING_LIST = `${URL_ADMIN}/listing-list`
export const URL_LISTING_CRUD = `${URL_ADMIN}/listing-form`
export const URL_PRODUCT_LIST = `${URL_ADMIN}/product-list`
export const URL_PRODUCT_CRUD = `${URL_ADMIN}/product-form`
export const URL_USER_LIST = `${URL_ADMIN}/user-list`
export const URL_USER_CRUD = `${URL_ADMIN}/user-form`
export const URL_DEV       = `${URL_ADMIN}/dev`

export const FACEBOOK_SHARE_URL = (url) =>{ 
	const encodeUrl = encodeURIComponent(url);
	return `https://www.facebook.com/sharer/sharer.php?u=${encodeUrl}`
}

export function buildShareLinks(url, text = "") {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);

  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    whatsapp: `https://wa.me/?text=${t ? `${t}%20` : ""}${u}`,
    telegram: `https://t.me/share/url?url=${u}${t ? `&text=${t}` : ""}`,
  };
}

export const URL_USER_HOME = `/user`
export const URL_USER_FAVORITE = `${URL_USER_HOME}/favorites`
export const URL_USER_PURCHASES = `${URL_USER_HOME}/purchases`
export const URL_USER_ACCOUNT = `${URL_USER_HOME}/account`
export const URL_USER_PROFILE = `${URL_USER_HOME}/profile`
export const URL_USER_PICTURE = `${URL_USER_HOME}/photo`
export const URL_USER_ORDER   = `/order`


export const URL_LOGIN = "/login"
export const URL_SIGIN = "/register"
export const URL_CHANGE_PASSWORD = "/change-password"
export const URL_CHANGE_MAIL = "/change-email"

export const URL_VERIFY_ACCOUNT = "/complete-registration"

export const URL_FAQs = "/faq"

// Principal
export const URL_HOME = "/home"
export const URL_CONTACT = "/contact"
export const URL_CATALOG = "/products"
export const URL_CART = "/cart"

export const URLSHORT_CATALOG ="/p"
export const URLSHORT_USER ="/u"
export const URLSHORT_ADMIN="/r" 

export const URL_CATALOG_DETAILS = `${URL_CATALOG}/`