function EducationalExperience({
  university,
  setUniversity,
  title,
  setTitle,
  dateOfStudy,
  setDateOfStudy,
  isEditing
}) {
  return (
    <section className='educational-experience'>
      <h2 className='educational-experience__title'>Educational Experience</h2>

      <div className='educational-experience__field'>
        <label className='educational-experience__label' htmlFor='university'>
          University Name
        </label>
        <input
          className='educational-experience__input'
          type='text'
          id='university'
          name='university'
          placeholder='КНУ ім. Тараса Шевченка'
          value={university}
          onChange={event => setUniversity(event.target.value)}
          disabled={!isEditing}
        />
      </div>

      <div className='educational-experience__field'>
        <label className='educational-experience__label' htmlFor='title'>
          Title of Study
        </label>
        <input
          className='educational-experience__input'
          type='text'
          id='title'
          name='title'
          placeholder='Бакалавр комп’ютерних наук'
          value={title}
          onChange={event => setTitle(event.target.value)}
          disabled={!isEditing}
        />
      </div>

      <div className='educational-experience__field'>
        <label className='educational-experience__label' htmlFor='date'>
          Date of Study
        </label>
        <input
          className='educational-experience__input'
          type='text'
          id='date'
          name='date'
          placeholder='e.g. 2018–2022'
          value={dateOfStudy}
          onChange={event => setDateOfStudy(event.target.value)}
          disabled={!isEditing}
        />
      </div>
    </section>
  )
}

export default EducationalExperience
