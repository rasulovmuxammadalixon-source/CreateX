export default function Navbar({ onLoginClick }) {
  return (
    <nav className="flex justify-between items-center p-4">
      <div className="font-bold text-xl">Createx</div>

      <button
        onClick={onLoginClick}
        className="font-semibold hover:text-red-500"
      >
        Log in
      </button>
    </nav>
  );
}
