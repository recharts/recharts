import{r as p,R as t}from"./iframe-BOgrKW5Q.js";import{L as n}from"./LineChart-CScjrBId.js";import{R as s}from"./zIndexSlice-N-oPoeNZ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DzC55DtM.js";import{X as d}from"./XAxis-o6839kPS.js";import{Y as y}from"./YAxis-BzUeWmpd.js";import{L as u}from"./Legend-CPqpSyXe.js";import{L as h}from"./Line-C8zxo-20.js";import{T as g}from"./Tooltip-D62V6QjA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CnSFajFd.js";import"./resolveDefaultProps-DVCZnWan.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BFmNbKJY.js";import"./redux-toolkit.esm-CTktEFp1.js";import"./index-XSkX4Yj2.js";import"./index-DKx_APnN.js";import"./viewport-BgZW9aeI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-0ltH5LyG.js";import"./index-Cw9OG3lg.js";import"./renderedTicksSlice-BoqtLKAw.js";import"./index-C9EcvdRa.js";import"./fillDefinitions-DT1SChyW.js";import"./CartesianChart-CbboiLLj.js";import"./chartDataContext-bkxFiatM.js";import"./CategoricalChart-J0fhAPcX.js";import"./getTicks-Dfin1B7i.js";import"./Text-COKSbBC_.js";import"./ZIndexLayer-DCJsbedZ.js";import"./CartesianAxis-CqVCdZCJ.js";import"./tags-1ets24TJ.js";import"./Layer-BFpkFV5I.js";import"./Label-ZOiKSlo9.js";import"./types-rP7hHPvr.js";import"./zoomAnimationRegistry-DRGGD9rM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DMrG4Zj5.js";import"./symbol-qOx40dOA.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-Ds_nUvSD.js";import"./step-CvsdZLjh.js";import"./useAnimationId-CuI9Z06o.js";import"./dataEntryStyles-C3ahbrUu.js";import"./ActivePoints-B0DhrKPn.js";import"./Dot-DmpNYjZm.js";import"./activeStyles-Dh7LcX-f.js";import"./ErrorBarContext-CZgyr63N.js";import"./SetGraphicalItem-B6Ri83-C.js";import"./useIsDotOffScreen-q_ODjY5w.js";import"./ActiveShapeUtils-DlEKdpbD.js";import"./useEffectiveDataKey-BoBGmrY1.js";import"./Cross-BoztqNp5.js";import"./Rectangle-BPZPyJr1.js";import"./util-Dxo8gN5i.js";import"./Sector-C0yt0ZfW.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
