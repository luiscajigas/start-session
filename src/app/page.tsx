"use client";

import { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const [currentView, setCurrentView] = useState('selection'); // 'selection', 'login', 'register'
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular carga
    setTimeout(() => {
      if (currentView === 'login') {
        console.log('Iniciando sesión:', { email: formData.email, password: formData.password });
      } else if (currentView === 'register') {
        console.log('Creando cuenta:', formData);
      }
      setIsLoading(false);
    }, 2000);
  };

  const handleViewChange = (newView: 'selection' | 'login' | 'register') => {
    setCurrentView(newView);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  // Vista de selección inicial
  if (currentView === 'selection') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Efectos de fondo animados */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-spin" style={{animationDuration: '20s'}}></div>
        
        {/* Partículas flotantes */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>

        <div className={`relative z-10 max-w-md w-full transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Logo/Título */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl mb-6 shadow-2xl transform hover:scale-110 transition-all duration-300 hover:rotate-3">
              <Sparkles className="w-10 h-10 text-white animate-pulse" />
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent animate-slide-up">
              Bienvenido
            </h1>
            <p className="text-purple-200 text-xl animate-slide-up animation-delay-300">
              Accede a tu cuenta o crea una nueva
            </p>
          </div>

          {/* Opciones de selección */}
          <div className="space-y-6">
            <div className="animate-slide-up animation-delay-500">
              <button
                onClick={() => handleViewChange('login')}
                className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-white hover:bg-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:-translate-y-2 group relative overflow-hidden"
              >
                {/* Efecto de brillo */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                <div className="flex items-center justify-between relative z-10">
                  <div className="text-left">
                    <h3 className="text-2xl font-semibold mb-2 group-hover:text-purple-200 transition-colors duration-300">
                      Iniciar Sesión
                    </h3>
                    <p className="text-purple-200 text-base">Ya tengo una cuenta</p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                </div>
              </button>
            </div>

            <div className="animate-slide-up animation-delay-700">
              <button
                onClick={() => handleViewChange('register')}
                className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-white hover:bg-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:-translate-y-2 group relative overflow-hidden"
              >
                {/* Efecto de brillo */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                <div className="flex items-center justify-between relative z-10">
                  <div className="text-left">
                    <h3 className="text-2xl font-semibold mb-2 group-hover:text-pink-200 transition-colors duration-300">
                      Crear Cuenta
                    </h3>
                    <p className="text-purple-200 text-base">Soy nuevo aquí</p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                    <User className="w-8 h-8 text-white" />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Estilos de animación */}
        <style jsx>{`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slide-up {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.8s ease-out;
          }
          .animate-slide-up {
            animation: slide-up 0.8s ease-out;
          }
          .animation-delay-300 {
            animation-delay: 0.3s;
            opacity: 0;
            animation-fill-mode: forwards;
          }
          .animation-delay-500 {
            animation-delay: 0.5s;
            opacity: 0;
            animation-fill-mode: forwards;
          }
          .animation-delay-700 {
            animation-delay: 0.7s;
            opacity: 0;
            animation-fill-mode: forwards;
          }
          .animation-delay-1000 {
            animation-delay: 1s;
          }
        `}</style>
      </div>
    );
  }

  // Vista de formularios (login/register)
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Efectos de fondo animados */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      <div className="absolute top-1/3 right-1/3 w-60 h-60 bg-indigo-500/15 rounded-full blur-2xl animate-bounce" style={{animationDuration: '3s'}}></div>

      {/* Partículas flotantes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random()}s`
            }}
          ></div>
        ))}
      </div>

      <div className={`relative z-10 max-w-md w-full transition-all duration-800 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
        {/* Botón de regreso */}
        <button
          onClick={() => handleViewChange('selection')}
          className="mb-8 flex items-center text-white/70 hover:text-white transition-all duration-300 group hover:scale-105 animate-slide-down"
        >
          <ArrowLeft className="w-6 h-6 mr-3 group-hover:-translate-x-2 transition-transform duration-300" />
          <span className="text-lg">Regresar</span>
        </button>

        {/* Formulario */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl animate-scale-up relative overflow-hidden">
          {/* Efecto de brillo en el formulario */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer"></div>
          
          <div className="text-center mb-8 animate-fade-in">
            <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              {currentView === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
            </h2>
            <p className="text-purple-200 text-lg">
              {currentView === 'login' 
                ? 'Ingresa tus credenciales para acceder' 
                : 'Completa los datos para crear tu cuenta'
              }
            </p>
          </div>

          <div className="space-y-6">
            {currentView === 'register' && (
              <div className="relative animate-slide-up animation-delay-300">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300 w-6 h-6 transition-colors duration-300" />
                <input
                  type="text"
                  name="name"
                  placeholder="Nombre completo"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-white/10 border border-white/20 rounded-2xl pl-14 pr-4 py-5 text-white text-lg placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300 focus:scale-105 hover:bg-white/15"
                  required
                />
              </div>
            )}

            <div className="relative animate-slide-up animation-delay-400">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300 w-6 h-6 transition-colors duration-300" />
              <input
                type="email"
                name="email"
                placeholder="Correo electrónico"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-white/10 border border-white/20 rounded-2xl pl-14 pr-4 py-5 text-white text-lg placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300 focus:scale-105 hover:bg-white/15"
                required
              />
            </div>

            <div className="relative animate-slide-up animation-delay-500">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300 w-6 h-6 transition-colors duration-300" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Contraseña"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full bg-white/10 border border-white/20 rounded-2xl pl-14 pr-16 py-5 text-white text-lg placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300 focus:scale-105 hover:bg-white/15"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-purple-300 hover:text-white transition-all duration-300 hover:scale-110"
              >
                {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
              </button>
            </div>

            {currentView === 'register' && (
              <div className="relative animate-slide-up animation-delay-600">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300 w-6 h-6 transition-colors duration-300" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirmar contraseña"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full bg-white/10 border border-white/20 rounded-2xl pl-14 pr-4 py-5 text-white text-lg placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300 focus:scale-105 hover:bg-white/15"
                  required
                />
              </div>
            )}

            {currentView === 'login' && (
              <div className="flex justify-end animate-slide-up animation-delay-600">
                <button
                  type="button"
                  className="text-purple-300 hover:text-white text-base transition-all duration-300 hover:underline hover:scale-105"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg py-5 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed animate-slide-up animation-delay-700 relative overflow-hidden group"
            >
              {isLoading && (
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 animate-pulse"></div>
              )}
              <span className="relative z-10 flex items-center justify-center">
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                    Procesando...
                  </>
                ) : (
                  <>
                    {currentView === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
                    <Sparkles className="w-6 h-6 ml-2 group-hover:animate-pulse" />
                  </>
                )}
              </span>
            </button>
          </div>

          <div className="mt-8 text-center animate-fade-in animation-delay-800">
            <p className="text-purple-200 text-base">
              {currentView === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
              <button
                onClick={() => handleViewChange(currentView === 'login' ? 'register' : 'login')}
                className="text-white font-bold text-base ml-2 hover:underline transition-all duration-300 hover:scale-105 hover:text-purple-200"
              >
                {currentView === 'login' ? 'Crear una' : 'Inicia sesión'}
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Estilos de animación extendidos */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-fade-in { animation: fade-in 0.8s ease-out; }
        .animate-slide-up { animation: slide-up 0.8s ease-out; }
        .animate-slide-down { animation: slide-down 0.6s ease-out; }
        .animate-scale-up { animation: scale-up 0.8s ease-out; }
        .animate-shimmer { animation: shimmer 3s ease-in-out infinite; }
        .animation-delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .animation-delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .animation-delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .animation-delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .animation-delay-700 {
          animation-delay: 0.7s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .animation-delay-800 {
          animation-delay: 0.8s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}