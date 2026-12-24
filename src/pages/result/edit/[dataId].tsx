import { DataTravelerWebFormEdit, DataTravelerWebFormEditResult, Session } from '@sutech_jp/datatraveler-react-client'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createWebFormEditSession } from '../../../api'
import { HEIGHT_OFFSET } from '../../../constants'
import { useWindowSize } from '../../../hooks/useWindowSize'
import { customStyles } from '../../../themes/customTheme'
import Loading from '../../../components/Loading'

// CSV 取込で作った請求データを、1 件ずつ編集するページ。
// インポート結果（pages/result/[id].tsx）の各行の「編集」から開く
const Page = () => {
  const params = useParams()
  const navigate = useNavigate()
  const [, height] = useWindowSize()
  const [session, setSession] = useState<Session>()

  useEffect(() => {
    createWebFormEditSession().then(setSession)
  }, [])

  // インポート結果へ戻る。戻った先で結果を取り直すので、編集後の PDF が表示される
  const backToResult = () => navigate(`/result/${params.id}`)

  const handleCompleteInput = async (result: DataTravelerWebFormEditResult) => {
    // この時点で PDF の作り直しまで終わっている。
    // result.editId が編集ログの ID、result.dataId が編集したデータの ID。
    // 編集後の請求データと PDF は、バックエンドから RaaS の API（GET /datatraveler/import/logs/data/{dataId} など）で取得する
    console.log(result)
    backToResult()
  }

  if (!params.id || !params.dataId) return <></>
  if (!session) return <Loading />
  return (
    <DataTravelerWebFormEdit
      // 編集の対象を変えるときは、key を変えてコンポーネントを作り直す
      key={params.dataId}
      session={session}
      dataId={params.dataId}
      handleCompleteInput={handleCompleteInput}
      handleBack={backToResult}
      height={height - HEIGHT_OFFSET}
      customStyles={customStyles}
    />
  )
}

export default Page
