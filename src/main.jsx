import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import NApp from './PApp.jsx'
import { BrowserRouter } from 'react-router-dom'
import QApp from './QApp.jsx'
import { createStore } from 'redux'
import reducer from './vehicle.jsx'
import { Provider } from 'react-redux'
import RedComp from './RedComp.jsx'


const store = createStore(reducer);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <BrowserRouter>
      {/* <NApp /> */}
      <Provider store={store}>
        {/* <QApp /> */}
        <RedComp />
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)
