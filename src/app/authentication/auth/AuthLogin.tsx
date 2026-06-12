import React, {useActionState} from "react";
import {
  Box,
  Typography,
  FormGroup,
  FormControlLabel,
  Button,
  Stack,
  Checkbox,
} from "@mui/material";

import CustomTextField from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomTextField";
import {loginAction} from "@/lib/actions/authAction";
import {useForm} from "react-hook-form";
import {LoginFormData, LoginFormSchema } from "@/lib/schema/schema";
import {zodResolver} from "@hookform/resolvers/zod";

interface loginType {
  title?: string;
  subtitle?: React.ReactNode;
  subtext?: React.ReactNode;
}

const initialState = {
  success: '',
  errors: {
    username: '',
    password: '',
  }
}

const AuthLogin = ({ title, subtitle, subtext }: loginType) => {
  const { register, handleSubmit, watch, formState: { errors} } = useForm<LoginFormSchema>({
    resolver: zodResolver(LoginFormData)
  });
  
  const [state, login, pending] = useActionState(loginAction, initialState);
  console.log('state: ', state);
  console.log('pending: ', pending);
  
  return (
    <>
      {title ? (
        <Typography fontWeight="700" variant="h2" mb={1}>
          {title}
        </Typography>
      ) : null}
      
      {subtext}
      
      <form action={login}>
        <Stack>
          <Box>
            <Typography
              variant="subtitle1"
              fontWeight={600}
              component="label"
              htmlFor="username"
              mb="5px"
            >
              Username
            </Typography>
            <CustomTextField
              variant="outlined"
              fullWidth
              name='username'
              error={!!state?.errors?.username}
              helperText={state?.errors?.username}
            />
          </Box>
          <Box mt="25px" mb={2}>
            <Typography
              variant="subtitle1"
              fontWeight={600}
              component="label"
              htmlFor="password"
              mb="5px"
            >
              Password
            </Typography>
            <CustomTextField
              type="password"
              variant="outlined"
              fullWidth
              name='password'
              error={!!state?.errors?.password}
              helperText={state?.errors?.password}
            />
          </Box>
        </Stack>
        <Box>
          <Button
            color="primary"
            variant="contained"
            size="large"
            fullWidth
            type="submit"
            disabled={pending}
          >
            Sign In
          </Button>
        </Box>
      </form>
      {subtitle}
    </>
  );
} ;

export default AuthLogin;
