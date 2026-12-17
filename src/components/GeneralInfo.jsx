function GeneralInfo({ name, setName, email, setEmail, tel, setTel, isEditing }) {
  return (
    <section className='general-info'>
      <h2 className='general-info__title'>General Information</h2>

      <div className='general-info__field'>
        <label className='general-info__label' htmlFor='name'>
          Full Name
        </label>
        <input
          className='general-info__input'
          type='text'
          id='name'
          name='name'
          placeholder='Іван Петренко'
          value={name}
          onChange={event => setName(event.target.value)}
          disabled={!isEditing}
        />
      </div>

      <div className='general-info__field'>
        <label className='general-info__label' htmlFor='email'>
          Email
        </label>
        <input
          className='general-info__input'
          type='email'
          id='email'
          name='email'
          placeholder='ivan.petrenko@gmail.com'
          value={email}
          onChange={event => setEmail(event.target.value)}
          disabled={!isEditing}
        />
      </div>

      <div className='general-info__field'>
        <label className='general-info__label' htmlFor='phone'>
          Phone Number
        </label>
        <input
          className='general-info__input'
          type='tel'
          id='phone'
          name='phone'
          placeholder='+380 67 123 4567'
          value={tel}
          onChange={event => setTel(event.target.value)}
          disabled={!isEditing}
        />
      </div>
    </section>
  )
}

export default GeneralInfo
