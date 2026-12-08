import Kontakt from "../../assets/images/Kontakt.png";
import SlideInWhenVisible from "../../components/SlideInWhenVisible";

export const Contact = () => {
  return (
    <section
      id="kontakt"
      className="
        relative min-h-screen flex items-center justify-center 
        bg-gradient-to-b from-cyan-600 to-cyan-900
        px-4 md:px-8 py-20
      "
    >
      {/* Soft Water Light Overlay */}
      <div className="absolute top-0 left-0 w-full h-48 bg-white/10 blur-3xl opacity-60 pointer-events-none"></div>

      <SlideInWhenVisible delay={0}>
        <div
          className="
            relative max-w-[95vw] sm:max-w-3xl w-full
            p-8 sm:p-12 rounded-3xl
            bg-white/20 backdrop-blur-2xl
            shadow-[0_0_50px_-5px_rgba(0,200,255,0.35)]
            ring-1 ring-white/10 border border-white/10
            transition-all duration-300
            hover:shadow-[0_0_80px_-5px_rgba(0,200,255,0.5)]
            hover:-translate-y-1
          "
        >
          <img
            src={Kontakt}
            alt="Überschrift Kontakt"
            className="h-12 sm:h-14 mb-12 mx-auto"
          />

          <p
            className="text-center text-pink-600 text-2xl sm:text-2xl font-semibold mb-6 
  bg-white/60 backdrop-blur-md border border-pink-300/30 
  py-3 px-4 rounded-2xl shadow-sm"
          >
            Ich suche eine neue berufliche Herausforderung
          </p>

          <p className="text-center text-white/90 text-lg sm:text-xl mb-12 leading-relaxed">
            Digitalisierung&nbsp;|&nbsp;Organisation&nbsp;|&nbsp;Projektarbeit
          </p>

          {/* Textabschnitt */}
          <div className="text-white/90 text-sm sm:text-base leading-relaxed space-y-6 mb-10">
            <p>
              Ich interessiere mich für vielseitige Aufgaben an der
              Schnittstelle von Organisation, Verwaltung und digitalen
              Technologien. Besonders reizt mich die Möglichkeit,
              organisatorische Abläufe aktiv mitzugestalten, Prozesse zu
              verbessern und digitale Lösungen sinnvoll in den Arbeitsalltag zu
              integrieren.
            </p>

            <div className="space-y-3">
              <p className="font-semibold text-gray-100 border-b border-white/10 pb-1">
                Was ich mitbringe:
              </p>
              <ul className="space-y-2 list-none">
                <li className="flex gap-2">
                  <span className="text-pink-100">•</span>
                  <span>
                    <strong className="text-white">
                      Organisation & Koordination:
                    </strong>{" "}
                    Mehrjährige Erfahrung in der Organisation operativer
                    Abläufe, der Veranstaltungsplanung und der Zusammenarbeit
                    mit unterschiedlichen Ansprechpartnern.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-pink-100">•</span>
                  <span>
                    <strong className="text-white">
                      Prozessverständnis & Digitalisierung
                    </strong>{" "}
                    Ich analysiere Anforderungen, erkenne Optimierungspotenziale
                    und entwickle praktikable Lösungen. Dabei verbinde ich mein
                    Verständnis für organisatorische Abläufe und digitale
                    Systeme mit Kenntnissen in der Webentwicklung sowie der
                    Umsetzung eigener KI-gestützter Projekte.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-pink-100">•</span>
                  <span>
                    <strong className="text-white">
                      Kommunikation & Schnittstellenmanagement::
                    </strong>{" "}
                    Ich verbinde unterschiedliche Perspektiven, bereite
                    Informationen verständlich auf und unterstütze eine
                    reibungslose Zusammenarbeit.
                  </span>
                </li>
              </ul>
            </div>

            <p>
              Aktuell suche ich eine neue berufliche Herausforderung in Teilzeit
              , in der ich meine organisatorischen und digitalen Kompetenzen
              einbringen, Verantwortung übernehmen und mich fachlich
              weiterentwickeln kann.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <button
              onClick={() =>
                (window.location.href =
                  "mailto:vivienwbaum@gmail.com?subject=Bewerbung%20als%20Junior%20Frontend-Entwicklerin")
              }
              className="
                w-full sm:w-auto px-8 py-3 rounded-full 
                bg-white/80 text-cyan-900 font-semibold
                shadow-lg hover:bg-white hover:shadow-xl
                transition-all duration-300
              "
            >
              Kontakt per E-Mail
            </button>

            <a
              href="https://github.com/Vivien-W"
              target="_blank"
              rel="noopener noreferrer"
              className="
                w-full sm:w-auto px-8 py-3 rounded-full text-center
                bg-white/20 text-white border border-white/20
                hover:bg-white/30 transition-all duration-300
              "
            >
              GitHub ansehen
            </a>
          </div>
        </div>
      </SlideInWhenVisible>
    </section>
  );
};
