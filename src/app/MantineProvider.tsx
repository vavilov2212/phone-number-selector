"use client";

import { MantineProvider } from "@mantine/core";
import { theme } from "@shared/lib";
import { PropsWithChildren } from "react";

const CustomMantineProvider = (props: PropsWithChildren) => {
  return <MantineProvider theme={theme}>{props.children}</MantineProvider>;
};
export default CustomMantineProvider;
