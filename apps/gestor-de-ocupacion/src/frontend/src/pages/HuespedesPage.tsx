import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Alert, Box, Button, Skeleton, Table, TableBody, TableCell, TablePagination,
  TableContainer, TableHead, TableRow,
} from '@mui/material'
import { PeopleAltOutlined } from '@mui/icons-material'
import PageHeader from '../components/PageHeader'
import SectionTitle from '../components/SectionTitle'
import { gestorApi, type HuespedAlojado } from '../services/gestor'
import { formatearFecha } from '../utils/formato'

const PAGE_SIZE = 20

export default function HuespedesPage() {
  const { t } = useTranslation()
  const [huespedes, setHuespedes] = useState<HuespedAlojado[]>([])
  const [total, setTotal] = useState(0)
  const [offset, setOffset] = useState(0)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)

  const cargar = () => {
    setCargando(true)
    gestorApi.huespedes(offset, PAGE_SIZE).then((pagina) => {
      setHuespedes(pagina.items)
      setTotal(pagina.total)
      setError(false)
      setCargando(false)
    }).catch(() => {
      setError(true)
      setCargando(false)
    })
  }

  useEffect(() => { cargar() }, [offset])

  return (
    <Box>
      <PageHeader title={t('guests.title')} subtitle={t('guests.subtitle')} icon={<PeopleAltOutlined />} />
      {error && <Alert severity="error" action={<Button onClick={cargar}>{t('guests.retry')}</Button>} sx={{ mb: 2 }}>{t('guests.error')}</Alert>}
      <Box sx={{ p: { xs: 1, sm: 2 }, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2 }}>
        <Box sx={{ px: 1, pt: 1 }}><SectionTitle>{t('guests.listTitle', { count: total })}</SectionTitle></Box>
        <TableContainer>
          <Table size="small" aria-label={t('guests.listTitle', { count: total })}>
            <TableHead>
              <TableRow>
                <TableCell>{t('guests.name')}</TableCell>
                <TableCell>{t('guests.hotel')}</TableCell>
                <TableCell>{t('guests.room')}</TableCell>
                <TableCell>{t('guests.checkIn')}</TableCell>
                <TableCell>{t('guests.checkOut')}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cargando && <TableRow><TableCell colSpan={5}><Skeleton /><Skeleton /><Skeleton /></TableCell></TableRow>}
              {!cargando && huespedes.map((huesped) => (
                <TableRow key={huesped.id} hover>
                  <TableCell>{huesped.huesped}</TableCell>
                  <TableCell>{huesped.hotel}</TableCell>
                  <TableCell>{huesped.habitacion}</TableCell>
                  <TableCell>{formatearFecha(huesped.entrada)}</TableCell>
                  <TableCell>{formatearFecha(huesped.salida)}</TableCell>
                </TableRow>
              ))}
              {!cargando && !error && huespedes.length === 0 && (
                <TableRow><TableCell colSpan={5}>{t('guests.empty')}</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={total}
          page={Math.floor(offset / PAGE_SIZE)}
          onPageChange={(_event, page) => setOffset(page * PAGE_SIZE)}
          rowsPerPage={PAGE_SIZE}
          rowsPerPageOptions={[PAGE_SIZE]}
          labelRowsPerPage={t('pagination.rowsPerPage')}
          labelDisplayedRows={({ from, to, count }) => t('pagination.displayed', { from, to, count })}
        />
      </Box>
    </Box>
  )
}
