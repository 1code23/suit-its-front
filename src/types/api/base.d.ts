export interface PageQueryParam {
  currPage: number;
  pageSize: number;
}

export interface PageResult<T> {
  list: T;
  total: number;
  offset:number;
  start:number;
  totalPage:number;
}
