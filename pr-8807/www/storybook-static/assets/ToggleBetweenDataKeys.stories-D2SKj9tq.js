import{r as p,R as t}from"./iframe-W7Q1ZYjc.js";import{L as n}from"./LineChart-Yg3LmjkB.js";import{R as s}from"./zIndexSlice-BPKllCDM.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-tXAznTIX.js";import{X as d}from"./XAxis-BjNFCLW4.js";import{Y as y}from"./YAxis-DnXiRJwp.js";import{L as u}from"./Legend-Cd-7hX-D.js";import{L as h}from"./Line-Chx_V6ZP.js";import{T as g}from"./Tooltip-DaLWf9o1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BTffVlQR.js";import"./resolveDefaultProps-DpD7DWIQ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C9ssCWuX.js";import"./redux-toolkit.esm-CXC9j9cf.js";import"./index-DmcpjPkE.js";import"./index-BQ_1GRMT.js";import"./polarAxisSelectors-_HKpLUVq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B1N6fq36.js";import"./index-B_Mi1lMf.js";import"./renderedTicksSlice-D1PNXWtt.js";import"./index-TdOVFMM3.js";import"./fillDefinitions-CUtL_5tI.js";import"./CartesianChart-DHaVVeAF.js";import"./chartDataContext-D7TS-6sn.js";import"./CategoricalChart-SAZPNFzC.js";import"./CartesianAxis-CsHp1NDi.js";import"./tags-1ets24TJ.js";import"./Layer-B2133daG.js";import"./Text-CoZd8uzj.js";import"./ZIndexLayer-D-wCqNeV.js";import"./Label-BbUGnVZB.js";import"./types-Cs8LM5L_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BMdDI-xO.js";import"./symbol-CxRQIs1a.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-D57RRIEp.js";import"./step-DJUzpM-l.js";import"./zoomAnimationRegistry-CRMXcc0P.js";import"./useAnimationId-PRrp8teP.js";import"./dataEntryStyles-BDKk4g2j.js";import"./ActivePoints-ita5miH4.js";import"./Dot-DUIgJOjL.js";import"./activeStyles-BK4Z36F5.js";import"./ErrorBarContext-COWfQXYh.js";import"./SetGraphicalItem-unPl77Y9.js";import"./useIsDotOffScreen-Dekx5Ray.js";import"./ActiveShapeUtils-B75YPzyE.js";import"./useEffectiveDataKey-2ya0bDQr.js";import"./Cross-DC-4_Esu.js";import"./Rectangle-C4M_tEuY.js";import"./util-Dxo8gN5i.js";import"./Sector-C28IiWMF.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
