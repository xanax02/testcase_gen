import { useCallback, useEffect, useRef, useState } from "react";
import Spinner from "../Spinner/Spinner";
import { useDebounce } from "../../../hooks/useDebounce";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import "./InfiniteScrollSearch.scss";

export default function InfiniteScrollSearch({
  count = 0,
  data = [],
  dataFetcher = () => {},
  loading = false,
  blurCleanup = () => {},
  onItemSelect = () => {},
}) {
  const [scrollLoading, setScrollLoading] = useState(false); //loader while fetching next data
  const [searchTerm, setSearchTerm] = useState(); // for handling search input state
  const [pagination, setPagination] = useState({ limit: 10 }); // Start with initial limit
  const [focused, setFocused] = useState(false); // for search input field focus state
  const [hasMore, setHasMore] = useState(true); // for api call only when hasMore is true
  const isLoadingRef = useRef(false); // ref to track if we're already loading more data
  const debouncedSearchTerm = useDebounce(searchTerm, 300); // custom hook to handle debounce

  const dropdownScrollRef = useRef(); // ref for monitoring scroll of data dropdown

  // const dispatch = useDispatch(); //for dispatching redux actions

  //triggers on focusing input field
  const handleInputFieldFocus = () => {
    setFocused(true);
    if (!data || (Array.isArray(data) && data?.length == 0)) {
      dataFetcher({ limit: pagination.limit });
    }
  };

  //tiggers on blur input field
  const handleInputFieldBlur = () => {
    setTimeout(() => {
      setFocused(false);
      setPagination((state) => ({ ...state, limit: 10 }));
      blurCleanup();
    }, 200);
  };

  //handling change in input field
  const handleInputFieldChange = (event) => {
    setSearchTerm(event?.target?.value);
  };

  //handling scroll event
  const handleScroll = useCallback(() => {
    const scrollContainer = dropdownScrollRef?.current;
    // Don't do anything if we're already loading, have no more data, or the container isn't ready
    if (!scrollContainer || loading || !hasMore || isLoadingRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
    const scrollPercent = (scrollTop + clientHeight) / scrollHeight;
    const isScrollingDown = scrollTop > 0; // Only trigger when scrolling down

    if (scrollPercent > 0.9 && isScrollingDown) {
      isLoadingRef.current = true; // Set loading flag
      setScrollLoading(true);
      // Increase the limit to fetch more data
      setPagination((prevState) => ({
        ...prevState,
        limit: prevState.limit + 10, // Increase limit by 10 (or your preferred increment)
      }));
    }
  }, [loading, hasMore]);

  //handles data items selection
  const onItemSelectHandler = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    onItemSelect(item);
  };

  //effect for handling change in debounced searchTerm, pagination to call api
  useEffect(() => {
    // Only update hasMore if we have a valid count
    if (count !== undefined && count > 0) {
      setHasMore(pagination.limit < count);
    } else if (count === 0) {
      // If count is 0, there are no more items to load
      setHasMore(false);
    } else {
      // If count is not available yet, assume we have more to load
      setHasMore(true);
    }

    dataFetcher({
      name: debouncedSearchTerm,
      limit: pagination.limit,
    });
  }, [debouncedSearchTerm, pagination, count]);

  // Reset loading states when data changes or when component unmounts
  useEffect(() => {
    setScrollLoading(false);
    isLoadingRef.current = false; // Reset loading flag when new data arrives
  }, [data]);

  // Clean up loading state on unmount
  useEffect(() => {
    return () => {
      isLoadingRef.current = false;
    };
  }, []);

  // for attaching and remomving eventHandler
  useEffect(() => {
    const scrollContainer = dropdownScrollRef?.current;
    if (!scrollContainer) return;

    if (focused) {
      scrollContainer.addEventListener("scroll", handleScroll);
    }

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll, focused]);

  return (
    <div className="infinite-scroll-container">
      <div className="tc-search-container">
        <input
          type="text"
          className="tc-search-input"
          onFocus={handleInputFieldFocus}
          onBlur={handleInputFieldBlur}
          onChange={handleInputFieldChange}
          placeholder="Search Testcases"
        />
        <div className="tc-search-suffix-icon-container">
          <FontAwesomeIcon icon={faSearch} />
        </div>
      </div>
      {focused && (
        <div ref={dropdownScrollRef} className="infinite-scroll-dropdown">
          {data?.length === 0 && loading && <Spinner />}

          {data &&
            data.length > 0 &&
            data.map((dataItem) => (
              <div
                key={dataItem.key}
                className="dropdown-item"
                onClick={(e) => onItemSelectHandler(e, dataItem.key)}
              >
                <div className="item-label">{dataItem.label}</div>
                {dataItem.description && (
                  <div
                    className="item-description"
                    title={dataItem.description}
                  >
                    {dataItem.description}
                  </div>
                )}
              </div>
            ))}

          {scrollLoading && (
            <div className="loading-indicator">
              <Spinner small={true} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
