import { useSelector } from "react-redux";
const NavBar = () => {
  const user = useSelector((store) => store.user);
  return (
    <div className="navbar bg-base-300 shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">DevTinder💻</a>
      </div>

      <div className="flex gap-2">
        <div className="dropdown dropdown-end mx-10">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost flex items-center gap-3"
          >
            {user && (
              <>
                {/* Welcome text */}
                <p className="font-medium">Welcome {user.firstName}</p>

                {/* Profile photo */}
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <img
                    alt="profile"
                    src={user.photoUrl}
                    className="w-full h-full object-cover"
                  />
                </div>
              </>
            )}
          </div>

          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">
                Profile
                <span className="badge">New</span>
              </a>
            </li>
            <li>
              <a>Settings</a>
            </li>
            <li>
              <a>Logout</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
