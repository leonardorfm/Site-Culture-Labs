import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { 
  Lightbulb, 
  Network, 
  Rocket, 
  Heart, 
  Search, 
  Target, 
  Users, 
  GraduationCap,
  Mail,
  Phone,
  Linkedin,
  Instagram,
  ArrowRight,
  CheckCircle,
  Quote
} from 'lucide-react'
import './App.css'

// Import das imagens
import heroIllustration from './assets/cIWsFX6knrMk.png'
import transformationIllustration from './assets/euyqBrsQ1B1V.jpg'
import collaborationIllustration from './assets/O6YhBHdoXIqM.jpg'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CL</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Culture Labs</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-purple-600 transition-colors">Home</a>
            <a href="#servicos" className="text-gray-700 hover:text-purple-600 transition-colors">Serviços</a>
            <a href="#sobre" className="text-gray-700 hover:text-purple-600 transition-colors">Sobre</a>
            <a href="#framework" className="text-gray-700 hover:text-purple-600 transition-colors">Framework</a>
            <a href="#contato" className="text-gray-700 hover:text-purple-600 transition-colors">Contato</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">
                  Consultoria em Cultura de Marca
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Culture Labs: <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Desbloqueie a Essência Autêntica</span> da Sua Marca
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Através da integração de Design Thinking, Pensamento Sistêmico e Hacking Cultural, alinhamos a promessa da sua marca com a entrega do seu time, cultivando culturas autênticas que impulsionam valor e performance.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3">
                  Inicie Sua Transformação Cultural
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="border-purple-200 text-purple-700 hover:bg-purple-50 px-8 py-3">
                  Conheça Nossa Abordagem Única
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroIllustration} 
                alt="Transformação Cultural" 
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full opacity-20 blur-xl"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-20 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos de Clientes */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-500 mb-8">Confiado por empresas inovadoras</p>
          <div className="flex justify-center items-center space-x-12 opacity-60">
            <div className="text-2xl font-bold text-gray-400">Nexa</div>
            <div className="text-2xl font-bold text-gray-400">Sicredi</div>
            <div className="text-2xl font-bold text-gray-400">Sicoob</div>
            <div className="text-2xl font-bold text-gray-400">QuintoAndar</div>
            <div className="text-2xl font-bold text-gray-400">Unilever</div>
          </div>
        </div>
      </section>

      {/* Seção Problemas */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Onde a Promessa da Marca Encontra a Realidade da Cultura?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sua estratégia não decola? Seus valores são apenas palavras na parede? Identificamos os principais desafios que impedem sua marca de brilhar de dentro para fora.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-gray-500" />
                </div>
                <CardTitle className="text-gray-800">Estratégias Brilhantes, Execução Frustrada</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center">
                  Sua visão é clara, mas a execução tropeça? A promessa do marketing não se cumpre na experiência do cliente, gerando atrito e frustração.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Network className="h-8 w-8 text-gray-500" />
                </div>
                <CardTitle className="text-gray-800">Cultura Negligenciada, Desalinhamento Profundo</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center">
                  Quando a cultura é deixada de lado, o resultado é desalinhamento interno, baixa performance e desengajamento da equipe, impactando diretamente os resultados.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-gray-500" />
                </div>
                <CardTitle className="text-gray-800">Valores Vazios, Autenticidade Comprometida</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center">
                  Seus valores organizacionais são apenas palavras na parede, sem conexão com o dia a dia? A falta de autenticidade cultural mina a credibilidade da sua marca.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Seção Solução */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700">
                  Nossa Solução
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                  Culture Labs: <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Catalisadores da Sua Transformação Cultural Autêntica</span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Na Culture Labs, atuamos como verdadeiros catalisadores culturais. Não oferecemos fórmulas prontas, mas um repertório profundo de Design Thinking, Pensamento Sistêmico e Hacking Cultural. Mergulhamos no ecossistema vivo da sua organização para desenhar intervenções ágeis e sob medida, promovendo a colaboração, o alinhamento e a inteligência coletiva.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Transformamos o discurso da cultura de marca em iniciativas, ações e resultados tangíveis, gerando valor de dentro para fora. A promessa da sua marca, finalmente, se torna uma entrega real.
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="text-gray-700">Metodologias contemporâneas e comprovadas</span>
              </div>
              <div className="flex items-center space-x-4">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="text-gray-700">Intervenções ágeis e personalizadas</span>
              </div>
              <div className="flex items-center space-x-4">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="text-gray-700">Resultados tangíveis e duradouros</span>
              </div>
            </div>
            <div className="relative">
              <img 
                src={transformationIllustration} 
                alt="Transformação Digital" 
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seção Serviços */}
      <section id="servicos" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nossas Soluções: <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Cultura como Ativo Estratégico</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cultivando o valor da sua marca de dentro para fora através de soluções integradas e personalizadas.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-purple-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-purple-800">Diagnóstico de Cultura de Marca 360°</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center">
                  Realizamos um mapeamento aprofundado da cultura organizacional e de marca, identificando arquétipos, narrativas e lacunas de autenticidade.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-purple-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-purple-800">Estratégia de Marca e Branding</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center">
                  Alinhamos sua identidade de marca à sua cultura real, construindo uma marca que ressoa de dentro para fora através do Branding Autêntico.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-purple-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-purple-800">Design Cultural e Transformação</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center">
                  Cocriamos e implementamos estratégias para redesenhar a cultura, aplicando Design Thinking e Hacking Cultural para intervenções sustentáveis.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-purple-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-purple-800">Programas de Aprendizagem e Desenvolvimento</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center">
                  Desenhamos soluções de aprendizagem sob medida, capacitando líderes e equipes a serem guardiões e promotores da cultura de marca.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Seção Metodologia */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nossa Abordagem Única: <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">A Alquimia da Cultura de Marca</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Na Culture Labs, acreditamos que a cultura é o DNA vivo da sua marca. Nossa abordagem é uma alquimia poderosa que combina metodologias contemporâneas.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full flex items-center justify-center mx-auto">
                <Lightbulb className="h-10 w-10 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Design Thinking</h3>
              <p className="text-gray-600">
                Colocamos as pessoas no centro da transformação, utilizando abordagens empáticas e iterativas para cocriar soluções inovadoras e humanas.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto">
                <Network className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Pensamento Sistêmico</h3>
              <p className="text-gray-600">
                Compreendemos sua organização como um ecossistema interconectado, identificando padrões e alavancas para mudanças holísticas e duradouras.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
                <Rocket className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Hacking Cultural</h3>
              <p className="text-gray-600">
                Implementamos mudanças ágeis e experimentais, identificando e ativando os 'códigos' culturais que impulsionam a autenticidade e a inovação.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-r from-red-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
                <Heart className="h-10 w-10 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Branding Autêntico</h3>
              <p className="text-gray-600">
                Alinhamos a identidade de marca à sua cultura real, construindo uma marca que ressoa com verdade, garantindo que sua promessa seja vivida por todos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Depoimentos */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Transformações Reais: <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">A Voz dos Nossos Parceiros</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Acreditamos que os resultados falam por si. Veja o que nossos clientes, que já embarcaram na jornada da transformação cultural com a Culture Labs, têm a dizer.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-purple-200 bg-white">
              <CardContent className="p-8">
                <Quote className="h-8 w-8 text-purple-600 mb-4" />
                <p className="text-gray-700 text-lg mb-6 italic">
                  "O processo de transformação cultural foi autêntico e colaborativo. Sentimos que a nossa essência foi compreendida e potencializada, o que engajou toda a equipe."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">MO</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Marcos Oliveira</p>
                    <p className="text-gray-600">Diretor de RH, Conecta+</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200 bg-white">
              <CardContent className="p-8">
                <Quote className="h-8 w-8 text-purple-600 mb-4" />
                <p className="text-gray-700 text-lg mb-6 italic">
                  "A Culture Labs nos ajudou a alinhar nossa cultura com a estratégia de marca de uma forma que nunca imaginamos ser possível. O impacto nos resultados foi imediato e profundo."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">AS</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Ana Silva</p>
                    <p className="text-gray-600">CEO, InovaTech</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Seção Contato */}
      <section id="contato" className="py-20 bg-gradient-to-br from-purple-600 to-blue-600">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl lg:text-4xl font-bold">
                  Vamos Construir Juntos? Conecte-se com a Culture Labs
                </h2>
                <p className="text-xl text-purple-100">
                  Pronto para desbloquear o potencial autêntico da sua marca? Preencha o formulário ou entre em contato pelos nossos canais. Nossa equipe está pronta para iniciar a sua jornada de transformação cultural.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-6 w-6 text-purple-200" />
                  <span className="text-purple-100">contato@culturelabs.com.br</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-6 w-6 text-purple-200" />
                  <span className="text-purple-100">+55 (11) 99999-9999</span>
                </div>
                <div className="flex items-center space-x-4 pt-4">
                  <Linkedin className="h-6 w-6 text-purple-200 hover:text-white cursor-pointer transition-colors" />
                  <Instagram className="h-6 w-6 text-purple-200 hover:text-white cursor-pointer transition-colors" />
                </div>
              </div>
            </div>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input 
                      placeholder="Nome" 
                      className="bg-white/20 border-white/30 text-white placeholder:text-purple-200"
                    />
                    <Input 
                      placeholder="Email" 
                      type="email"
                      className="bg-white/20 border-white/30 text-white placeholder:text-purple-200"
                    />
                  </div>
                  <Input 
                    placeholder="Empresa" 
                    className="bg-white/20 border-white/30 text-white placeholder:text-purple-200"
                  />
                  <Textarea 
                    placeholder="Como podemos ajudar sua organização?" 
                    rows={4}
                    className="bg-white/20 border-white/30 text-white placeholder:text-purple-200"
                  />
                  <Button className="w-full bg-white text-purple-600 hover:bg-purple-50 font-semibold">
                    Iniciar Conversa
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">CL</span>
                </div>
                <span className="text-xl font-bold">Culture Labs</span>
              </div>
              <p className="text-gray-400">
                Transformando organizações em terreno fértil para resultados sustentáveis e marcas autênticas.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Links Rápidos</h3>
              <div className="space-y-2">
                <a href="#home" className="block text-gray-400 hover:text-white transition-colors">Home</a>
                <a href="#servicos" className="block text-gray-400 hover:text-white transition-colors">Serviços</a>
                <a href="#sobre" className="block text-gray-400 hover:text-white transition-colors">Sobre Nós</a>
                <a href="#contato" className="block text-gray-400 hover:text-white transition-colors">Contato</a>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Contato</h3>
              <div className="space-y-2 text-gray-400">
                <p>contato@culturelabs.com.br</p>
                <p>+55 (11) 99999-9999</p>
                <div className="flex space-x-4 pt-2">
                  <Linkedin className="h-5 w-5 hover:text-white cursor-pointer transition-colors" />
                  <Instagram className="h-5 w-5 hover:text-white cursor-pointer transition-colors" />
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Culture Labs. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

