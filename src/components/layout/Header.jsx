import Logo from "./Logo";
import NavBar from "./NavBar";
import SearchBox from "./SearchBox";
import UserMenu from "./UserMenu";
import CartButton from "./CartButton";

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-y-3 py-4">
      <Logo />
      <NavBar />
      <div className="flex items-center gap-4">
        <SearchBox />
        <UserMenu />
        <CartButton />
      </div>
    </header>
  );
}
