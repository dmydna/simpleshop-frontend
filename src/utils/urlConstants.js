export const LIST_PARAMS = {
  HASH: 'hash',
  SKU: 'sku',
  MAX_$: 'maxPrice',
  MIN_$: 'minPrice',
  ROLE: 'role',
  TAGS: 'tags',
  CATEGORY: 'category',
  STATUS: 'status',
  AVAILABILITY: 'availability'
}


export const URL_PARAMS = {
  CHECKOUT: 'checkout',
  SOURCE: 'source',
  VIEWPORT: 'viewport',
  REDIRECT_URL: 'redirect_url',
  VALIDATE: 'validate',
  TABLE_VERSION: 'tableVersion',
  PAGE_VERSION: 'pageVersion',
  MODE: 'mode',
  MODAL: 'modal',
  ID: 'id',
  PAGE: 'page',
  SEARCH: 'search',
  QUERY: 'query',
  FILTER: 'filter',
  SHOW: 'show',
  SORT: 'sort',
  TYPE: 'type',
  ACTION: 'action',
  ...LIST_PARAMS
};

export const MODE = {
  CREATE: 'create',
  CREATE_DRAFT: 'create.draft',
  EDIT: 'edit',
  EDIT_DRAFT: 'edit.draft',
  VIEW: 'view',
  COPY: 'clone',
  BAN_CREATE: 'ban-create'
};

export const MODAL = {
  BAN_CREATE: 'ban-create',
  BAN_UPDATE: 'ban-update',
};