import 'flag-icons/css/flag-icons.min.css';

function HeaderTopRight() {
  return (
    <div className="d-flex align-items-center gap-3">

      {/* Currency Dropdown */}
      <div className="dropdown">
        <button
          className="btn btn-sm  dropdown-toggle fw-bold"
          type="button"
          data-bs-toggle="dropdown"
        >
         <span>$</span> USD 
        </button>

        <ul className="dropdown-menu dropdown-menu-end fw-bold">
          <li><button className="dropdown-item"><span>$</span> USD </button></li>
          <li><button className="dropdown-item"><span>€</span> EUR </button></li>
          <li><button className="dropdown-item"><span>₹</span> INR </button></li>
          <li><button className="dropdown-item"><span>£</span> GBP </button></li>
          <li><button className="dropdown-item"><span>¥</span> JPY </button></li>
          <li><button className="dropdown-item"><span>A$</span> AUD </button></li>
        </ul>
      </div>

      {/* Language Dropdown */}
      <div className="dropdown">
        <button
          className="btn btn-sm  dropdown-toggle"
          type="button"
          data-bs-toggle="dropdown"
        >
           <span className="fi fi-us me-2 fw-bold"></span> ENG
        </button>

        <ul className="dropdown-menu dropdown-menu-end fw-bold">
          <li><button className="dropdown-item"> <span className="fi fi-us me-2"></span> ENG</button></li>
          <li><button className="dropdown-item"><span className="fi fi-in me-2"></span> TAM</button></li>
          <li><button className="dropdown-item"><span className="fi fi-fr me-2"></span> FRA</button></li>
          <li><button className="dropdown-item"><span className="fi fi-de me-2"></span> GER</button></li>
        </ul>
      </div>

    </div>
  );
}

export default HeaderTopRight;
