import {
  Check,
  KeyRound,
  PencilRuler,
  SquareArrowOutUpRight,
} from 'lucide-preact'
import { Button } from './components/button/button.component'
import { Field, FieldLabel } from './components/field/field.component'
import { InputText } from './components/input/input-text/input-text.component'
import { Link } from './components/link/link.component'
function App() {
  return (
    <div class="flex h-dvh" data-slot="layout">
      <div
        class={`
          flex
          flex-1
          flex-col
          justify-between
          bg-[image:linear-gradient(rgba(0,0,0,.4)),_url('/img/exercise-1/news.png')]
          bg-cover
          bg-center
          bg-no-repeat
          p-12
        `}
        data-slot="featured"
      >
        <figure>
          <img class="w-50 shrink-0" src="/img/logo.svg" alt="logo" />
        </figure>

        <Link
          class={`
            group/external-link
            flex
            w-fit
            cursor-pointer
            items-center
            gap-3
            text-xs
            text-white
          `}
          href="https://boanoticia.org.br/acao-beneficente-promove-doacao-de-repelentes-a-familias-no-interior-do-ceara/"
          target="_blank"
        >
          <SquareArrowOutUpRight />
          <span
            class={`
                group-hover/external-link:underline
                group-hover/external-link:underline-offset-4
              `}
          >
            Doação de repelentes a famílias no interior do Ceará
          </span>
        </Link>
      </div>

      <div
        class={`
          flex
          flex-1
          flex-col
          items-center
          p-12
        `}
        data-slot="main"
      >
        <form
          class={`
            flex
            w-80
            flex-1
            flex-col
            justify-center
            gap-7
          `}
          data-slot="form-group"
          onSubmit={(e) => {
            e.preventDefault()
            alert('Form submetido')
          }}
        >
          <Field className="gap-5" data-slot="inputs">
            <Field>
              <FieldLabel for="doc-number">CPF/CNPJ</FieldLabel>

              <InputText
                size="lg"
                id="doc-number"
                type="text"
                placeholder="Digite somente números"
                required
              />
            </Field>

            <Field>
              <span
                class={`
                  flex
                  items-end
                  justify-between
                `}
              >
                <FieldLabel for="password">Senha</FieldLabel>

                <Link href="#">Esqueceu sua senha?</Link>
              </span>
              <InputText
                type="password"
                size="lg"
                id="password"
                placeholder="Digite sua senha"
                required
              />
            </Field>

            <label
              class={`
                flex
                cursor-pointer
                items-center
                gap-2
              `}
            >
              <div
                class={`
                  flex
                  aspect-square
                  w-4
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-input-border
                  text-sm
                  shadow-input
                  transition-all
                  outline-none
                  [corner-shape:squircle]
                  focus-within:border-ring
                  focus-within:ring
                  has-checked:border-primary
                  has-checked:bg-primary
                  has-checked:focus-within:ring-primary/25
                `}
              >
                <input
                  class={`
                    pointer-events-none
                    absolute
                    aspect-square
                    w-4 opacity-0
                  `}
                  type="checkbox"
                  aria-labelledby="keep-connected"
                />
                <Check
                  class={`
                    size-3
                    scale-25
                    stroke-4
                    text-primary-foreground
                    opacity-0
                    transition-all
                    in-has-checked:scale-100
                    in-has-checked:opacity-100
                  `}
                />
              </div>
              <span
                class={`
                  text-sm-field
                  leading-none
                  font-medium
                  select-none
                `}
                id="keep-connected"
              >
                Manter-me conectado
              </span>
            </label>
          </Field>

          <div
            class={`
              flex
              flex-col
              items-center
              gap-5
            `}
            data-slot="actions"
          >
            <Button className="w-full" variant="primary">
              Entrar
            </Button>
            <Link className="flex gap-2" href="#">
              <KeyRound />
              Usar certificado digital
            </Link>
          </div>
        </form>

        <div className="flex items-center gap-2">
          <PencilRuler />

          <span class="text-sm">Ambiente de homologação</span>
        </div>
      </div>
    </div>
  )
}

export { App }
