export class AuthService {
  private _isAuthenticated = false;

  isAuthenticated(): boolean {
    return this._isAuthenticated;
  }

  login(email: string, password: string) {
    // TODO: implement real login
    this._isAuthenticated = true;
    return Promise.resolve(true);
  }

  logout() {
    this._isAuthenticated = false;
  }
}
