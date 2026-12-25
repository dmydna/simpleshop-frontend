import ButtonFloat from "@/components/common/ButtonFloat";
import { TintedButton } from "@/components/common/ButtonFloatCollection";
import { useUrlParams } from "@/hooks/useUrlParams";
import { useUrlState } from "@/hooks/useUrlState";
import React, { useEffect, useState } from "react";
import { InputGroup } from "react-bootstrap";

export default function SearchLight({ className }) {
  const [query, setQuery] = useState("");
  const { setSearchParams } = useUrlState();
  const { type } = useUrlParams();

  const handleFilter = () => {
    setSearchParams({ modal: "filter" });
  };

  const handleType = () => {
    setSearchParams({ modal: "type" });
  }


  const handleSearch = (search) => {
    setSearchParams((prev) => {
      let s = { query: search };
      if (prev && Object.keys(prev).length !== 0) {
        if (prev?.type) {
          s.type = search ? prev.type : null;
        }
      }
      return s;
    });
  };

  useEffect(() => {
    if (!query.trim()) {
      handleSearch(null);
      return;
    }
    if (query != "") {
      handleSearch(query);
    }
  }, [query]);

  function handleChange(e) {
    const value = e.target.value;
    setQuery(value);
  }

  return (
    <div className={`d-flex align-items-center my-2 ${className}`}>
      <InputGroup className="border rounded">
        <input
          type="text"
          placeholder={
            type ? `search by ${type}...` : "Buscar entrada..."
          }
          className="form-control border-0 no-focus"
          value={query}
          onChange={handleChange}
        />
        <span className={`p-0 m-0 border-0`}>

          <TintedButton className="fade-hover" onClick={handleType}>
            <i className="bi-gear"></i>
          </TintedButton>

          <span className="d-md-none">
            <TintedButton className="fade-hover"onClick={handleFilter}>
              <i className="bi-sliders"></i>
            </TintedButton>
          </span>

        </span>


        <TintedButton className="fade-hover">
            <i className="bi-search"></i>
        </TintedButton>

      </InputGroup>
    </div>
  );
}
