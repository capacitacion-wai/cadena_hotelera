/**
 * Profiling module — THIS app's adapter (SCAFFOLD: it belongs to the app).
 *
 * Created ONCE by `modulos.py instalar perfilado`; `modulos.py actualizar` never touches it. The
 * module's screens (invariant) only reach the app through this file: its page header, its table,
 * its buttons, its API client and its vocabulary. Change what is below so the screens look like
 * the rest of the app — never the module's own files, and never with colours of your own: the
 * theme (`src/theme/tema.ts`) already gives them (`checks/colores_del_tema.py`).
 *
 * The installer filled the two imports with what it found in this app; if it did not find them it
 * left the usual paths and said so: point them at the app's PageHeader and API client.
 */
import type { ReactNode } from 'react'
import {
  Box, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography,
} from '@mui/material'
import type { ButtonProps } from '@mui/material'
import PageHeader from '../../components/PageHeader'
import { apiFetch } from '../../services/apiClient'
import { ErrorDeApi } from './tipos'
import type { Columna, TextosDelPerfilado } from './tipos'

/** A whole screen of the module: the app's page header and the content below. */
export function Pagina({ titulo, subtitulo, acciones, children }: {
  titulo: string
  subtitulo?: string
  acciones?: ReactNode
  children: ReactNode
}) {
  return (
    <Box>
      <PageHeader title={titulo} subtitle={subtitulo} actions={acciones} />
      {children}
    </Box>
  )
}

/** The app's table. Swap it for the app's own list component if it has one. */
export function Tabla<T>({ columnas, filas, clave, vacio }: {
  columnas: Columna<T>[]
  filas: T[]
  clave: (fila: T) => string | number
  vacio: string
}) {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow>
            {columnas.map((c) => <TableCell key={c.clave} align={c.alinear}>{c.titulo}</TableCell>)}
          </TableRow>
        </TableHead>
        <TableBody>
          {filas.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columnas.length}>
                <Typography variant="body2" color="text.secondary">{vacio}</Typography>
              </TableCell>
            </TableRow>
          ) : filas.map((f) => (
            <TableRow key={clave(f)} hover>
              {columnas.map((c) => <TableCell key={c.clave} align={c.alinear}>{c.celda(f)}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

/** The app's button. */
export function Boton(props: ButtonProps) {
  return <Button {...props} />
}

/** Every call of the module goes through the app's API client (token, mobile app, 401). */
export async function llamarApi<T>(metodo: 'GET' | 'POST' | 'PATCH' | 'DELETE', ruta: string, cuerpo?: unknown): Promise<T> {
  const res = await apiFetch(ruta, {
    method: metodo,
    headers: cuerpo === undefined ? {} : { 'Content-Type': 'application/json' },
    body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
  })
  if (!res.ok) {
    let detalle = ''
    try {
      const j = await res.json()
      detalle = typeof j?.detail === 'string' ? j.detail : ''
    } catch {
      detalle = ''
    }
    throw new ErrorDeApi(res.status, res.headers.get('X-WAI-Codigo') || '', detalle)
  }
  return (await res.json()) as T
}

/**
 * The app's vocabulary: overrides of the module's texts, under each language of the app's screens
 * («Members» instead of «Users»…). Only the keys that change; the module ships es and en and shows
 * only the languages the app's i18n declares. Another language (fr, pt…) starts in English: its
 * texts go here, under its code.
 */
export const TEXTOS_PROPIOS: TextosDelPerfilado = {
  es: {
    menu_usuarios: 'Personas con acceso',
    menu_roles: 'Perfiles y permisos',
    menu_mi_acceso: 'Mi acceso',
  },
  en: {
    menu_usuarios: 'People with access',
    menu_roles: 'Profiles and permissions',
    menu_mi_acceso: 'My access',
  },
  pt: {
    menu_usuarios: 'Pessoas com acesso',
    menu_roles: 'Perfis e permissões',
    menu_mi_acceso: 'O meu acesso',
    cargando: 'A carregar…',
    reintentar: 'Tentar novamente',
    guardar: 'Guardar',
    cancelar: 'Cancelar',
    anterior: 'Anterior',
    siguiente: 'Seguinte',
    pagina: '{{desde}}–{{hasta}} de {{total}}',
    usuarios_titulo: 'Pessoas com acesso',
    usuarios_subtitulo: 'Quem pode utilizar a aplicação e o que pode fazer',
    usuarios_anadir: 'Adicionar por e-mail',
    usuarios_anadir_desde_proyecto: 'Adicionar do projeto',
    usuarios_buscar: 'Pesquisar por nome ou e-mail',
    usuarios_vacio: 'Ainda não há ninguém registado.',
    usuarios_aviso_correo: 'Para entrar, a pessoa precisa de ter acesso ao projeto na WAI.',
    col_nombre: 'Nome',
    col_estado: 'Estado',
    col_acciones: 'Ações',
    dueno: 'Responsável',
    accion_desactivar: 'Desativar',
    accion_reactivar: 'Reativar',
    accion_borrar_usuario: 'Eliminar',
    borrar_usuario_titulo: 'Eliminar {{nombre}}?',
    borrar_usuario_aviso: '{{nombre}} será removido da aplicação: deixará de poder entrar e perderá as permissões. O que criou mantém-se e ficará sem responsável.',
    borrar_usuario_aviso_sin_duenos: '{{nombre}} será removido da aplicação: deixará de poder entrar e perderá as permissões. O que criou mantém-se.',
    borrar_usuario_boton: 'Eliminar',
    borrar_usuario_hecho: '{{nombre}} foi eliminado.',
    borrar_usuario_hecho_cuenta_abierta: '{{nombre}} foi eliminado. A plataforma não respondeu para encerrar a conta externa, mas já não pode aceder a esta aplicação.',
    borrar_usuario_no_dueno: 'O responsável pela aplicação não pode ser eliminado.',
    borrar_usuario_no_tu: 'Não pode eliminar-se a si próprio: peça a outro administrador.',
    error_PERFILADO_DUENO_NO_SE_BORRA: 'O responsável pela aplicação não pode ser eliminado.',
    error_PERFILADO_NO_PUEDES_BORRARTE: 'Não pode eliminar-se a si próprio: peça a outro administrador.',
    campo_correo: 'E-mail',
    campo_nombre: 'Nome (opcional)',
    campo_roles: 'O que pode fazer?',
    proyecto_titulo: 'Adicionar pessoas do projeto',
    proyecto_no_disponible: 'A plataforma não está a responder: não é possível confirmar quem pertence ao projeto. Tente novamente dentro de alguns segundos.',
    proyecto_ya: 'Já adicionado',
    proyecto_vacio: 'Todas as pessoas do projeto já foram adicionadas.',
    proyecto_resultado: '{{altas}} adicionadas · {{ya}} já estavam · {{fuera}} não pertencem ao projeto',
    anadir: 'Adicionar',
    roles_titulo: 'Perfis e permissões',
    roles_subtitulo: 'O que cada perfil permite. Para o alterar, peça-o na definição da aplicação.',
    roles_gestiona: 'Administra utilizadores',
    accion_ver: 'Consultar',
    accion_crear: 'Criar',
    accion_borrar: 'Eliminar',
    accion_aprobar: 'Aprovar',
    accion_exportar: 'Exportar',
    alcance_propio: 'Apenas os seus',
    alcance_equipo: 'Os do seu grupo',
    alcance_todo: 'Tudo',
    mi_acceso_titulo: 'O meu acesso',
    mi_acceso_subtitulo: 'Os seus perfis e o que pode fazer nesta aplicação',
    mi_acceso_roles: 'Os seus perfis',
    mi_acceso_puede: 'O que pode fazer',
    mi_acceso_nada: 'O seu perfil ainda não permite fazer nada.',
    mi_acceso_dueno: 'É responsável pela aplicação: tem sempre permissões de administrador.',
    mi_acceso_administra: 'Administra os utilizadores desta aplicação.',
    error_generico: 'Não foi possível concluir. Tente novamente.',
    error_PERFILADO_SIN_ALTA: 'Não está registado nesta aplicação. Peça a um dos administradores que o adicione.',
    error_PERFILADO_DESACTIVADO: 'O seu acesso a esta aplicação está desativado. Contacte um dos administradores.',
    error_PERFILADO_SIN_PERMISO: 'O seu perfil não permite esta ação.',
    error_PERFILADO_SOLO_ADMINISTRADORES: 'Só um administrador da aplicação pode fazer isto.',
    error_PERFILADO_ULTIMO_ADMINISTRADOR: 'É o último administrador: adicione outra pessoa antes de remover o perfil, desativá-lo ou eliminá-lo.',
    error_PERFILADO_DUENO_SIEMPRE_ADMINISTRADOR: 'O responsável pela aplicação é sempre administrador.',
    error_PERFILADO_NO_ES_DEL_PROYECTO: 'Essa pessoa não pertence ao projeto: só podem ser adicionadas pessoas do projeto.',
    error_PERFILADO_CORREO_NO_VALIDO: 'Esse e-mail não é válido.',
    error_PERFILADO_ROL_DESCONOCIDO: 'Esse perfil não existe nesta aplicação.',
    error_PERFILADO_SIN_ROLES: 'Escolha pelo menos um perfil.',
    error_PERFILADO_PLATAFORMA_NO_RESPONDE: 'A plataforma não está a responder. Tente novamente dentro de alguns segundos.',
    roles_todo: 'Tudo',
    leyenda_todo: 'Tudo',
    leyenda_parte: 'Apenas algumas ações',
    leyenda_nada: 'Nada',
    leyenda_pasar: 'Passe o cursor sobre uma célula para ver cada ação e sobre uma tarefa para a ler por completo.',
    roles_si_su_empresa: 'Sim, os da sua empresa',
    si: 'Sim',
    no: 'Não',
    y: 'e',
    sin_nombre: 'Sem nome',
    rol_admin_quien: 'Administra utilizadores e pode fazer tudo',
    rol_usuario_quien: 'Pode utilizar toda a aplicação',
    tarjeta_puede: 'Pode',
    tarjeta_no_puede: 'Não pode',
    tarjeta_nada: 'Ainda nada',
    tarjeta_todo: 'Tudo na aplicação',
    tarjeta_solo_acciones: '{{capacidad}} (apenas {{acciones}})',
    tarjeta_alcance_propio: 'Apenas os seus',
    tarjeta_alcance_equipo: 'Apenas os do seu grupo',
    tarjeta_gestiona: 'Adiciona pessoas e decide o que cada uma pode fazer',
    detalle_que: 'Tarefa',
    celda_alcance_propio: 'apenas os seus',
    celda_alcance_equipo: 'o seu grupo',
    celda_alcance_todo: 'tudo',
    detalle_alcance_propio: 'apenas os seus',
    detalle_alcance_equipo: 'o seu grupo de trabalho (e os seus)',
    detalle_alcance_todo: 'tudo',
    rol_creado_en_la_app: 'Criado na aplicação',
    accion_editar: 'Editar',
    estado_activo: 'Ativo',
    estado_inactivo: 'Desativado',
  },
}
