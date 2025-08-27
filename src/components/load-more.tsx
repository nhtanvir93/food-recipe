interface Props {
  title?: string;
  show: boolean;
  load: () => void;
}

const LoadMore = ({ title = "Load More", show, load }: Props) => {
  return (
    <>
      {show && (
        <div className="w-full m-4">
          <button
            onClick={() => load()}
            type="button"
            className="mx-auto block tracking-widest bg-blue-600 px-6 py-2 text-white rounded-2xl border border-blue-600 hover:bg-white hover:text-blue-600 font-bold cursor-pointer"
          >
            {title}
          </button>
        </div>
      )}
    </>
  );
};

export default LoadMore;
