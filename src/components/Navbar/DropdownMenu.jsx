const DropdownMenu = ({ item, onClose, onMouseEnter, onMouseLeave }) => {
  const isSingle = item.single;

  return (
    <div
      className={`absolute top-full left-0 mt-1 bg-white rounded-2xl shadow-lg border border-gray-100 z-50 overflow-hidden ${
        isSingle ? "min-w-[200px]" : "min-w-[600px]"
      }`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {isSingle ? (
        <ul className="p-3">
          {item.columns[0].items.map((navItem) => (
            <li key={navItem.href}>
              <a
                href={navItem.href}
                target={navItem.external ? "_blank" : "_self"}
                rel={navItem.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#0f1623] rounded-lg hover:bg-gray-50 transition-colors"
                onClick={onClose}
              >
                {navItem.label}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex p-4 gap-2">
          {item.columns.map((col, colIdx) => (
            <div key={colIdx} className="flex-1 bg-gray-50 rounded-xl p-4 min-w-[160px]">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-200">
                <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                  {col.title}
                </span>
              </div>
              <ul className="space-y-0.5">
                {col.items.map((navItem, idx) => (
                  <li key={idx}>
                    <a
                      href={navItem.href}
                      className={`block px-2 py-1.5 text-sm rounded-lg hover:bg-white transition-all text-[#0f1623] ${
                        navItem.indent ? "pl-5 text-gray-500 font-normal" : "font-medium"
                      }`}
                      onClick={onClose}
                    >
                      {navItem.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DropdownMenu;