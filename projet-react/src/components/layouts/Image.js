import { data } from "../data";

function Image() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
      }}
    >
      <img style={{ borderRadius: "10px" }} src={data.image} alt={data.name} />
    </div>
  );
}

export default Image;
