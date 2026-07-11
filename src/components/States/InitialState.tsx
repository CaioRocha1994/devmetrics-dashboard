import {
  FiBarChart2,
  FiSearch,
  FiZap,
} from "react-icons/fi"

import styles from "./States.module.css"

export function InitialState() {
  return (
    <section className={styles.initial}>
      <div className={styles.initialIcon}>
        <FiBarChart2
          aria-hidden="true"
        />
      </div>

      <h2>
        Transforme dados públicos em
        insights
      </h2>

      <p>
        Pesquise um usuário do GitHub
        para visualizar indicadores,
        linguagens, evolução dos projetos
        e repositórios em destaque.
      </p>

      <div className={styles.featureGrid}>
        <div>
          <FiSearch aria-hidden="true" />

          <strong>
            Pesquisa direta
          </strong>

          <span>
            Consulte qualquer perfil
            público.
          </span>
        </div>

        <div>
          <FiBarChart2
            aria-hidden="true"
          />

          <strong>
            Métricas visuais
          </strong>

          <span>
            Analise indicadores e
            gráficos.
          </span>
        </div>

        <div>
          <FiZap aria-hidden="true" />

          <strong>Dados reais</strong>

          <span>
            Informações obtidas pela API.
          </span>
        </div>
      </div>
    </section>
  )
}