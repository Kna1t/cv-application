import { useState } from 'react'
import './styles/App.css'
import './styles/EducationalExperience.css'
import './styles/GeneralInfo.css'
import './styles/PracticalExperience.css'
import './styles/ResumePreview.css'

import EducationalExperience from './components/EducationalExperience'
import GeneralInfo from './components/GeneralInfo'
import PracticalExperience from './components/PracticalExperience'
import ResumePreview from './components/ResumePreview'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [tel, setTel] = useState('')

  const [university, setUniversity] = useState('')
  const [title, setTitle] = useState('')
  const [dateOfStudy, setDateOfStudy] = useState('')

  const [companyName, setCompanyName] = useState('')
  const [date, setDate] = useState('')
  const [positionTitle, setPositionTitle] = useState('')
  const [mainResponsibilities, setMainResponsibilities] = useState('')
  const [isEditing, setIsEditing] = useState(true)

  return (
    <main className='app'>
      <section className='editor'>
        <div>
          <h1 className='editor__title'>Resume Builder</h1>
          <p className='editor__description'>Fill out your details below</p>
        </div>

        <GeneralInfo
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          tel={tel}
          setTel={setTel}
          isEditing={isEditing}
        />

        <EducationalExperience
          university={university}
          setUniversity={setUniversity}
          title={title}
          setTitle={setTitle}
          dateOfStudy={dateOfStudy}
          setDateOfStudy={setDateOfStudy}
          isEditing={isEditing}
        />

        <PracticalExperience
          companyName={companyName}
          setCompanyName={setCompanyName}
          date={date}
          setDate={setDate}
          positionTitle={positionTitle}
          setPositionTitle={setPositionTitle}
          mainResponsibilities={mainResponsibilities}
          setMainResponsibilities={setMainResponsibilities}
          isEditing={isEditing}
        />

        <section className='editor__buttons'>
          <button
            className={`editor__button ${
              isEditing ? 'editor__button--save' : 'editor__button--edit'
            }`}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? 'Save' : 'Edit'}
          </button>

          <button className='editor__button editor__button--download'>Download PDF</button>
        </section>
      </section>

      <ResumePreview
        name={name}
        email={email}
        tel={tel}
        university={university}
        title={title}
        dateOfStudy={dateOfStudy}
        companyName={companyName}
        date={date}
        positionTitle={positionTitle}
        mainResponsibilities={mainResponsibilities}
      />
    </main>
  )
}

export default App
