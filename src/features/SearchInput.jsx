const SearchInput = ({
    value,
    onChange,
    placeholder = "Search for a country…",
  }) => {
    return (
        <div className={`relative w-full max-w-md`}>
<input
  type="search"
  value={value}
  onChange={(e) => onChange(e.target.value)}
  placeholder={placeholder}
  className={`
    w-full pl-11 pr-4 py-3               
    bg-[var(--color-secondary)]          
    focus:outline-none                   
    placeholder:text-(--input-text)
    drop-shadow-(--shadow-soft)
    py-4.5
    rounded-md
    w-full                     
    max-w-[480px]
  `}
/>
    
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-(--input-text)">
          <svg className="fill-(--search-color)" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12.5 11H11.7L11.4 10.7C12.4 9.6 13 8.1 13 6.5C13 2.9 10.1 0 6.5 0C2.9 0 0 2.9 0 6.5C0 10.1 2.9 13 6.5 13C8.1 13 9.6 12.4 10.7 11.4L11 11.7V12.5L16 17.5L17.5 16L12.5 11ZM6.5 11C4 11 2 9 2 6.5C2 4 4 2 6.5 2C9 2 11 4 11 6.5C11 9 9 11 6.5 11Z" />
</svg>
          </div>
        </div>
      );
}

export default SearchInput;