'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function Home() {
  const [selectedSection, setSelectedSection] = useState('overview')

  const proyecto = {
    nombre: "Configuración de Firewall Personalizado (iptables/pfSense)",
    descripcion: "Desarrollar, probar e implementar un conjunto de reglas de firewall robustas usando iptables (Linux) o pfSense para segmentar redes, controlar el tráfico de entrada/salida, mitigar amenazas y asegurar el perímetro de la red.",
    stackTecnologico: ["iptables", "pfSense", "TCP/IP", "Networking (VLANs, NAT, Subnetting)", "Wireshark/tcpdump", "Bash", "Syslog/SIEM"]
  }

  const actitudes = [
    {
      rasgo: "Metódico y Riguroso",
      descripcion: "Las reglas de firewall son secuenciales y lógicas. El equipo debe ser extremadamente ordenado y probar cada cambio de forma aislada.",
      icon: "🎯"
    },
    {
      rasgo: "Mentalidad de 'Confianza Cero' (Zero Trust)",
      descripcion: "Partir de una política de 'denegar todo por defecto' (default-deny) y solo permitir explícitamente el tráfico necesario y verificado.",
      icon: "🛡️"
    },
    {
      rasgo: "Pensamiento Analítico y de Causa-Efecto",
      descripcion: "Capacidad para predecir cómo una regla de bloqueo en la Capa 4 (puerto) podría afectar a múltiples aplicaciones dependientes.",
      icon: "🧠"
    },
    {
      rasgo: "Documentación Exhaustiva",
      descripcion: "Cada regla, objeto o alias debe tener una justificación clara de 'por qué' existe, quién la solicitó y cuándo debe revisarse.",
      icon: "📋"
    },
    {
      rasgo: "Calma bajo Presión (Respuesta a Incidentes)",
      descripcion: "Capacidad para diagnosticar rápidamente si el firewall es la causa de una interrupción del servicio y corregir reglas defectuosas sin exponer la red.",
      icon: "⚡"
    }
  ]

  const competencias = {
    "Fundamentos de Redes TCP/IP": [
      {
        habilidad: "Dominio del Modelo OSI y TCP/IP",
        descripcion: "Conocimiento profundo de las Capas 2, 3 y 4 (MAC, IP, TCP/UDP). Entender flags de TCP (SYN, ACK, FIN), puertos y protocolos."
      },
      {
        habilidad: "Subnetting, Enrutamiento y VLANs",
        descripcion: "Capacidad para diseñar y entender topologías de red, segmentar redes (ej. DMZ, Red de Invitados, Red Interna) y gestionar el flujo de tráfico."
      },
      {
        habilidad: "Análisis de Protocolos (Packet Inspection)",
        descripcion: "Uso experto de 'Wireshark' y 'tcpdump' para capturar tráfico, analizar paquetes y validar que las reglas del firewall funcionan como se espera."
      }
    ],
    "Firewall iptables (Linux)": [
      {
        habilidad: "Manejo de Tablas y Cadenas (Chains)",
        descripcion: "Conocimiento experto de las tablas (filter, nat, mangle) y las cadenas predeterminadas (INPUT, OUTPUT, FORWARD) y personalizadas."
      },
      {
        habilidad: "Stateful Inspection (conntrack)",
        descripcion: "Uso del módulo 'conntrack' para seguir el estado de las conexiones (NEW, ESTABLISHED, RELATED) y crear reglas de estado."
      },
      {
        habilidad: "Network Address Translation (NAT)",
        descripcion: "Configuración de SNAT (masquerading para salida a internet) y DNAT (port forwarding para servicios internos) usando PREROUTING y POSTROUTING."
      },
      {
        habilidad: "Scripting y Persistencia",
        descripcion: "Capacidad para escribir scripts de Bash robustos que carguen reglas de forma atómica. Uso de 'iptables-save' y 'iptables-restore'."
      }
    ],
    "Firewall pfSense (GUI)": [
      {
        habilidad: "Configuración de Interfaz Gráfica",
        descripcion: "Dominio de la interfaz web de pfSense para la creación de reglas (Rules), aliases (Aliases), y configuración de NAT."
      },
      {
        habilidad: "Gestión de Paquetes (Packages)",
        descripcion: "Instalación y configuración de paquetes clave como 'pfBlockerNG' (para geo-bloqueo y listas de amenazas) o 'Suricata' (para IDS/IPS)."
      },
      {
        habilidad: "Alta Disponibilidad (HA) y VPN",
        descripcion: "Configuración de 'CARP' para alta disponibilidad (failover) e implementación de túneles VPN seguros (OpenVPN, IPsec)."
      }
    ],
    "Seguridad Defensiva General": [
      {
        habilidad: "Logging y Monitoreo",
        descripcion: "Configurar el firewall para generar logs de tráfico (permitido y bloqueado) y enviarlos a un servidor 'syslog' o un SIEM para análisis."
      },
      {
        habilidad: "Hardening del Host",
        descripcion: "Asegurar el propio sistema del firewall (actualizaciones, acceso SSH restringido, contraseñas fuertes, gestión fuera de banda)."
      },
      {
        habilidad: "Conocimiento de Amenazas",
        descripcion: "Entender vectores de ataque comunes (DDoS, escaneo de puertos, inyecciones) para crear reglas de mitigación proactivas."
      }
    ]
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-dark-bg via-gray-900 to-dark-bg"></div>
      <div className="fixed inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 backdrop-blur-xl bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative w-12 h-12 shine-effect rounded-lg overflow-hidden">
                <Image
                  src="https://cybervaltorix.com/wp-content/uploads/2025/09/Logo-Valtorix-1.png"
                  alt="Valtorix Logo"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Valtorix
                </h1>
                <p className="text-sm text-gray-400">Firewall Security Manager</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-1">
              {['overview', 'actitud', 'competencias', 'stack'].map((section) => (
                <button
                  key={section}
                  onClick={() => setSelectedSection(section)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    selectedSection === section
                      ? 'glass-card text-cyan-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        {selectedSection === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            <div className="glass-card p-8 shine-effect">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/30">
                  <span className="text-3xl">🔥</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-4 glow-text">{proyecto.nombre}</h2>
                  <p className="text-gray-300 text-lg leading-relaxed">{proyecto.descripcion}</p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card-dark p-6 shine-effect group cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center border border-green-500/30 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">✅</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-green-400">5</p>
                    <p className="text-sm text-gray-400">Actitudes Clave</p>
                  </div>
                </div>
              </div>

              <div className="glass-card-dark p-6 shine-effect group cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center border border-blue-500/30 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">⚙️</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-blue-400">13</p>
                    <p className="text-sm text-gray-400">Competencias Técnicas</p>
                  </div>
                </div>
              </div>

              <div className="glass-card-dark p-6 shine-effect group cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">🛠️</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-purple-400">7</p>
                    <p className="text-sm text-gray-400">Tecnologías Core</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Message */}
            <div className="glass-card p-6 border-l-4 border-cyan-500">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">💡</span>
                <div>
                  <h3 className="text-lg font-semibold text-cyan-400 mb-2">Filosofía del Proyecto</h3>
                  <p className="text-gray-300">
                    La actitud es tan crítica como las competencias técnicas. Un error de configuración puede denegar servicios legítimos 
                    (false positive) o permitir un ataque (false negative). Se requiere un equipo con mentalidad de <span className="text-cyan-400 font-semibold">Zero Trust</span> y 
                    capacidad de respuesta ante incidentes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Actitud Section */}
        {selectedSection === 'actitud' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Actitudes Requeridas del Equipo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {actitudes.map((item, index) => (
                <div
                  key={index}
                  className="glass-card p-6 shine-effect group hover:scale-[1.02] transition-transform"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/30 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">{item.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-cyan-400 mb-3 glow-text">
                        {item.rasgo}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">{item.descripcion}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Competencias Section */}
        {selectedSection === 'competencias' && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Competencias Técnicas
            </h2>
            {Object.entries(competencias).map(([categoria, habilidades], catIndex) => (
              <div key={catIndex} className="glass-card p-8 shine-effect">
                <h3 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center">
                  <span className="w-2 h-8 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full mr-3"></span>
                  {categoria}
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {habilidades.map((hab, habIndex) => (
                    <div
                      key={habIndex}
                      className="glass-card-dark p-5 group hover:scale-[1.01] transition-transform"
                    >
                      <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                        {hab.habilidad}
                      </h4>
                      <p className="text-gray-400 leading-relaxed">{hab.descripcion}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Stack Tecnológico Section */}
        {selectedSection === 'stack' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Stack Tecnológico
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {proyecto.stackTecnologico.map((tech, index) => (
                <div
                  key={index}
                  className="glass-card p-6 shine-effect group hover:scale-105 transition-all cursor-pointer"
                >
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/30 group-hover:border-cyan-400 transition-colors">
                      <span className="text-2xl">🔧</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {tech}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card p-6 mt-8">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">Categorías de Tecnologías</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-card-dark p-4">
                  <h4 className="text-lg font-semibold text-white mb-2">🔒 Firewalls</h4>
                  <p className="text-gray-400">iptables, pfSense</p>
                </div>
                <div className="glass-card-dark p-4">
                  <h4 className="text-lg font-semibold text-white mb-2">🌐 Networking</h4>
                  <p className="text-gray-400">TCP/IP, VLANs, NAT, Subnetting</p>
                </div>
                <div className="glass-card-dark p-4">
                  <h4 className="text-lg font-semibold text-white mb-2">🔍 Análisis</h4>
                  <p className="text-gray-400">Wireshark, tcpdump</p>
                </div>
                <div className="glass-card-dark p-4">
                  <h4 className="text-lg font-semibold text-white mb-2">📊 Monitoreo</h4>
                  <p className="text-gray-400">Syslog, SIEM, Bash</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 backdrop-blur-xl bg-black/20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <Image
                src="https://cybervaltorix.com/wp-content/uploads/2025/09/Logo-Valtorix-1.png"
                alt="Valtorix"
                width={32}
                height={32}
                className="object-contain"
              />
              <span className="text-gray-400">© 2025 Valtorix. Firewall Security Management.</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Documentación</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Soporte</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Contacto</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}
