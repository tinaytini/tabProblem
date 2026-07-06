import type { FC } from "react";

export const LoginPanel: FC = () =>
    <div>
    <h1>Login</h1>
    <input type="text" />
    <button>Save Login</button>
    </div>

export const PasswordPanel: FC = () =>
    <div>
        <h1>Password</h1>
        <input type="text" />
        <button>Save Password</button>
    </div>

export const SignUpPanel: FC = () =>
    <div>
        <h1>Sign up</h1>
        <input type="text" />
        <button>Sign up</button>
    </div>
