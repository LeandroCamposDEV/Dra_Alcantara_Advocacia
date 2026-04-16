import React, { useState } from 'react';
import { Menu, X, ChevronDown, BookOpen, Shield, Phone, Mail, MapPin, ArrowRight, Scale } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const faqs = [
    {
      question: "Quanto tempo leva um processo de divórcio?",
      answer: "Depende da modalidade. Um divórcio consensual (onde ambas as partes concordam) pode ser resolvido em poucas semanas, inclusive extrajudicialmente em cartório. Já um divórcio litigioso pode levar de meses a alguns anos, dependendo da complexidade patrimonial e das questões envolvendo filhos. Na sua primeira consulta, analisamos seu caso e traçamos o caminho mais rápido e seguro."
    },
    {
      question: "Posso perder a guarda dos meus filhos no divórcio?",
      answer: "A guarda compartilhada é a regra no Brasil, e a prioridade da Justiça é sempre o bem-estar da criança. A perda da guarda só ocorre em situações extremas e comprovadas de negligência ou risco. Nosso trabalho é garantir que seus direitos como mãe ou pai sejam preservados integralmente, sempre com foco no melhor interesse dos seus filhos."
    },
    {
      question: "O INSS negou meu benefício. Ainda tenho alguma chance?",
      answer: "Sim, e essa é uma das situações mais comuns que atendemos. Muitas negativas do INSS acontecem por falhas administrativas, documentação incompleta ou interpretações equivocadas da lei. Em grande parte dos casos, conseguimos reverter a decisão na esfera administrativa ou judicial. Quanto antes você buscar orientação especializada, maiores são suas chances."
    },
    {
      question: "Preciso pagar algo para a primeira consulta?",
      answer: "A consulta inicial é o momento de entendermos a fundo a sua situação e apresentarmos as melhores estratégias para o seu caso. Entre em contato pelo WhatsApp para saber as condições, valores e modalidades de atendimento. Nosso compromisso é com a total transparência desde o primeiro contato — sem surpresas."
    }
  ];

  /* Variants para as animações de scroll */
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };
  
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-brand-light flex flex-col font-sans">
      
      {/* Navbar */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24 lg:h-28">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="flex items-center space-x-3 md:space-x-4 group">
                <img src="/logo.png" alt="Alcântara Logo" className="h-12 w-12 md:h-16 md:w-16 object-contain group-hover:scale-105 transition-transform duration-300" />
                <span className="font-serif text-2xl md:text-3xl font-bold text-brand-navy tracking-tight">
                  Alcântara <span className="text-brand-gold font-normal italic">Advocacia</span>
                </span>
              </a>
            </div>
            
            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#areas" className="text-sm font-medium text-slate-600 hover:text-brand-gold transition-colors">Áreas de Atuação</a>
              <a href="#sobre" className="text-sm font-medium text-slate-600 hover:text-brand-gold transition-colors">Sobre</a>
              <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-brand-gold transition-colors">FAQ</a>
              <a href="#contato" className="bg-brand-navy text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-opacity-90 hover:shadow-lg hover:-translate-y-0.5 transition-all font-sans">
                Fale Conosco
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-brand-navy focus:outline-none">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-4 space-y-1">
                <a href="#areas" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-brand-navy hover:bg-gray-50">Áreas de Atuação</a>
                <a href="#sobre" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-brand-navy hover:bg-gray-50">Sobre</a>
                <a href="#faq" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-brand-navy hover:bg-gray-50">FAQ</a>
                <a href="#contato" onClick={toggleMenu} className="block px-3 py-2 mt-4 text-base font-medium text-center text-white bg-brand-navy rounded-sm shadow-md">Fale Conosco</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        
        {/* Hero Section */}
        <section className="relative bg-brand-navy overflow-hidden">
          {/* Subtle Background Pattern/Gradient */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-gold via-brand-navy to-brand-navy"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-16 pb-20 md:pt-24 md:pb-32">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="text-white max-w-xl"
              >
                <motion.div variants={fadeInUp} className="inline-block px-3 py-1 mb-6 border border-brand-gold/30 rounded-full text-brand-gold text-xs font-semibold tracking-wider uppercase">
                  Direito de Família &bull; Direito Previdenciário
                </motion.div>
                <motion.h1 variants={fadeInUp} className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
                  Seu problema tem solução. Sua paz de espírito começa com a <span className="text-brand-gold">orientação certa</span>.
                </motion.h1>
                <motion.p variants={fadeInUp} className="text-slate-300 text-lg md:text-xl mb-10 font-light leading-relaxed">
                  Advocacia especializada, humanizada e sem enrolação. A Dra. Helena Alcântara e sua equipe atuam com rigor técnico e sensibilidade para proteger o que é mais importante: a sua família e o seu futuro financeiro.
                </motion.p>
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                  <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="bg-brand-gold text-white px-6 py-4 md:px-8 md:py-4 rounded-sm font-medium hover:bg-opacity-90 transition-all flex justify-center items-center group shadow-lg shadow-brand-gold/20 hover:shadow-brand-gold/40 text-center">
                    <span>Falar com Especialista Agora</span>
                    <ArrowRight size={18} className="ml-2 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href="#areas" className="border border-white/20 text-white px-6 py-4 md:px-8 md:py-4 rounded-sm font-medium hover:bg-white/10 transition-all flex justify-center items-center text-center">
                    <span>Conheça nossas especialidades</span>
                  </a>
                </motion.div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative mt-10 md:mt-0 flex justify-center"
              >
                {/* Image Placeholder */}
                <div className="relative w-full max-w-md aspect-[4/5] rounded-tl-[80px] rounded-br-[80px] overflow-hidden border-4 border-white/10 shadow-2xl group">
                  <img 
                    src="/helena_alcantara_portrait.png" 
                    alt="Dra. Helena Alcântara" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-navy/90 to-transparent p-6 pt-20 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="font-serif font-bold text-xl">Dra. Helena Alcântara</p>
                    <p className="text-brand-gold text-sm font-medium tracking-wide">OAB/SP 123.456</p>
                  </div>
                </div>
                
                {/* Decorative element */}
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="hidden md:block absolute -bottom-6 -left-6 w-24 h-24 bg-brand-gold rounded-full -z-10"
                ></motion.div>
                <div className="hidden md:block absolute -top-6 -right-6 w-32 h-32 border-2 border-brand-gold/30 rounded-full -z-10"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Áreas de Atuação */}
        <section id="areas" className="py-20 md:py-32 bg-brand-light relative overflow-hidden">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" style={{ zIndex: 1 }}>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-brand-gold font-semibold tracking-wider text-sm uppercase mb-3">Como podemos ajudar</h2>
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-brand-navy">Áreas de Atuação</h3>
              <div className="w-16 h-1 bg-brand-gold mx-auto mt-6 mb-6"></div>
              <p className="text-slate-600 text-lg">
                Atuação especializada nas áreas que mais exigem atenção, estratégia e, acima de tudo, respeito pela sua história.
              </p>
            </motion.div>

            <div className="relative max-w-5xl mx-auto">
              {/* Balança decorativa — mais acima e alinhada bem à direita do grid */}
              <motion.img
                src="/balanca_simples.png"
                alt=""
                aria-hidden="true"
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 0.12 }}
                transition={{ duration: 1.8, ease: "easeOut", delay: 0.2 }}
                className="absolute -top-[10%] md:-top-[20%] lg:-top-[150px] -right-[30%] md:-right-[45%] lg:-right-[600px] w-[600px] md:w-[700px] lg:w-[800px] max-w-none pointer-events-none select-none"
                style={{ zIndex: 0 }}
              />

              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="grid md:grid-cols-2 gap-8 relative"
                style={{ zIndex: 1 }}
              >
              {/* Card 1 */}
              <motion.div variants={fadeInUp} className="bg-white p-10 rounded-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-16 h-16 bg-brand-navy/5 text-brand-navy rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-navy group-hover:text-brand-gold transition-colors duration-500">
                  <Shield size={32} />
                </div>
                <h4 className="font-serif text-2xl font-bold text-brand-navy mb-4">Direito de Família</h4>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Sabemos que por trás de cada processo existe uma família buscando recomeçar. Atuamos com discrição, agilidade e firmeza para proteger seu patrimônio, garantir seus direitos e conduzir cada etapa com o acolhimento que este momento exige.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Divórcio e Separação', 'Pensão Alimentícia', 'Guarda de Menores', 'Inventário e Partilha'].map((item, i) => (
                    <li key={i} className="flex items-center text-slate-700 font-medium">
                      <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#contato" className="inline-flex items-center text-brand-navy font-bold hover:text-brand-gold transition-colors group/link">
                  Saiba mais <ArrowRight size={16} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </motion.div>

              {/* Card 2 */}
              <motion.div variants={fadeInUp} className="bg-white p-10 rounded-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-16 h-16 bg-brand-navy/5 text-brand-navy rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-navy group-hover:text-brand-gold transition-colors duration-500">
                  <BookOpen size={32} />
                </div>
                <h4 className="font-serif text-2xl font-bold text-brand-navy mb-4">Direito Previdenciário</h4>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Você trabalhou a vida inteira — merece ter seus direitos respeitados. Enfrentamos a burocracia do INSS por você, lutando para conquistar ou revisar seu benefício com estratégia jurídica sólida e acompanhamento transparente em cada etapa.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Aposentadorias (todas as modalidades)', 'BPC/LOAS e Auxílio-Doença', 'Pensão por Morte', 'Revisões de Benefícios'].map((item, i) => (
                    <li key={i} className="flex items-center text-slate-700 font-medium">
                      <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#contato" className="inline-flex items-center text-brand-navy font-bold hover:text-brand-gold transition-colors group/link">
                  Saiba mais <ArrowRight size={16} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </motion.div>
            </div>
          </div>
        </section>

        {/* Sobre a Advogada */}
        <section id="sobre" className="py-20 md:py-32 bg-white border-t border-b border-gray-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="order-2 md:order-1 relative group"
              >
                <div className="overflow-hidden rounded-tr-[120px] rounded-bl-[120px] rounded-tl-xl rounded-br-xl shadow-2xl">
                  <img 
                    src="/helena_office.png" 
                    alt="Escritório Alcântara" 
                    className="w-full object-cover min-h-[500px] aspect-[4/5] transform group-hover:scale-105 transition-transform duration-1000"
                    loading="lazy"
                  />
                </div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="absolute -bottom-8 -right-8 bg-brand-navy p-8 rounded-sm shadow-xl hidden md:block"
                >
                  <p className="text-4xl font-serif text-brand-gold font-bold mb-1">15+</p>
                  <p className="text-white text-sm font-medium tracking-wide">Anos de Experiência</p>
                </motion.div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="order-1 md:order-2"
              >
                <h2 className="text-brand-gold font-semibold tracking-wider text-sm uppercase mb-3">Quem está ao seu lado</h2>
                <h3 className="font-serif text-3xl md:text-4xl font-bold text-brand-navy mb-6">Conheça a Dra. Helena Alcântara</h3>
                
                <div className="space-y-4 text-slate-600 leading-relaxed text-lg mb-8">
                  <p>
                    Com mais de <strong className="text-brand-navy">15 anos de atuação</strong> exclusiva em Direito de Família e Previdenciário, a Dra. Helena Alcântara construiu sua carreira sobre um pilar inegociável: <strong className="text-brand-navy">tratar cada cliente como único</strong>.
                  </p>
                  <p>
                    Formada pela Universidade de São Paulo e pós-graduada em Direito Civil e Processual Civil, Helena entende que quem procura um advogado raramente está vivendo um momento fácil. Por isso, seu atendimento combina rigor técnico com escuta genuína — porque antes de abrir um processo, é preciso entender a pessoa por trás dele.
                  </p>
                  <p>
                    À frente do escritório <strong className="text-brand-navy">Alcântara Advocacia e Consultoria Jurídica</strong>, ela lidera uma equipe comprometida com resultados concretos, prazos respeitados e comunicação clara. Aqui, você nunca fica sem resposta.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                  <div>
                    <h5 className="font-serif font-bold text-brand-navy text-xl mb-2">Ética</h5>
                    <p className="text-slate-500 text-sm">Transparência total em honorários, prazos e expectativas reais para o seu caso.</p>
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-brand-navy text-xl mb-2">Resultado</h5>
                    <p className="text-slate-500 text-sm">Estratégia jurídica agressiva na medida certa, sempre dentro da lei.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 md:py-32 bg-brand-light">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-brand-gold font-semibold tracking-wider text-sm uppercase mb-3">Tire suas dúvidas</h2>
              <h3 className="font-serif text-3xl font-bold text-brand-navy">Perguntas que nossos clientes sempre fazem</h3>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-4"
            >
              {faqs.map((faq, index) => (
                <motion.div 
                  key={index}
                  variants={fadeInUp} 
                  className="bg-white border text-left border-gray-200 rounded-sm overflow-hidden transition-all duration-300"
                >
                  <button 
                    className="w-full px-6 py-5 focus:outline-none flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span className="font-medium text-brand-navy text-lg pr-8 text-left hover:text-brand-gold transition-colors">{faq.question}</span>
                    <ChevronDown className={`text-brand-gold transform transition-transform duration-300 flex-shrink-0 ${openFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 border-t border-gray-100 overflow-hidden"
                      >
                        <p className="text-slate-600 py-5">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-12 text-center text-slate-600"
            >
              Sua dúvida não está aqui? <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="text-brand-navy font-bold underline decoration-brand-gold decoration-2 underline-offset-4 hover:text-brand-gold transition-colors">Fale diretamente com nossa equipe pelo WhatsApp</a>.
            </motion.div>
          </div>
        </section>

        {/* CTA / Contato */}
        <section id="contato" className="py-24 bg-brand-navy text-white text-center px-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-brand-gold via-brand-navy to-brand-navy"></div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto relative z-10"
          >
             <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Não deixe a incerteza decidir pelo seu futuro.</h2>
             <p className="text-slate-300 text-lg md:text-xl mb-12 font-light">O primeiro passo para resolver qualquer situação jurídica é buscar orientação de quem entende. Fale agora com a equipe da Dra. Helena — sem compromisso e com total sigilo.</p>
             <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-brand-gold text-white px-10 py-5 rounded-sm font-bold text-lg hover:bg-white hover:text-brand-navy transition-all hover:-translate-y-1 shadow-xl hover:shadow-2xl shadow-brand-gold/20">
               Quero Falar com a Dra. Helena Agora
             </a>
          </motion.div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 lg:gap-24 mb-12 border-b border-slate-800 pb-12">
            
            {/* Branding */}
            <div>
              <a href="#" className="flex items-center space-x-3 mb-6 group">
                <Scale className="w-10 h-10 text-brand-gold flex-shrink-0 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                <span className="font-serif text-2xl font-bold text-white tracking-tight">
                  Alcântara <span className="text-brand-gold font-normal italic">Advocacia</span>
                </span>
              </a>
              <p className="text-sm leading-relaxed mb-6">
                Onde a lei encontra a empatia. Assessoria jurídica completa em Direito de Família e Previdenciário para quem busca segurança, agilidade e respeito.
              </p>
              <div className="flex items-center space-x-4">
                 <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300 cursor-pointer">In</div>
                 <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300 cursor-pointer">Ig</div>
              </div>
            </div>

            {/* Links Rápidos */}
            <div>
              <h4 className="text-white font-serif font-bold text-lg mb-6">Links Rápidos</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#areas" className="hover:text-brand-gold transition-colors block transform hover:translate-x-1 duration-300">Áreas de Atuação</a></li>
                <li><a href="#sobre" className="hover:text-brand-gold transition-colors block transform hover:translate-x-1 duration-300">Sobre o Escritório</a></li>
                <li><a href="#faq" className="hover:text-brand-gold transition-colors block transform hover:translate-x-1 duration-300">Perguntas Frequentes</a></li>
                <li><a href="#contato" className="hover:text-brand-gold transition-colors block transform hover:translate-x-1 duration-300">Política de Privacidade</a></li>
              </ul>
            </div>

            {/* Contato Informações */}
            <div>
              <h4 className="text-white font-serif font-bold text-lg mb-6">Contato</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start group">
                  <MapPin size={18} className="text-brand-gold mr-3 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="group-hover:text-white transition-colors">Av. Paulista, 1000 - Conj. 123<br/>Bela Vista - São Paulo/SP</span>
                </li>
                <li className="flex items-center group">
                  <Phone size={18} className="text-brand-gold mr-3 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="group-hover:text-white transition-colors">(11) 99999-9999</span>
                </li>
                <li className="flex items-center group">
                  <Mail size={18} className="text-brand-gold mr-3 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="group-hover:text-white transition-colors">contato@alcantaraadvocacia.com.br</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="text-center mb-4">
            <p className="text-sm font-serif italic text-slate-500">"Justiça não é apenas um conceito — é o compromisso que renovamos a cada cliente que confia em nós."</p>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-xs">
            <p>&copy; {new Date().getFullYear()} Alcântara Advocacia e Consultoria Jurídica. Todos os direitos reservados.</p>
            <p className="mt-2 md:mt-0 opacity-50 hover:opacity-100 transition-opacity">OAB/SP 123.456</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
