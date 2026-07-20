import type { Meta, StoryObj } from '@storybook/react-vite'
import { Form, Formik } from 'formik'
import { Text } from '@consus/react-ui'

import { FormArrayCards } from './FormArrayCards'
import { FormInput } from '../../form-input/FormInput'
import { SubmitButton } from '../../submit-button/SubmitButton'

interface ConfigItem {
  name: string
  description: string
}

const FormikDecorator = (Story: () => React.ReactElement) => (
  <Formik
    initialValues={{ items: [] as ConfigItem[] }}
    onSubmit={(values) => console.log(values)}
  >
    <Form>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Story />
        <SubmitButton>Aceptar</SubmitButton>
      </div>
    </Form>
  </Formik>
)

const meta = {
  title: 'Form Array/FormArrayCards',
  component: FormArrayCards,
  tags: ['autodocs'],
  decorators: [FormikDecorator],
} satisfies Meta<typeof FormArrayCards<ConfigItem>>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    name: 'items',
    title: 'Configuraciones',
    newItemText: 'Agregar configuracion',
    newItemFn: () => ({ name: '', description: '' }),
    children: ({ index, name }) => (
      <>
        <Text size="sm">Config {index + 1}</Text>
        <FormInput name={`${name}.name`} placeholder="Nombre" />
        <FormInput name={`${name}.description`} placeholder="Descripcion" />
      </>
    ),
  },
}
