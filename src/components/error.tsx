interface Props {
  errorMsg: string;
}

const Error = ({ errorMsg }: Props) => {
  return <div className="error__msg">{errorMsg}</div>;
};

export default Error;
