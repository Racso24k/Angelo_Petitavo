/**
 * Model for sign up request
 */
export class SignUpRequest {
  public email: string;
  public password: string;
  public enterpriseId: string;

  constructor(email: string, password: string, enterpriseId: string) {
    this.email = email;
    this.password = password;
    this.enterpriseId = enterpriseId;
  }
}
