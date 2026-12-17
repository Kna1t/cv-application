function ResumePreview({
  name,
  email,
  tel,
  university,
  title,
  dateOfStudy,
  companyName,
  date,
  positionTitle,
  mainResponsibilities
}) {
  return (
    <section className='preview'>
      <section className='resume'>
        <header className='resume__header'>
          <h1 className='resume__name'>{name}</h1>

          <p className='resume__contacts'>{email && tel ? `${email} | ${tel}` : email || tel}</p>
        </header>

        <section
          className='resume__section'
          style={{
            visibility: university || title || dateOfStudy ? 'visible' : 'hidden'
          }}
        >
          <h2>Educational Experience</h2>

          <div className='resume__section-university'>
            <h3>{university}</h3>
            <p>{dateOfStudy}</p>
          </div>

          <p>{title}</p>
        </section>

        <section
          className='resume__section'
          style={{
            visibility:
              companyName || date || positionTitle || mainResponsibilities ? 'visible' : 'hidden'
          }}
        >
          <h2>Practical Experience</h2>

          <div className='resume__section-company'>
            <h3>{companyName}</h3>
            <p>{date}</p>
          </div>

          <p>{positionTitle}</p>
          <p>{mainResponsibilities}</p>
        </section>
      </section>
    </section>
  )
}

export default ResumePreview
