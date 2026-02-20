import { useDispatch } from "react-redux";

const useMutate = (updater) => {
  const dispatch = useDispatch();

  const mutate = (conv, title, projectId) => {
    dispatch(updater(conv, title, projectId));
  };

  return mutate;
};

export default useMutate;
