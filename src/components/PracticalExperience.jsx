function PracticalExperience({
  companyName,
  setCompanyName,
  date,
  setDate,
  positionTitle,
  setPositionTitle,
  mainResponsibilities,
  setMainResponsibilities,
  isEditing
}) {
  return (
    <section className='practical-experience'>
      <h2 className='practical-experience__title'>Practical Experience</h2>

      <div className='practical-experience__field'>
        <label className='practical-experience__label' htmlFor='company'>
          Company Name
        </label>
        <input
          className='practical-experience__input'
          type='text'
          id='company'
          name='company'
          placeholder='Google'
          value={companyName}
          onChange={e => setCompanyName(e.target.value)}
          disabled={!isEditing}
        />
      </div>

      <div className='practical-experience__field'>
        <label className='practical-experience__label' htmlFor='position'>
          Position Title
        </label>
        <input
          className='practical-experience__input'
          type='text'
          id='position'
          name='position'
          placeholder='Frontend Developer'
          value={positionTitle}
          onChange={e => setPositionTitle(e.target.value)}
          disabled={!isEditing}
        />
      </div>

      <div className='practical-experience__field'>
        <label className='practical-experience__label' htmlFor='practical-date'>
          Date
        </label>
        <input
          className='practical-experience__input'
          type='text'
          id='practical-date'
          name='practical-date'
          placeholder='e.g. 2022–Present'
          value={date}
          onChange={e => setDate(e.target.value)}
          disabled={!isEditing}
        />
      </div>

      <div className='practical-experience__field'>
        <label className='practical-experience__label' htmlFor='responsibilities'>
          Main Responsibilities
          <p>{mainResponsibilities.length}/300</p>
        </label>

        <textarea
          className='practical-experience__textarea'
          rows='4'
          id='responsibilities'
          name='responsibilities'
          placeholder='e.g. Developed and maintained web applications using React.js and Node.js.'
          value={mainResponsibilities}
          onChange={e => setMainResponsibilities(e.target.value)}
          disabled={!isEditing}
          maxLength={300}
        />
      </div>
    </section>
  )
}

export default PracticalExperience
