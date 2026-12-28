import{r as p,R as t}from"./iframe-B1LV-w8m.js";import{L as n}from"./LineChart-C9FcOHX8.js";import{R as s}from"./zIndexSlice-B0OGSED5.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BDBknbed.js";import{X as d}from"./XAxis-CqEQQz8u.js";import{Y as y}from"./YAxis-ihEpXTQA.js";import{L as u}from"./Legend-CKam1EkQ.js";import{L as h}from"./Line-B5Nmqrn5.js";import{T as g}from"./Tooltip-DPcwVW0o.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-MU3OELFR.js";import"./resolveDefaultProps-O1k858VD.js";import"./get-DkFe6FfX.js";import"./axisSelectors-ckwnIhlc.js";import"./redux-toolkit.esm-Dyp2h4E9.js";import"./index-B1bO65t-.js";import"./index-XJMeoYGw.js";import"./viewport-BqXyO_Og.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj-WiXNO.js";import"./index-CSwkdj7o.js";import"./renderedTicksSlice-DAkR2L8m.js";import"./index-Dva1maGe.js";import"./fillDefinitions-CgXazH7Q.js";import"./CartesianChart-QesYBiFH.js";import"./chartDataContext-B6sCqTpq.js";import"./CategoricalChart-B8grTnwz.js";import"./getTicks-DC-myTE2.js";import"./Text-DodJ1nAo.js";import"./ZIndexLayer-BUDMFh6x.js";import"./CartesianAxis-FyLOsSu-.js";import"./tags-1ets24TJ.js";import"./Layer-B-k_7z2h.js";import"./Label-d0XuY6xD.js";import"./types-DTyln5u5.js";import"./zoomAnimationRegistry-CLdVDVb2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B-VRZJdm.js";import"./symbol--sxFiwWu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-D27YM33D.js";import"./step-BltuS9Ny.js";import"./useAnimationId-RMq_t0rB.js";import"./dataEntryStyles-CrEFguW3.js";import"./ActivePoints-CyrX8Dr0.js";import"./Dot-DzCAGCMC.js";import"./activeStyles-BpemluXj.js";import"./ErrorBarContext-DUnkHygN.js";import"./SetGraphicalItem-B-S5dX3Q.js";import"./useIsDotOffScreen-D8KtWm5R.js";import"./ActiveShapeUtils-DRUkJBKY.js";import"./useEffectiveDataKey-DKeyEawm.js";import"./Cross-CHF--YJM.js";import"./Rectangle-D4XsXd0l.js";import"./util-Dxo8gN5i.js";import"./Sector-D4pAqF7U.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
