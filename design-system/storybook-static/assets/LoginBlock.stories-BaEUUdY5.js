import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as a}from"./iframe-C8Le9Kzu.js";import{C as f,a as w,d as x,e as g}from"./Card-Bw6bXpJu.js";import{V as h}from"./Stack-QVmERWRT.js";import{L as l}from"./Label-DkcK5_hr.js";import{I as v}from"./Input-CB1nvXMg.js";import{P as C}from"./PasswordInput-BY-yKM7Z.js";import{B as E}from"./Button-B6Tw_w99.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-CEmwZijL.js";import"./clsx-B-dksMZM.js";import"./Label-Cew2AAmf.js";import"./utils-RYKozMHl.js";import"./Hidden-CH1P8Vzi.js";import"./FieldError-D2t4E4F5.js";import"./Text-DbIon1dC.js";import"./useFocus-BiT5Gox3.js";import"./Input-CtE_b_FH.js";import"./useFocusRing-D5p0vdZR.js";import"./TextField-D66NIuHV.js";import"./RSPContexts-z1I5Bp7u.js";import"./Form-BK7Q-Ldl.js";import"./useFormValidation-CQ4EFbV7.js";import"./useTextField-BO_RI9l3.js";import"./useFormReset-BNEqiOfL.js";import"./useControlledState-Dbpl-Qec.js";import"./useField-lsrg1V-K.js";import"./useLabel-CXpwvGqb.js";import"./useLabels-DgcQG9o5.js";import"./useFocusable-D5gnXe4-.js";import"./Button-C0IOv5rp.js";import"./LiveAnnouncer-Cy654hVN.js";import"./usePress-DiUNUHDM.js";import"./index-p1uNkf2V.js";import"./index-ChX4Befs.js";import"./eye-BGY7QqBX.js";import"./createLucideIcon-DAqQKCFp.js";const tr={title:"Blocks/Auth/Login",tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"## Login Block\r\n\nDemonstrates how to compose X1 primitives into a login form with\r\nclient-side inline validation. Copy the pattern into your app and\r\nwire up your own API call, routing, and auth state.\r\n\n**Primitives used:** `Card` · `Button` · `Input` · `PasswordInput` · `Label` · `VStack`"}}}};function e(){const[i,p]=a.useState(""),[o,u]=a.useState(""),[n,d]=a.useState(),[m,t]=a.useState(),c=s=>{s.preventDefault(),i.trim()||d("Username is required."),o?o.length<8&&t("Password must be at least 8 characters."):t("Password is required.")};return r.jsxs(f,{variant:"outlined",className:"mx-auto w-full max-w-sm",children:[r.jsx(w,{children:r.jsx("div",{className:"flex justify-center pb-2",children:r.jsx("div",{className:"flex h-12 w-12 items-center justify-center rounded-xl bg-primary",children:r.jsx("span",{className:"text-lg font-bold text-primary-foreground",children:"X1"})})})}),r.jsx(x,{children:r.jsx("form",{id:"login-form",onSubmit:c,noValidate:!0,children:r.jsxs(h,{gap:4,children:[r.jsxs("div",{className:"flex flex-col gap-1.5",children:[r.jsx(l,{htmlFor:"username",children:"Username"}),r.jsx(v,{id:"username",type:"text",placeholder:"Enter your username",value:i,onChange:s=>{p(s),d(void 0)},isInvalid:!!n,errorMessage:n})]}),r.jsxs("div",{className:"flex flex-col gap-1.5",children:[r.jsx(l,{htmlFor:"password",children:"Password"}),r.jsx(C,{id:"password",placeholder:"Enter your password",value:o,onChange:s=>{u(s),t(void 0)},isInvalid:!!m,errorMessage:m})]})]})})}),r.jsx(g,{children:r.jsx(E,{type:"submit",form:"login-form",className:"w-full",children:"Sign in"})})]})}e.storyName="Login Card";e.__docgenInfo={description:"",methods:[],displayName:"LoginCard"};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`function LoginCard() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let valid = true;
    if (!username.trim()) {
      setUsernameError('Username is required.');
      valid = false;
    }
    if (!password) {
      setPasswordError('Password is required.');
      valid = false;
    } else if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters.');
      valid = false;
    }
    if (valid) {
      // wire up your own API call here
    }
  };
  return <Card variant="outlined" className="mx-auto w-full max-w-sm">\r
      <CardHeader>\r
        <div className="flex justify-center pb-2">\r
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">\r
            <span className="text-lg font-bold text-primary-foreground">X1</span>\r
          </div>\r
        </div>\r
      </CardHeader>\r
\r
      <CardContent>\r
        <form id="login-form" onSubmit={handleSubmit} noValidate>\r
          <VStack gap={4}>\r
            <div className="flex flex-col gap-1.5">\r
              <Label htmlFor="username">Username</Label>\r
              <Input id="username" type="text" placeholder="Enter your username" value={username} onChange={v => {
              setUsername(v);
              setUsernameError(undefined);
            }} isInvalid={!!usernameError} errorMessage={usernameError} />\r
            </div>\r
            <div className="flex flex-col gap-1.5">\r
              <Label htmlFor="password">Password</Label>\r
              <PasswordInput id="password" placeholder="Enter your password" value={password} onChange={v => {
              setPassword(v);
              setPasswordError(undefined);
            }} isInvalid={!!passwordError} errorMessage={passwordError} />\r
            </div>\r
          </VStack>\r
        </form>\r
      </CardContent>\r
\r
      <CardFooter>\r
        <Button type="submit" form="login-form" className="w-full">\r
          Sign in\r
        </Button>\r
      </CardFooter>\r
    </Card>;
}`,...e.parameters?.docs?.source}}};const ir=["LoginCard"];export{e as LoginCard,ir as __namedExportsOrder,tr as default};
