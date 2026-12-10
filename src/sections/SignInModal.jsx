import React, { useState, useEffect } from "react";
import { X, Eye, EyeOff } from "lucide-react";

const SignInModal = ({ isOpen, onClose }) => {
  const [showPassword, setShowPassword] = useState(false);

  // Блокировка прокрутки фона при открытом модальном окне
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => (document.body.style.overflow = "unset");
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Данные отправлены");
  };

  

  const handleSignUpClick = () => {
    console.log("Переход на регистрацию...");
    // Здесь можно вызвать функцию для смены модалки
  };

  const handleForgotPassword = () => {
    console.log("Восстановление пароля...");
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
      onClick={onClose} // Закрытие при клике на оверлей
    >
      {/* Модальное окно */}
      <div 
        className="relative w-full max-w-md bg-white rounded-lg p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()} // Чтобы клик внутри не закрывал окно
      >
        {/* Кнопка закрытия */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-900 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Заголовок */}
        <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">Sign in</h2>
        <p className="text-center text-gray-500 text-sm mb-6">
          Sign in to your account using email and password provided during registration.
        </p>

        {/* Форма */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Поле Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              required
              placeholder="Your working email"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>

          {/* Поле Пароль */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-red-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Дополнительные опции */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer text-gray-600">
              <input type="checkbox" className="accent-red-500" />
              Keep me signed in
            </label>
            <button 
              type="button"
              onClick={handleForgotPassword}
              className="text-red-500 hover:underline font-medium"
            >
              Forgot password?
            </button>
          </div>

          {/* Кнопка входа */}
          <button
            type="submit"
            className="w-full bg-red-500 text-white py-2 rounded font-semibold hover:bg-red-600 transition-all active:scale-[0.98]"
          >
            Sign in
          </button>
        </form>

        {/* Ссылка на регистрацию */}
        <p className="text-center text-sm mt-6 text-gray-600">
          Don’t have an account?
          <button 
            type="button"
            onClick={handleSignUpClick}
            className="text-red-500 font-bold hover:underline ml-1"
          >
            Sign up
          </button>
        </p>

        {/* Разделитель */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Or sign in with</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Соцсети */}
        <div className="flex justify-center gap-6 text-gray-400">
          <a href="#facebook" className="hover:text-blue-600 transition-colors">
            <i className="fa-brands fa-facebook-f text-xl" />
          </a>
          <a href="#google" className="hover:text-red-500 transition-colors">
            <i className="fa-brands fa-google text-xl" />
          </a>
          <a href="#twitter" className="hover:text-blue-400 transition-colors">
            <i className="fa-brands fa-twitter text-xl" />
          </a>
          <a href="#linkedin" className="hover:text-blue-700 transition-colors">
            <i className="fa-brands fa-linkedin-in text-xl" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default SignInModal;