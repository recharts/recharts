import{r as p,R as t}from"./iframe-BBMn1sxJ.js";import{L as n}from"./LineChart-DglWRgGJ.js";import{R as s}from"./zIndexSlice-BsYm3ca8.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CA_ZuzoE.js";import{X as d}from"./XAxis-nr-TMtuL.js";import{Y as y}from"./YAxis-B1wcDhKs.js";import{L as u}from"./Legend-B10enBu5.js";import{L as h}from"./Line-1Tk7TO-4.js";import{T as g}from"./Tooltip-DiZGpF8m.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BsZdc5Cy.js";import"./resolveDefaultProps-D1RmXFzF.js";import"./get-cmkoey9f.js";import"./axisSelectors-DK-i1GTJ.js";import"./redux-toolkit.esm-CazJxYIw.js";import"./index-DCXpTumE.js";import"./index-CmARLYLX.js";import"./polarAxisSelectors-BZAPUgQG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2-3Q3Bt.js";import"./index-Cu_yUqPy.js";import"./index-BhEOFIYq.js";import"./renderedTicksSlice-C9sIDMrY.js";import"./index-BqcaAYTD.js";import"./fillDefinitions-CTa9QSD1.js";import"./CartesianChart-CE8V7v6N.js";import"./chartDataContext-BEM04aSA.js";import"./CategoricalChart-bIOYmOUA.js";import"./CartesianAxis-7dXThshP.js";import"./Layer-Bky8oXn0.js";import"./Text-Cz9n4Zt4.js";import"./ZIndexLayer-CxD8YhiQ.js";import"./Label-kOCJotbI.js";import"./types-B1lFUxwx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-WtmLs2-E.js";import"./symbol-Clh_7XbM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BFASjen-.js";import"./uniqBy-DRIwSCiT.js";import"./iteratee-mcCSx28o.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CtnWAUZ-.js";import"./Curve-Dmmo_wNe.js";import"./step-Dw86NFZ0.js";import"./useZoomAwareAnimation-DmKgQHqK.js";import"./dataEntryStyles-C7d4Ga8I.js";import"./ActivePoints--plJf-15.js";import"./Dot-Ceklb5fv.js";import"./activeStyles-CkmBcNQE.js";import"./useAnimationId-DEBmBj8j.js";import"./ErrorBarContext-CiUhG46Q.js";import"./SetGraphicalItem-DiduNBlw.js";import"./ActiveShapeUtils-EKLN1X_D.js";import"./useEffectiveDataKey-C1Ryc0Zq.js";import"./Cross-2px88o0V.js";import"./Rectangle-C9-epCBJ.js";import"./util-Dxo8gN5i.js";import"./Sector-BVQLFJwN.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
