import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";
import EmptyState from "./EmptyState";

// Shows exactly one of: loading, error, empty (no data at all) or the content.
// An empty list is NOT an error: the request worked, there is just nothing to show.
function DataState({
  loading,
  error,
  onRetry,
  isEmpty,
  loadingCount = 3,
  loadingLabel = "Loading...",
  errorTitle = "We couldn't load this content",
  empty,
  children,
}) {
  if (loading) {
    return <LoadingState count={loadingCount} label={loadingLabel} />;
  }

  if (error) {
    return (
      <ErrorState
        title={errorTitle}
        message="We couldn't reach the server. Please check that it is running and try again."
        detail={error}
        onRetry={onRetry}
      />
    );
  }

  if (isEmpty) {
    return <EmptyState {...empty} />;
  }

  return children;
}

export default DataState;
