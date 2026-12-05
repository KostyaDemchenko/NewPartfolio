import { useId, useState } from "react";

import Checkbox from "@/src/components/Checkbox";
import TechIcon from "@/src/components/TechIcon";
import type { FilterOption } from "@/src/utils/projectFilters";

import "./style.scss";

/** Technologies used in fewer projects than this start under "show all". */
const TOP_TECH_MIN_PROJECTS = 2;

interface FilterListProps {
  typeOptions: FilterOption[];
  techOptions: FilterOption[];
  onToggleType: (type: string) => void;
  onToggleTech: (tech: string) => void;
  onClear: () => void;
  hasFilters: boolean;
  resultCount: number;
  totalCount: number;
}

const OptionList = ({
  options,
  onToggle,
  withIcons = false,
}: {
  options: FilterOption[];
  onToggle: (value: string) => void;
  withIcons?: boolean;
}) => (
  <>
    {options.map((option) => (
      <Checkbox
        key={option.value}
        label={option.label}
        icon={withIcons ? <TechIcon slug={option.value} fallback={option.icon} /> : null}
        count={option.count}
        isChecked={option.selected}
        // An option that would leave no projects is disabled instead of hidden,
        // so the list does not jump around while filtering.
        disabled={!option.selected && option.count === 0}
        onChange={() => onToggle(option.value)}
      />
    ))}
  </>
);

const TechGroup = ({
  options,
  onToggle,
}: {
  options: FilterOption[];
  onToggle: (value: string) => void;
}) => {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const listId = useId();

  const search = query.trim().toLowerCase();
  const top = options.filter((o) => o.selected || o.total >= TOP_TECH_MIN_PROJECTS);
  const hiddenCount = options.length - top.length;
  const shown = search
    ? options.filter((o) => o.label.toLowerCase().includes(search))
    : expanded
      ? options
      : top;

  return (
    <fieldset className='filter-group'>
      <legend className='filter-group-title'>
        // tech <span className='filter-group-total'>{options.length}</span>
      </legend>

      <label className='filter-search'>
        <i className='ri-search-line' aria-hidden='true' />
        <input
          type='search'
          value={query}
          placeholder='find tech'
          aria-label='Find a technology'
          aria-controls={listId}
          autoComplete='off'
          spellCheck={false}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("");
          }}
        />
      </label>

      <div className='filter-options' id={listId}>
        <OptionList options={shown} onToggle={onToggle} withIcons />
        {shown.length === 0 && <p className='filter-empty'>// nothing found</p>}
      </div>

      {!search && hiddenCount > 0 && (
        <button
          type='button'
          className='filter-more'
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((value) => !value)}
        >
          <i className={expanded ? "ri-subtract-line" : "ri-add-line"} aria-hidden='true' />
          {expanded ? "_show-less" : `_show-all (${hiddenCount} more)`}
        </button>
      )}
    </fieldset>
  );
};

const FilterList: React.FC<FilterListProps> = ({
  typeOptions,
  techOptions,
  onToggleType,
  onToggleTech,
  onClear,
  hasFilters,
  resultCount,
  totalCount,
}) => {
  const active = [
    ...typeOptions.filter((o) => o.selected).map((o) => ({ ...o, toggle: onToggleType })),
    ...techOptions.filter((o) => o.selected).map((o) => ({ ...o, toggle: onToggleTech })),
  ];

  return (
    <div className='filter-list'>
      <div className='filter-summary' aria-live='polite'>
        <p>
          <span className='filter-count'>{resultCount}</span>
          <span className='grey'> / {totalCount} projects</span>
        </p>
        {hasFilters && (
          <button type='button' className='filter-clear' onClick={onClear}>
            <i className='ri-close-line' aria-hidden='true'></i>
            clear
          </button>
        )}
      </div>

      {active.length > 0 && (
        <ul className='filter-chips' aria-label='Active filters'>
          {active.map((option) => (
            <li key={option.value}>
              <button
                type='button'
                className='filter-chip'
                onClick={() => option.toggle(option.value)}
                aria-label={`Remove filter ${option.label}`}
              >
                {option.label}
                <i className='ri-close-line' aria-hidden='true' />
              </button>
            </li>
          ))}
        </ul>
      )}

      {typeOptions.length > 1 && (
        <fieldset className='filter-group'>
          <legend className='filter-group-title'>// type</legend>
          <div className='filter-options'>
            <OptionList options={typeOptions} onToggle={onToggleType} />
          </div>
        </fieldset>
      )}
      <TechGroup options={techOptions} onToggle={onToggleTech} />
    </div>
  );
};

export default FilterList;
