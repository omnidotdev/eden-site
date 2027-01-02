import { highlight } from "./highlight";

interface Props {
  children: string;
}

/** A block of code with its keys, values and comments colored. */
const Code = ({ children }: Props) => {
  let offset = 0;

  return (
    <pre>
      <code>
        {highlight(children).map(({ text, kind }) => {
          const key = offset;
          offset += text.length;

          return (
            <span key={key} data-token={kind}>
              {text}
            </span>
          );
        })}
      </code>
    </pre>
  );
};

export default Code;
