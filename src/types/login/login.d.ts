/**
 * 登录表单类型声明
 */
export interface LoginFormData {
  username: string;
  password: string;
  captcha: string;
}

export interface JumpLoginFormData {
  loginCode: string;
  loginWay: string;
}

/**
 * 登录响应类型声明
 */
export interface LoginResponseData {
  token: string;
}
