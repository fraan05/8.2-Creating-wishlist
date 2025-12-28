function ArchiveButton({ setWishes }) {
  function handleArchive() {
    // remove all wishes
    setWishes(() => []);
  }

  return (
    <button type="button" onClick={handleArchive}>
      Archive all wishes
    </button>
  );
}

export default ArchiveButton;
