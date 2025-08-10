function Header() {
  return (
    <div
      style={{
        backgroundColor: "#D6E6E2",
        height: "50px",
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        boxSizing: "border-box",
        fontSize: "24px",
      }}
    >
      <div style={{ display: "flex", gap: "20px" }}>
        <p>nhi@gmail.com</p>
        <p>0987652112</p>
      </div>
      <div>
        <p>Ngôn ngữ</p>
      </div>
    </div>
  );
}

export default Header;
