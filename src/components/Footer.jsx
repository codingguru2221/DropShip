export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="font-bold text-lg">DropShip</span> &copy; {new Date().getFullYear()} All rights reserved.
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-yellow-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-yellow-300 transition-colors">Terms</a>
          <a href="#" className="hover:text-yellow-300 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
