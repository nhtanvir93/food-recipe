interface Props {
  message?: string;
}

const Loading = ({ message = "Loading..." }: Props) => {
  return (
    <div className="m-4 text-center tracking-widest text-2xl text-blue-600">
      {message}
    </div>
  );
};

export default Loading;
