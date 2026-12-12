const Header = () => {
  return (
    <header className="w-full flex justify-start">
      <div className="flex flex-col gap-space-1">
        <p className="text-2xl capitalize">weather dashboard</p>
        <span className="text-md text-text-tertiary">
          Search a city, save it, check back anytime
        </span>
      </div>
    </header>
  );
};

export default Header;
