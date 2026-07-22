/* WhataHotel Homes — client-side search, filter, sort, and analytics. */
(function () {
  'use strict'

  // --- Analytics: track() pushes to dataLayer (GTM/GA4) and logs in dev. ---
  function track(event, label) {
    var payload = { event: event }
    if (label) payload.label = label
    try {
      if (window.dataLayer && typeof window.dataLayer.push === 'function') {
        window.dataLayer.push(payload)
      }
    } catch (e) {}
    if (console && console.info) console.info('[track]', event, label || '')
  }
  window.track = track

  // Delegate data-track clicks (hero_cta, video_cta, final_cta, book_click, cards…).
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]')
    if (!el) return
    var event = el.getAttribute('data-track')
    if (event === 'book_click') {
      var prop = el.getAttribute('data-property') || ''
      var room = el.getAttribute('data-room') || ''
      track('book_click', prop + ' — ' + room)
      e.preventDefault()
      alert('Booking flow for:\n' + prop + '\n' + room + '\n\n(Demo — wire to the live booking API.)')
      return
    }
    track(event, el.getAttribute('data-track-label') || '')
  })

  // --- Directory search / filter / sort (landing page only). ---
  var grid = document.getElementById('directory-grid')
  if (!grid) return

  var input = document.getElementById('search-input')
  var sortSelect = document.getElementById('sort-select')
  var typeChips = document.getElementById('type-chips')
  var featureChips = document.getElementById('feature-chips')
  var resultCount = document.getElementById('result-count')
  var activeFilters = document.getElementById('active-filters')
  var emptyState = document.getElementById('empty-state')
  var clearBtn = document.getElementById('clear-filters')
  var emptyClear = document.getElementById('empty-clear')

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.property-card'))

  var state = { q: '', type: 'All', features: [], sort: 'featured' }

  function matches(card) {
    // Free text across searchable fields.
    if (state.q) {
      var hay = [
        card.dataset.name,
        card.dataset.hotel,
        card.dataset.city,
        card.dataset.region,
        card.dataset.country,
        card.dataset.continent,
        card.dataset.types,
        card.dataset.features,
      ].join(' ')
      if (hay.indexOf(state.q) === -1) return false
    }
    // Type (single-select).
    if (state.type !== 'All') {
      if ((card.dataset.types || '').split(',').indexOf(state.type) === -1) return false
    }
    // Features (multi-select, AND).
    if (state.features.length) {
      var cardFeatures = (card.dataset.features || '').split(',')
      for (var i = 0; i < state.features.length; i++) {
        if (cardFeatures.indexOf(state.features[i]) === -1) return false
      }
    }
    return true
  }

  function sortCards(list) {
    var arr = list.slice()
    arr.sort(function (a, b) {
      switch (state.sort) {
        case 'price-asc':
          return (+a.dataset.price) - (+b.dataset.price)
        case 'price-desc':
          return (+b.dataset.price) - (+a.dataset.price)
        case 'name':
          return a.dataset.name.localeCompare(b.dataset.name)
        default: // featured
          if (a.dataset.featured !== b.dataset.featured) {
            return a.dataset.featured === '1' ? -1 : 1
          }
          return (+a.dataset.price) - (+b.dataset.price)
      }
    })
    return arr
  }

  function labelText() {
    var bits = []
    if (state.type !== 'All') bits.push(state.type + 's')
    if (state.features.length) bits.push(state.features.join(' + '))
    if (state.q) bits.push('“' + state.q + '”')
    return bits.length ? ' ' + bits.join(' · ') : ' all destinations'
  }

  function apply() {
    var visible = cards.filter(matches)
    var ordered = sortCards(visible)
    var hiddenSet = {}
    visible.forEach(function (c) {
      hiddenSet[c.dataset.name] = true
    })

    // Reorder + toggle visibility in the DOM.
    ordered.forEach(function (c) {
      c.style.display = ''
      grid.appendChild(c)
    })
    cards.forEach(function (c) {
      if (!hiddenSet[c.dataset.name]) c.style.display = 'none'
    })

    resultCount.textContent = String(visible.length)
    activeFilters.textContent = labelText()

    var anyFilter = state.q || state.type !== 'All' || state.features.length
    clearBtn.classList.toggle('hidden', !anyFilter)
    emptyState.classList.toggle('hidden', visible.length !== 0)
    grid.classList.toggle('hidden', visible.length === 0)
  }

  // Debounced search input.
  var t
  if (input) {
    input.addEventListener('input', function () {
      clearTimeout(t)
      t = setTimeout(function () {
        state.q = input.value.trim().toLowerCase()
        if (state.q) track('search_initiated', state.q)
        apply()
      }, 150)
    })
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value
      track('sort_changed', state.sort)
      apply()
    })
  }

  // Type chips (single-select).
  function setActiveType(type) {
    state.type = type
    Array.prototype.forEach.call(typeChips.querySelectorAll('.type-chip'), function (chip) {
      chip.classList.toggle('is-active', chip.dataset.type === type)
    })
  }
  if (typeChips) {
    typeChips.addEventListener('click', function (e) {
      var chip = e.target.closest('.type-chip')
      if (!chip) return
      setActiveType(chip.dataset.type)
      track('filter_selected', 'type:' + chip.dataset.type)
      apply()
    })
  }

  // Feature chips (multi-select).
  if (featureChips) {
    featureChips.addEventListener('click', function (e) {
      var chip = e.target.closest('.feature-chip')
      if (!chip) return
      var f = chip.dataset.feature
      var idx = state.features.indexOf(f)
      if (idx === -1) {
        state.features.push(f)
        chip.classList.add('is-active')
      } else {
        state.features.splice(idx, 1)
        chip.classList.remove('is-active')
      }
      track('filter_selected', 'feature:' + f)
      apply()
    })
  }

  // Category cards deep-link into the directory with a type filter.
  Array.prototype.forEach.call(document.querySelectorAll('.category-card'), function (card) {
    card.addEventListener('click', function () {
      setActiveType(card.dataset.type)
      apply()
      var dir = document.getElementById('directory')
      if (dir) dir.scrollIntoView({ behavior: 'smooth' })
    })
  })

  function clearAll() {
    state = { q: '', type: 'All', features: [], sort: state.sort }
    if (input) input.value = ''
    setActiveType('All')
    Array.prototype.forEach.call(document.querySelectorAll('.feature-chip'), function (c) {
      c.classList.remove('is-active')
    })
    apply()
  }
  if (clearBtn) clearBtn.addEventListener('click', clearAll)
  if (emptyClear) emptyClear.addEventListener('click', clearAll)

  // --- Video: click-to-load YouTube iframe (page-speed friendly). ---
  var videoFrame = document.getElementById('video-frame')
  if (videoFrame) {
    videoFrame.addEventListener('click', function () {
      var id = videoFrame.dataset.video
      track('video_played', id)
      var iframe = document.createElement('iframe')
      iframe.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1'
      iframe.title = 'WhataHotel Homes'
      iframe.allow = 'autoplay; encrypted-media; fullscreen'
      iframe.setAttribute('allowfullscreen', '')
      iframe.className = 'absolute inset-0 h-full w-full'
      videoFrame.innerHTML = ''
      videoFrame.appendChild(iframe)
    })
  }

  apply()
})()
