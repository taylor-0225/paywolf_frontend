import React from "react";
import { Dropdown, MenuButton, Menu, MenuItem, menuItemClasses } from "@mui/base";
import { useAuthContext } from "@/auth/context";
import { useRouter } from "next/navigation";
import { styled } from '@mui/system';
import { AccountCircle, Logout } from "@mui/icons-material";


const StyledListbox = styled('ul')(
    ({ theme }) => `
  font-family: IBM Plex Sans, sans-serif;
  font-size: 0.875rem;
  box-sizing: border-box;
  padding: 6px;
  margin: 12px 0;
  min-width: 200px;
  border-radius: 12px;
  overflow: auto;
  outline: 0px;
  background: #fff};
  border: 1px solid #d0d7de;
  color: #24292f;
  box-shadow: 0px 4px 30px #d0d7de;
  z-index: 10000;
  `,
);

const StyledMenuItem = styled(MenuItem)(
    () => `
      list-style: none;
      padding: 8px;
      border-radius: 8px;
      cursor: pointer;
      user-select: none;
    
      &:last-of-type {
        border-bottom: none;
      }
    
      &.${menuItemClasses.focusVisible} {
        outline: 3px solid #99CCF3;
        background-color: #eaeef2;
        color: #24292f;
      }
    
      &.${menuItemClasses.disabled} {
        color: #8c959f;
      }
    
      &:hover:not(.${menuItemClasses.disabled}) {
        background-color: #eaeef2;
        color: #24292f
      }
      `,
);

export default function ProfileMenu() {
    const { user, resetUserInfo } = useAuthContext();
    const router = useRouter();

    const handleProfile = () => {
        router.replace("/dashboard/settings");
    }

    const handleLogout = () => {
        router.replace("/");
        resetUserInfo();
    }

    return (
    <Dropdown>
        <MenuButton>
            <img
                alt="outside_logo"
                className="w-[60px]"
                src={ user?.imageUrl ?? "/static/images/account_placeholder.png"}
            />
        </MenuButton>
        <Menu slots={{ listbox: StyledListbox }}>
            <StyledMenuItem onClick={handleProfile} ><AccountCircle /><span className="ml-2">My profile</span></StyledMenuItem>
            <StyledMenuItem onClick={handleLogout}><Logout /><span className="ml-2">Log out</span></StyledMenuItem>
        </Menu>
    </Dropdown>
);
}