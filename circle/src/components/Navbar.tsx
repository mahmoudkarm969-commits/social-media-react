import { Navbar as HeroUINavbar, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/navbar";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Avatar, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Link as HeroUiLink } from "@heroui/react";
import { useContext } from "react";
import { authContext } from "../contexts/authContext";


export default function Navbar() {

  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useContext(authContext)


  return (
    <HeroUINavbar>
      <NavbarBrand>
        <p className="font-bold text-inherit">
          <Link to="/">Circle</Link>
        </p>
      </NavbarBrand>
      {isAuthenticated && (
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          <NavbarItem>
            <NavLink to="/">Feed</NavLink>
          </NavbarItem>
          <NavbarItem>
            <NavLink to="/profile">Profile</NavLink>
          </NavbarItem>
        </NavbarContent>
      )}

      <NavbarContent justify="end">
        {!isAuthenticated ? (
          <>
            <NavbarItem className="hidden lg:flex">
              <Link to="/auth/signin">signin</Link>
            </NavbarItem>
            <NavbarItem>
              <Link to="/auth/signup">
                Sign Up
              </Link>
            </NavbarItem></>
        ) : (
          <NavbarContent as="div" justify="end">
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="Jason Hughes"
              size="sm"
              src={user?.photo}
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile" className="h-14 gap-2">
              <p className="font-semibold">Signed in as {user?.name}</p>
              <p className="font-semibold">{user?.email}</p>
            </DropdownItem>
            <DropdownItem onPress={logout} key="logout" color="danger">
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
        )
        }
      </NavbarContent>
    </HeroUINavbar >
  )
}
