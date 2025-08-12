import { NavbarData } from "../data/Navbar";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigate = useNavigate();

  function directToHome(){
    navigate("/")

  }


  return (
    <div className=" w-full flex justify-center mt-5 px-[10px]">
      <div className="max-w-[1130px] w-full flex  justify-between ">
        <div>
          <span className=" text-3xl cursor-pointer font-serif" onClick={directToHome}>PasteVault</span>
          <p className="font-extralight opacity-80">Store, manage, and access text snippets easily and securely online</p>
        </div>
        <div className=" flex gap-3 ">
          {NavbarData.map((link, idx) => (
            <NavLink
              key={idx}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-[#6167ca] font-semibold text-3xl"
                  : "text-gray-800 font-medium text-3xl"
              }
            >
              {link.title}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
